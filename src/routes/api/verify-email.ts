
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/verify-email")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const body = await request.json();

          const email =
            typeof body.email === "string"
              ? body.email.trim().toLowerCase()
              : "";

          if (
            !email ||
            email.length > 254 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ) {
            return Response.json({
              valid: false,
              message: "Please enter a valid email address.",
            }, { status: 400 });
          }

          const apiKey = process.env.ABSTRACT_API_KEY;

          if (!apiKey) {
            console.error("ABSTRACT_API_KEY is missing");

            return Response.json({
              valid: false,
              message: "Email verification is temporarily unavailable.",
            }, { status: 503 });
          }

          const url = new URL(
            "https://emailreputation.abstractapi.com/v1/"
          );

          url.searchParams.set("email", email);

          const apiResponse = await fetch(url.toString(), {
            headers: {
              Authorization: `Bearer ${apiKey}`,
            },
            signal: AbortSignal.timeout(10000),
          });

          if (!apiResponse.ok) {
            const errorDetails = await apiResponse.text();

            console.error("Abstract API failure:", {
              status: apiResponse.status,
              details: errorDetails,
            });

            return Response.json({
              valid: false,
              message: "Unable to verify this email. Please try again.",
            }, { status: 503 });
          }

          const result = await apiResponse.json();

          const deliverability =
            result.email_deliverability?.status;

          const formatValid =
            result.email_deliverability?.is_format_valid;

          const disposable =
            result.email_quality?.is_disposable;

          const suggestion =
            result.suggested_correction;

          if (suggestion) {
            return Response.json({
              valid: false,
              reason: "typo",
              suggestion,
              message: `Did you mean ${suggestion}? Please correct your email.`,
            });
          }

          if (formatValid === false) {
            return Response.json({
              valid: false,
              message: "This email address format is invalid.",
            });
          }

          if (disposable === true) {
            return Response.json({
              valid: false,
              message: "Temporary email addresses are not accepted.",
            });
          }

          if (deliverability === "undeliverable") {
            return Response.json({
              valid: false,
              message: "This email address cannot receive emails.",
            });
          }

          if (deliverability !== "deliverable") {
            return Response.json({
              valid: false,
              reason: "uncertain",
              message: "We couldn't verify this email reliably. Please try another email address.",
            });
          }

          return Response.json({
            valid: true,
            message: "Email verified successfully.",
          });

        } catch (error) {
          console.error("Email verification error:", error);

          return Response.json({
            valid: false,
            message: "Email verification failed. Please try again.",
          }, { status: 503 });
        }
      },
    },
  },
});

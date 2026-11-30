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
            return Response.json({
              valid: false,
              message: "Email verification is temporarily unavailable.",
            }, { status: 503 });
          }

          const url = new URL(
            "https://emailvalidation.abstractapi.com/v1/"
          );

          url.searchParams.set("api_key", apiKey);
          url.searchParams.set("email", email);

          const apiResponse = await fetch(url.toString(), {
            signal: AbortSignal.timeout(10000),
          });
console.log("Abstract API HTTP status:", apiResponse.status);
          if (!apiResponse.ok) {
  const errorDetails = await apiResponse.text();

  console.error("ABSTRACT API FAILURE:", {
    status: apiResponse.status,
    details: errorDetails,
  });

  return Response.json({
    valid: false,
    message: "Email verification service is temporarily unavailable.",
  }, { status: 503 });
}

          const result = await apiResponse.json();

          const isValidFormat = result.is_valid_format?.value;
          const isDisposable = result.is_disposable_email?.value;
          const hasMx = result.is_mx_found?.value;
          const deliverability = result.deliverability;
          const suggestion = result.autocorrect || "";

          if (suggestion) {
            return Response.json({
              valid: false,
              reason: "typo",
              suggestion,
              message: `Did you mean ${suggestion}? Please correct your email.`,
            });
          }

          if (isValidFormat === false) {
            return Response.json({
              valid: false,
              message: "This email address format is invalid.",
            });
          }

          if (isDisposable === true) {
            return Response.json({
              valid: false,
              message: "Temporary email addresses are not accepted.",
            });
          }

          if (hasMx === false) {
            return Response.json({
              valid: false,
              message: "This email domain cannot receive emails.",
            });
          }

          if (deliverability === "UNDELIVERABLE") {
            return Response.json({
              valid: false,
              message: "This email address appears to be undeliverable.",
            });
          }

          if (
            deliverability === "RISKY" ||
            deliverability === "UNKNOWN" ||
            isValidFormat == null ||
            isDisposable == null
          ) {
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

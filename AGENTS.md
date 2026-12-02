# Architecture rules
- Keep Instagram package values and recommendation rules in one browser-safe module so cards, comparisons, and the Instagram quiz stay aligned without changing other platforms.
- Keep YouTube package values and recommendation rules in their own browser-safe module so the YouTube cards, comparison and quiz stay aligned without changing Instagram.
- Use a shared HowItWorks section for the home and platform pages so process imagery and layout stay consistent while platform wording can vary.
- Use the shared FinalCTA for closing calls to action on home and platform pages so the full-background photo layout and controls stay consistent.
- Keep platform opening sections in their respective routes so their original centered headings and format previews remain independent of the homepage.
- Keep lead contact validation in browser-safe schemas shared by form progression and delivery, with conservative email-domain typo checks; do not treat syntax checks as mailbox verification or reject valid numeric/custom-domain addresses.
- Use a shared EditingSoftware row for platform package cards so software logos and accessible names stay consistent across plans.
- Keep compact embedded original-logo fallbacks alongside CDN pointers so software logos survive deployments whose hosts do not serve Lovable asset paths.
- Use the shared FormatsShowcase for the Formats section on home and platform pages so the specialist format list, poster imagery and sliding row stay identical everywhere.

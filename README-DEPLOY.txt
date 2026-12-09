CASH OUT — 9-QUESTION QUIZ COMPATIBILITY PATCH (DECEMBER 2026)

LIVE SAFETY: Back up the current GitHub repository and ClickFunnels scripts before editing.

WHAT CHANGED
- Captures the exact nine question positions from the screenshot:
  Q1 business_type, Q2 timeline, Q3 reason, Q4 concern, Q5 revenue, Q6 profit,
  Q7 owner, Q8 financials, Q9 systems. Q9 title change needs no special mapping.
- Confirmation page expects 9 answers, not 12.
- Netlify report accepts 9 input fields. Three removed fields are NOT presented
  as answered: years, target and team. For calculations requiring them, the
  existing formula uses neutral assumptions (years=3-5, target=not sure,
  team=middle rating). These ARE ASSUMPTIONS, NOT ANSWERS from the visitor.
  This avoids inventing input data, while retaining the existing math.
- OpenAI and Zapier receive only the 9 questions actually answered; the
  serverless validation was updated accordingly.
- The prior email capture and Zapier-to-Close matching are preserved.

INSTALLATION (DO BOTH LIVE CODE LOCATIONS)
1. GitHub repo connected to marvelous-paletas-25586c: replace root index.html,
   the TWO netlify/functions/*.js files with files in this package. Retain
   everything else in the repository. Keep Netlify environment variables.
2. ClickFunnels QUIZ page: replace the old Cash Out quiz capture/footer tracking
   code with clickfunnels-quiz-footer-and-email-capture.txt, but preserve any
   other unrelated tracking scripts on the page. This file includes the existing
   dynamic headline handler, HTTP-to-HTTPS form safeguard, localStorage backup
   and lead email capture.
3. ClickFunnels CONFIRMATION page: replace ONLY the valuation iframe Custom HTML
   element with clickfunnels-confirmation-embed.txt.
4. Keep your original Close lead-creation Zap and valuation-update Zap as-is;
   test mapping after first new live-format test submission.
5. Submit a FRESH quiz (not a previously stored 12-answer session), confirm
   that all 9 inputs show the correct values and the report renders, OpenAI
   responds, and Zapier updates the right Close record.

SECURITY
Never commit real API keys or Zapier URL to GitHub. Leave OPENAI_API_KEY and
ZAPIER_WEBHOOK_URL privately configured in Netlify Environment variables.

NOTE: Screenshot shows the question headings, not their answer-option lists.
This patch reuses the answer mappings from the supplied working code and does
not alter question choices. If you changed the answer choices as well, they
must be checked separately before trusting valuations.

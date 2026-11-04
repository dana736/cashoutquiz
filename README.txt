Cash Out Formula AI deployment

1. Upload the entire folder contents (index.html, netlify.toml, netlify/functions/cashout-recommendations.js) to the GitHub repository linked to your existing Netlify site. Do not create a new Netlify site.
2. Netlify > Site configuration > Environment variables: add OPENAI_API_KEY with your OpenAI API key (server-side only). Optional: OPENAI_MODEL=gpt-4o-mini (default).
3. Trigger a fresh deploy. A plain drag-and-drop upload of index.html alone does NOT deploy the backend function.
4. The report will display its built-in personalized copy first, then replace three recommendations and the next-best-move paragraph if AI succeeds. If the API is unavailable, existing copy remains.
5. The line "Quiz answers were not found. Please complete the report fields below." belongs to the ClickFunnels confirmation page, NOT this Netlify index.html. Remove or hide that line in the ClickFunnels page editor; do not remove the iframe or its answer-passing code.

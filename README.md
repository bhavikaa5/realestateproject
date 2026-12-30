# Osumare real estate website

Next.js App Router, TypeScript, Tailwind CSS and optional Supabase storage. See PRD.md for scope. Artwork comes from the supplied Real Estate PDF. Montserrat and Open Sans are self-hosted approximations. Confirm permissions before redistributing assets.

## Local preview

Use Node.js 22 or 24. Run `npm ci`, copy .env.example to .env.local, then run `npm run dev`. Open http://localhost:3000. With LOCAL_INBOX=1 and no database credentials, the server appends enquiries to .inbox.jsonl in the project root. Use synthetic data and remove that file after testing.

## Production and database

1. For a fresh database, generate a random 32-byte token as a 64-character hex string and store it as ENQUIRY_TOKEN. Hash the exact string as UTF-8 using SHA-256. Replace REPLACE_WITH_SHA256_HEX in schema.sql with the lowercase digest and run the SQL once. Only inserts carrying the matching server token pass row-level security. Row-level security blocks public reads. Review submissions as an authorized operator in Table Editor. No email delivery is configured.
2. Import the repository into Vercel with the Next.js preset and project root at the repository root. Set SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY and ENQUIRY_TOKEN as server-only environment variables. Never expose the token to the client. Omit LOCAL_INBOX. Without storage the API returns 503.
3. Optionally supply NEXT_PUBLIC_TESTIMONIAL_VIDEO before build with an approved captioned video URL. Without it, the portrait opens the provided quote. No carousel controls are shown for a single item.
4. Configure rate limits for POST /api/contact and approve contact-data handling before taking real enquiries. Deploy and verify one test row in Supabase.

## API and checks

POST /api/contact accepts JSON with name (2–80 characters), phone (7–15 digits with optional leading plus), email and message (5–2000 characters). Returns 201 after persistence, 400 for malformed JSON, 413 for oversized text, 415 for unsupported formats, 422 for invalid fields or 503 when storage fails.

For production-mode tests use local storage only. Run `npm run build`, then `npm start -- -H 127.0.0.1 -p 3030`. In a second terminal set CHROME_PATH to your Chromium executable and run `npm test`. Captures go to screens/. The test writes synthetic records. Never point it at a live database.

## Design notes

The connected Figma file was inaccessible. The PDF provided the desktop layout and images. Responsive layouts and hover states are inferred. The repeated FAQ and mixed-industry copy follow the export. Email uses a corrected placeholder. Social discovery links require confirmed account URLs. WhatsApp uses the supplied telephone number. The static HTML review copy cannot submit leads.

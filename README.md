# Osumare | Real Estate Digital Marketing

[View the live website](https://realestateproject-bay.vercel.app) · [View the project brief](./PRD.md)

I built this landing page for Osumare’s frontend assignment. The brief was to recreate a Figma design in React and make it responsive. I also connected the contact form to Supabase so the team can view enquiries in one place.

## How I approached it

The design I had was a PDF export of a single desktop frame. The trickiest part was deciding what should happen to the layout on smaller screens. For example, the services section has eight cards. I kept four cards per row on desktop, switched to two on tablets and stacked them on phones.

I used **Next.js, TypeScript and Tailwind CSS** for the page and deployed it on **Vercel**. I extracted the illustrations from the design, converted them to WebP and used Montserrat and Open Sans to match the typography as closely as possible.

![Real estate illustration from the Osumare landing page](./public/house.webp)

## How the contact form works

When someone submits the form, [the API](./app/api/contact/route.ts) validates their name, phone number, email and message. The form only shows a success message once the enquiry has been saved.

Each submission gets an ID and a timestamp in the Supabase `enquiries` table. The website can add an enquiry through the server, but visitors can’t read other submissions. The team can review them in the Supabase Table Editor. Email notifications aren’t configured.

## Run it locally

Use Node.js 22 or 24.

```bash
git clone https://github.com/bhavikaa5/realestateproject.git
cd realestateproject
npm ci
```

Copy [`.env.example`](./.env.example) to `.env.local`, then run `npm run dev` and open [localhost:3000](http://localhost:3000).

You can test the form without a Supabase account. Leave the database settings blank and keep `LOCAL_INBOX=1`. Submissions will appear in `.inbox.jsonl` in the project folder. Use sample data and delete the file when you’re done.

## What I tested

I tested the page in Chromium at **375px, 768px, 1024px and 1440px**. The [Playwright tests](./test.mjs) check for horizontal overflow, broken section links, image loading, console errors, FAQ and testimonial interactions, form validation and saved enquiries.

I also sent a test enquiry through the live API, verified the row in Supabase and removed it afterwards.

<details>
<summary>Run the browser tests</summary>

Use the local inbox settings above and leave `NEXT_PUBLIC_TESTIMONIAL_VIDEO` blank so the test can open the text testimonial.

```bash
npm run build
npm start -- -H 127.0.0.1 -p 3030
```

In a second terminal, set `CHROME_PATH` to your Chrome or Chromium executable if it’s outside `/usr/bin/chromium`. Run `npm test`. Screenshots are saved in `screens/`.

</details>

<details>
<summary>Set up your own Supabase database and Vercel deployment</summary>

1. Generate a random 32-byte token encoded as 64 hex characters. Keep the token private.
2. Compute the SHA-256 digest of that exact string as UTF-8. In the Supabase SQL Editor, paste [schema.sql](./schema.sql), replace `REPLACE_WITH_SHA256_HEX` with the lowercase hex digest and run it once in a fresh project.
3. Import the GitHub repository into Vercel using the Next.js preset. Set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `ENQUIRY_TOKEN` in the production environment. Use the original token for `ENQUIRY_TOKEN`. Leave `LOCAL_INBOX` unset.
4. Deploy, submit a sample enquiry and check the `enquiries` table. Before collecting real customer data, configure rate limits for `POST /api/contact` and confirm the privacy and retention requirements.

</details>

## Design notes

I kept the repeated FAQ and the automotive and pharma references from the supplied design. The export didn’t include a video, so the testimonial opens as a quote. You can add a captioned video through `NEXT_PUBLIC_TESTIMONIAL_VIDEO`. The social links still need confirmed profile URLs.

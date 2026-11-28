# Studio Melvin

Portfolio and Photography Programme website for Studio Melvin, The Institute of Visual Arts and MANHATTAN studio, in Abuja.

Built with Next.js 16, React 19 and Motion. The site is fully static except the contact page.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing content

| What | Where |
|---|---|
| Name, contact details, socials, bio, MANHATTAN text, programme, curriculum and prices | `content/site.ts` |
| Collection names, order, covers, descriptions and photos to leave out | `content/collections.json` |
| Original photographs (kept out of git) | `assets/` |

### Adding or changing photos
1. Put the original files in the collection's folder under `assets/`. Each folder is named in `collections.json`.
2. Run `npm run images`. This writes web-sized copies (2400px on the long edge) to `public/photos/` and refreshes `content/photos.json`.
3. To add a new collection, add an entry to `collections.json` with its `slug`, `title`, `folder` and `cover`, then run step 2.

## Enquiries
The enquiry form opens WhatsApp with the enquiry written out, addressed to the number in `content/site.ts`. The visitor presses send, and Melvin receives it on WhatsApp. Email is offered as a fallback. No API keys are needed.

## Before launch
- Set `NEXT_PUBLIC_SITE_URL` to the real domain, for canonical links, the sitemap and social previews.
- Confirm Melvin's full name, then change `site.photographer`.
- Have Melvin approve the draft bio in `content/site.ts`.
- See `DISCOVERY.md` and `ASSET-INVENTORY.md` for open items.

## Enquiry emails

The contact form posts to `/api/enquiry`, which emails the enquiry to Studio Melvin and sends the
enquirer a confirmation (with payment details from `content/site.ts` → `payment` for bookings and programmes).
Set these environment variables (locally in `.env.local`, and in Vercel → Settings → Environment Variables):

| Variable | Example |
|---|---|
| `SMTP_HOST` | `smtp.mail.yahoo.com` (Yahoo) or `smtp.gmail.com` (Gmail) |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | the sending mailbox, e.g. `toumiazoma@yahoo.com` |
| `SMTP_PASS` | an **app password** for that mailbox (not the normal password) |
| `MAIL_FROM` | optional, e.g. `Studio Melvin <toumiazoma@yahoo.com>` |
| `ENQUIRY_TO` | optional, where enquiries go (defaults to the site email) |

Without these, the form shows "Enquiries are temporarily unavailable" with the email address.

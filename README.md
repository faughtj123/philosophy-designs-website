# Philosophy Designs Website

A production-ready website for Philosophy Designs, a logo and brand design studio.

## Features

- Clean, minimal design with strong typography
- Responsive layout
- Working contact form with validation
- Email notifications via Resend
- Lead logging to JSON file
- Anti-spam honeypot
- Phone: 330-952-3072
- Email: philosophydesigns@gmail.com

## Tech Stack

- Next.js 16
- TypeScript
- Tailwind CSS
- Resend for emails

## Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables:
   - Create `.env.local`
   - Add `RESEND_API_KEY=your_api_key` (get from [Resend](https://resend.com))
4. Run development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to Vercel or any Node.js hosting platform.

Ensure to set the `RESEND_API_KEY` in production environment.

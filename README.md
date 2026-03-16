# Architeq 🏛️

Premium AI-powered software architecture and deployment planner. Designed for solo developers, startups, and enterprise teams to instantly generate production-ready technical blueprints.

## Features
- **AI Architecture Generation:** Powered by Google's Gemini 3.1 Pro.
- **Comprehensive Reports:** Tech stack, database schemas, API design, and deployment strategies.
- **Export Ready:** Download as Markdown or copy directly to your clipboard.
- **Premium UI:** Minimalist, dark-mode aesthetic built with Tailwind CSS and Framer Motion.
- **SaaS Ready:** Includes a landing page and pricing tiers, ready to be monetized.

## Getting Started

### Prerequisites
- Node.js (v18+)
- A Google Gemini API Key

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/architeq.git
   cd architeq
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Create a `.env` file in the root directory and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
   *(Note: If running in AI Studio, `process.env.GEMINI_API_KEY` is injected automatically).*

4. Start the development server:
   ```bash
   npm run dev
   ```

## Monetization & SaaS Ready
This project includes a SaaS-ready landing page and pricing tiers. To fully monetize:
1. Integrate [Stripe](https://stripe.com/) or [LemonSqueezy](https://www.lemonsqueezy.com/) for payment processing.
2. Add authentication via [Firebase Auth](https://firebase.google.com/docs/auth) or [Supabase](https://supabase.com/).
3. Restrict the `ArchitectureGenerator` component to paid users.

## License
MIT License

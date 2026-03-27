# Schema QA & Monitoring: Web Dashboard & Marketing Site

This is the official Next.js App Router front-end for the Schema QA API platform. It provides a public marketing site, a free public analyzer tool, expansive documentation for developers, and a secure authenticated dashboard for monitoring your structured-data.

## 🚀 Quick Start

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Open \`http://localhost:3000\` in your browser to see the public site.

## 🔑 Authentication (Test Mode)

The application currently uses a mocked authentication adapter with seeded user data to simplify evaluation and testing.

**Test Credentials:**
- Email: \`developer@example.com\`
- Password: \`dev12345\`
- Role: Workspace Owner

To skip the login screen during development, simply click "Sign In" with the default populated credentials. A test cookie string will be applied and you will be routed into \`/app/overview\`.

## 📂 Architecture & Routing

- **/src/app/(marketing):** Houses the public site, features hub, docs, and public analyzer. Handled by a shared layout with a sticky Navbar and Marketing Footer.
- **/src/app/(auth):** Clean layout for Login, Signup, and Checkout flows.
- **/src/app/app:** The core operations Dashboard. Protected by Next.js middleware checking for \`schema_qa_test_session\` cookie. Uses a responsive sidebar App Shell layout.
- **/src/lib/auth.ts:** Mocked abstraction layer that reads/sets cookies. Fully replaceable with Supabase, NextAuth.js, or Auth0 prior to production.

## 📡 API Integration

Currently, the frontend acts as a high-fidelity prototype using realistic mock fixtures to illustrate the Wedge value proposition (Validation, Conflict Detection, Monitoring Post-Deploy).

The API endpoints built from the root `app/api` folder can be integrated natively by mapping simple \`fetch\` endpoints into \`src/lib/api-client\`.

## 🎨 Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **Icons:** Lucide-React
- **State/Form Validation:** React Hook Form + Zod (prepared for next phase)

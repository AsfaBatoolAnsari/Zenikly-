# Zenikly — AI Fashion Ecommerce

Full storefront built from the "Zenikly AI Fashion Ecommerce" Claude Design project: Home, Shop/Listing, Product Detail, Complete the Look, Cart, Checkout, Order Success, and a full AI Stylist flow (Intro → Questions → Generating → Results) plus a Style Studio live try-on.

## Stack
- Frontend: React + Vite + TypeScript, React Router
- Backend: Express + TypeScript (runs via `tsx`)
- AI: Anthropic Claude API (`@anthropic-ai/sdk`), with an automatic rule-based fallback when no API key is set

## Run it

```bash
npm install
npm run dev
```

This starts the frontend (http://localhost:5173) and the API (http://localhost:8787) together.

## Enable real AI recommendations

Without any setup, the AI Stylist already works end-to-end using a smart rule-based scorer. To make it genuinely AI-powered:

1. Copy `.env.example` to `.env`
2. Add your key: `ANTHROPIC_API_KEY=sk-ant-...`
3. Restart `npm run dev`

The AI Stylist (`/ai`) will then call Claude to rank and explain picks from the real product catalog.

## Notes
- Cart persists to `localStorage`.
- Checkout is a mocked flow (no real payment processor is wired up) — it validates the form and places a fake order.
- Product data lives in `src/data/products.ts` — add real products/images there.

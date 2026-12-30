# TradeLink Marketplace

**Practical marketplace connecting homeowners with local skilled trades in high-demand US markets.**

## The Opportunity

Home services (HVAC, plumbing, electrical, garage door, roofing) have massive demand-supply gaps across America:

- **Michigan, Arizona, Pennsylvania, Nevada, Texas, New Jersey** rank highest for contractor opportunity (low density + high housing needs/climate stress).
- Garage door repair, AC repair, roof repair, water heater installation show openings in 300+ US towns.
- BLS: ~40k HVAC, 42k plumber, 73k electrician openings per year. Aging workforce + data centers + heat pumps driving demand.
- High cost-per-click ($40-70+) means customers are ready to pay.

This is a simple, focused tool to capture that demand locally without building another Uber-for-everything.

## What It Does

- Homeowners request service by type + zip
- Contractors list services, service area, rates
- Basic matching and lead delivery
- Clean UI, mobile-friendly
- Easy to add payments (Stripe), SMS, real auth later

## Tech Stack (KISS + Enterprise-ready)

- Next.js 14 App Router + TypeScript
- Tailwind CSS
- No database required for MVP (client state + localStorage). Drop in Supabase/Prisma in 1 day.
- Deployable to Vercel in 2 minutes

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

1. Push to GitHub (already done)
2. Import repo on [Vercel](https://vercel.com)
3. Deploy. Done.

## Action Plan to Make Money

1. **Pick a geography**: Start in one metro in MI, AZ, PA, NV, or TX (or New Brunswick NJ for AC). Validate with 10 local contractors.
2. **Get supply first**: Call/text 20 local HVAC/plumbing/electrical shops. Offer free leads for 30 days. List them manually.
3. **Drive demand**: Google Business Profile + Facebook groups + Nextdoor in target zips. $20-50/day Google Ads on "AC repair [city]" / "emergency plumber".
4. **Monetize**: 
   - Lead fee ($15-40 per qualified lead)
   - Or subscription for contractors ($99-199/mo for priority)
   - Or take % of job (harder early)
5. **Ops**: Use the app yourself as the dispatcher for first 50 jobs. Keep it simple.
6. **Scale**: Add Stripe payments, SMS notifications (Twilio), contractor dashboard, reviews. Expand to adjacent cities.

**Realistic first 90 days**: 5-10 contractors, 20-40 jobs/month, $2-5k revenue if you hustle leads.

## Architecture

```
app/
  page.tsx          # Home + request form
  contractors/page.tsx
  requests/page.tsx
components/
  ServiceForm.tsx
  ContractorCard.tsx
lib/
  types.ts
  mock.ts
```

Clean, reusable components. Easy to extend.

## License

MIT - take it, modify it, make money.

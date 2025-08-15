# Cancel Flow Patch — How to apply

This patch adds the full cancellation wizard, deterministic A/B downsell, and API routes.

## 1) Copy files into your repo

Copy the `src/` and `README_PATCH.md` from this patch into your project root:
`cancel-flow-task-main/cancel-flow-task-main/`

New/updated paths added by this patch:
- `src/app/cancel/page.tsx`
- `src/app/cancel/components/Progress.tsx`
- `src/app/cancel/components/ReasonForm.tsx`
- `src/app/cancel/components/Downsell.tsx`
- `src/app/cancel/components/Confirm.tsx`
- `src/app/api/cancel/init/route.ts`
- `src/app/api/cancel/reason/route.ts`
- `src/app/api/cancel/downsell/route.ts`
- `src/app/api/cancel/finalize/route.ts`
- `src/app/api/utils/sanitize.ts`

## 2) Add Tailwind utility buttons (optional but used in components)

Append to `src/app/globals.css`:

```css
.btn-primary { @apply inline-flex items-center px-4 py-2 rounded-md font-medium bg-black text-white hover:opacity-90; }
.btn-ghost { @apply inline-flex items-center px-4 py-2 rounded-md font-medium border border-gray-300 text-gray-800 hover:bg-gray-50; }
```

(If your Figma specifies exact sizes, adjust these classes accordingly.)

## 3) Env vars

Create `.env.local` in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=your-local-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_MOCK_USER_ID=550e8400-e29b-41d4-a716-446655440001
```

## 4) Run

```
npm install
npm run db:setup
npm run dev
```

Then open http://localhost:3000/cancel

## 5) Verify

- On first visit, `cancellations` row is created with `downsell_variant` set (A or B).
- Step 2 saves the reason.
- Variant B shows downsell, variant A skips to confirm.
- Finalize sets `subscriptions.status = 'pending_cancellation'` for the mock user.

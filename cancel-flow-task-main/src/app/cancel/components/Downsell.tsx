'use client';

export default function Downsell({
  priceCents,
  onAccept,
  onDecline,
}: {
  priceCents: number;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const dollars = (priceCents / 100).toFixed(2);
  // Variant B always $10 off according to spec
  const discounted = Math.max(0, priceCents - 1000);
  const discountedDollars = (discounted / 100).toFixed(2);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Before you go…</h2>
      <p className="text-gray-700">
        {`Stay and save $10/month. Your plan would go from $${dollars} to $${discountedDollars}.`}
      </p>
      <div className="flex gap-3">
        <button className="btn-primary" onClick={onAccept}>Accept offer</button>
        <button className="btn-ghost" onClick={onDecline}>No thanks</button>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import Progress from './components/Progress';
import ReasonForm from './components/ReasonForm';
import Downsell from './components/Downsell';
import Confirm from './components/Confirm';

type Variant = 'A' | 'B';
type Step = 1 | 2 | 3 | 4;

interface Draft {
  id: string;
  downsell_variant: Variant;
  reason: string | null;
  accepted_downsell: boolean | null;
}

export default function CancelPage() {
  const [step, setStep] = useState<Step>(1);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [loading, setLoading] = useState(true);
  const [priceCents, setPriceCents] = useState<number | null>(null);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      const res = await fetch('/api/cancel/init', { method: 'POST' });
      if (!res.ok) throw new Error('init failed');
      const data = await res.json();
      setDraft(data.draft);
      // fetch subscription price for downsell math
      const subRes = await fetch('/api/subscription', { method: 'GET' });
      if (subRes.ok) {
        const sub = await subRes.json();
        const cents = sub?.subscription?.monthly_price ?? null;
        if (typeof cents === 'number') setPriceCents(cents);
      }
      setLoading(false);
    };
    init().catch((e) => {
      console.error(e);
      setLoading(false);
      alert('Failed to initialize cancellation flow.');
    });
  }, []);

  if (loading) return <div className="p-6">Loading…</div>;
  if (!draft) return <div className="p-6">Initialization error.</div>;

  const variant = draft.downsell_variant;

  return (
    <div className="max-w-xl mx-auto p-4 sm:p-6">
      <Progress step={step} total={variant === 'B' ? 4 : 3} />
        )}
      <div className="mt-6 space-y-6">
        {step === 1 && (
          <section className="space-y-4">
            <h1 className="text-2xl font-semibold">Cancel subscription</h1>
            <p className="text-gray-600">Are you sure you want to cancel?</p>
            <div className="flex gap-3">
              <button className="btn-primary" onClick={() => setStep(2)}>Continue</button>
              <a className="btn-ghost" href="/">Keep subscription</a>
            </div>
          </section>
        )}

        {step === 2 && (
          <ReasonForm
            defaultValue={draft.reason ?? ''}
            onSubmit={async (reason) => {
              const res = await fetch('/api/cancel/reason', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ reason }),
              });
              if (!res.ok) {
                alert('Failed to save reason');
                return;
              }
              setStep(variant === 'B' ? 3 : 4);
            }}
            onBack={() => setStep(1)}
          />
        )}
        )}

        {step === 3 && variant === 'B' && (
          {priceCents !== null && (
          <Downsell priceCents={priceCents}
            onAccept={async () => {
              await fetch('/api/cancel/downsell', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ accepted: true }),
              });
              setStep(4);
            }}
            onDecline={async () => {
              await fetch('/api/cancel/downsell', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ accepted: false }),
              });
              setStep(4);
            }}
          />
        )}
        )}

        {step === 4 && (
          <Confirm
            variant={variant}
            onFinish={async () => {
              const res = await fetch('/api/cancel/finalize', { method: 'POST' });
              if (!res.ok) {
                alert('Failed to finalize cancellation');
                return;
              }
              window.location.href = '/';
            }}
          />
        )}
        )}
      </div>
    </div>
  );
}

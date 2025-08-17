'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Variant = 'A' | 'B';
type Step = 'confirm' | 'reason' | 'downsell' | 'success';

export default function CancelFlowPage() {
  const [step, setStep] = useState<Step>('confirm');
  const [variant, setVariant] = useState<Variant>('A');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/cancel/init', { method: 'POST' })
      .then((r) => r.json())
      .then((data) => {
        if (data?.variant === 'A' || data?.variant === 'B') setVariant(data.variant);
      })
      .catch(() => setError('Failed to init'))
      .finally(() => setLoading(false));
  }, []);

  async function submitReason() {
    setLoading(true);
    setError(null);
    const r = await fetch('/api/cancel/reason', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason }),
    });
    if (!r.ok) {
      setError('Failed to save reason');
    } else {
      setStep('downsell');
    }
    setLoading(false);
  }

  async function chooseDownsell(accepted: boolean) {
    setLoading(true);
    setError(null);
    const r = await fetch('/api/cancel/downsell', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accepted }),
    });
    if (!r.ok) {
      setError('Failed to record decision');
      setLoading(false);
      return;
    }
    const f = await fetch('/api/cancel/finalize', { method: 'POST' });
    if (!f.ok) {
      setError('Failed to finalize');
    } else {
      setStep('success');
    }
    setLoading(false);
  }

  const priceA1 = variant === 'B' ? 15 : 25;
  const priceA2 = variant === 'B' ? 19 : 29;

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <h1 className="text-2xl font-semibold mb-6">Cancel Subscription</h1>

      {error && (
        <div className="mb-4 rounded bg-red-50 text-red-700 p-3 border border-red-200">
          {error}
        </div>
      )}

      {/* Step 1: Confirm intent */}
      {step === 'confirm' && (
        <section className="space-y-4">
          <p className="text-gray-700">
            We're sorry to see you go. You can continue to cancel your subscription or go back.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              className="bg-purple-600 text-white px-4 py-2 rounded disabled:opacity-50"
              onClick={() => setStep('reason')}
              disabled={loading}
            >
              {loading ? 'Loading…' : 'Continue'}
            </button>
            <Link
              href="/"
              className="px-4 py-2 rounded border border-gray-200 text-gray-700"
            >
              Back to jobs
            </Link>
          </div>
        </section>
      )}

      {/* Step 2: Reason */}
      {step === 'reason' && (
        <section className="space-y-4">
          <label className="block text-gray-700">Why are you cancelling?</label>
          <textarea
            className="w-full rounded border p-3"
            rows={4}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Write your reason…"
          />
          <div className="flex gap-3">
            <button
              type="button"
              className="bg-purple-600 text-white px-4 py-2 rounded disabled:opacity-50"
              onClick={submitReason}
              disabled={loading || reason.trim().length === 0}
            >
              Next
            </button>
            <button
              type="button"
              className="px-4 py-2 rounded border border-gray-200 text-gray-700"
              onClick={() => setStep('confirm')}
              disabled={loading}
            >
              Back
            </button>
          </div>
        </section>
      )}

      {/* Step 3: Downsell */}
      {step === 'downsell' && (
        <section className="space-y-4">
          <h2 className="text-xl font-medium">Special offer before you go</h2>
          <p className="text-gray-700">Stay on and get new pricing:</p>
          <ul className="list-disc ml-6 text-gray-800">
            <li>Plan A: ${priceA1}/mo</li>
            <li>Plan B: ${priceA2}/mo</li>
          </ul>
          <div className="flex gap-3">
            <button
              type="button"
              className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
              onClick={() => chooseDownsell(true)}
              disabled={loading}
            >
              Take this offer
            </button>
            <button
              type="button"
              className="bg-gray-800 text-white px-4 py-2 rounded disabled:opacity-50"
              onClick={() => chooseDownsell(false)}
              disabled={loading}
            >
              No thanks, continue to cancel
            </button>
          </div>
          <p className="text-xs text-gray-500">Variant: {variant}</p>
        </section>
      )}

      {/* Step 4: Success */}
      {step === 'success' && (
        <section className="space-y-4">
          <h2 className="text-xl font-medium">All set</h2>
          <p className="text-gray-700">
            Your request has been recorded. (Pending cancellation is set and your response saved.)
          </p>
          <Link
            href="/"
            className="inline-block bg-purple-600 text-white px-4 py-2 rounded"
          >
            Back to jobs
          </Link>
        </section>
      )}
    </main>
  );
}

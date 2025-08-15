'use client';

import { useState } from 'react';

export default function ReasonForm({
  defaultValue,
  onSubmit,
  onBack,
}: {
  defaultValue?: string;
  onSubmit: (reason: string) => void;
  onBack: () => void;
}) {
  const [reason, setReason] = useState(defaultValue ?? '');

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const val = reason.trim();
        if (!val) return alert('Please provide a reason');
        onSubmit(val);
      }}
    >
      <h2 className="text-xl font-semibold">Tell us why</h2>
      <textarea
        className="w-full border rounded-md p-3"
        rows={5}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Optional details"
      />
      <div className="flex gap-3">
        <button type="button" className="btn-ghost" onClick={onBack}>Back</button>
        <button type="submit" className="btn-primary">Continue</button>
      </div>
    </form>
  );
}

'use client';

export default function Confirm({
  variant,
  onFinish,
}: {
  variant: 'A' | 'B';
  onFinish: () => void;
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Cancellation scheduled</h2>
      <p className="text-gray-700">
        Your subscription will be set to cancel at period end.
      </p>
      <p className="text-sm text-gray-500">Downsell variant: {variant}</p>
      <button className="btn-primary" onClick={onFinish}>Done</button>
    </div>
  );
}

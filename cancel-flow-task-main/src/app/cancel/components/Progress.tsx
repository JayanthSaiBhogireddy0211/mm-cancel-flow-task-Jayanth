'use client';

export default function Progress({ step, total = 4 }: { step: number; total?: number }) {
  return (
    <div className="w-full">
      <div className="flex items-center gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={[
              'h-2 flex-1 rounded-full',
              i < step ? 'bg-black' : 'bg-gray-200'
            ].join(' ')}
          />
        ))}
      </div>
      <div className="mt-2 text-sm text-gray-600">Step {step} of {total}</div>
    </div>
  );
}

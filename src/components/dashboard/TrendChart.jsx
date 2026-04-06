import React from 'react';
import { formatMoney } from './formatters';

export default function TrendChart({ series }) {
  const points = series.length > 0
    ? series.map((item, index) => {
        const maxIndex = Math.max(series.length - 1, 1);
        const minValue = Math.min(...series.map((point) => point.balance));
        const maxValue = Math.max(...series.map((point) => point.balance));
        const x = (index / maxIndex) * 100;
        const normalized = maxValue === minValue ? 55 : 100 - ((item.balance - minValue) / (maxValue - minValue)) * 70 - 10;
        return `${x},${normalized}`;
      }).join(' ')
    : '';

  const areaPoints = series.length > 0 ? `0,100 ${points} 100,100` : '';

  return (
    <div className="h-72">
      {series.length === 0 ? (
        <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-gray-04 bg-gray-06/40 text-sm text-gray-03">
          Add transactions to generate the balance trend.
        </div>
      ) : (
        <>
          <svg viewBox="0 0 100 100" className="h-56 w-full">
            <defs>
              <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgba(41,157,145,0.35)" />
                <stop offset="100%" stopColor="rgba(41,157,145,0.02)" />
              </linearGradient>
            </defs>
            <path d={`M ${areaPoints}`} fill="url(#trendFill)" opacity="0.9" />
            <polyline points={points} fill="none" stroke="#299D91" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            {series.map((item, index) => {
              const maxIndex = Math.max(series.length - 1, 1);
              const minValue = Math.min(...series.map((point) => point.balance));
              const maxValue = Math.max(...series.map((point) => point.balance));
              const x = (index / maxIndex) * 100;
              const y = maxValue === minValue ? 55 : 100 - ((item.balance - minValue) / (maxValue - minValue)) * 70 - 10;
              return <circle key={item.monthKey} cx={x} cy={y} r="2.6" fill="#FFFFFF" stroke="#299D91" strokeWidth="2" />;
            })}
          </svg>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {series.map((item) => (
              <div key={item.monthKey} className="rounded-xl bg-gray-06/70 px-3 py-2">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-03">{item.monthLabel}</p>
                <p className="mt-1 text-sm font-bold text-default-black">{formatMoney(item.balance)}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

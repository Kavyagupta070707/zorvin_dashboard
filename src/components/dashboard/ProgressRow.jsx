import React from 'react';
import { formatMoney } from './formatters';

export default function ProgressRow({ label, value, percentage, color }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-secondary">{label}</span>
        <span className="text-gray-03">{formatMoney(value)}</span>
      </div>
      <div className="h-2 rounded-full bg-gray-06">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
      <p className="mt-1 text-xs text-gray-03">{percentage}% of spending</p>
    </div>
  );
}

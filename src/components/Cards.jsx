import React from 'react';

export function Card({ title, children, action = null, className = '' }) {
  return (
    <div className={`rounded-2xl border border-white/70 bg-white/90 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur ${className}`}>
      <div className="mb-5 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-default-black sm:text-22">{title}</h3>
        {action && <div>{action}</div>}
      </div>
      {children}
    </div>
  );
}

export function StatCard({ label, value, unit = '' }) {
  return (
    <div className="text-center">
      <p className="text-sm text-gray-02 mb-2">{label}</p>
      <p className="text-2xl font-bold text-default-black">
        {value}
        {unit && <span className="text-lg text-gray-02">{unit}</span>}
      </p>
    </div>
  );
}

export function TransactionItem({ icon, name, category, amount, date, status = 'default' }) {
  const statusColor = status === 'income' ? 'text-special-green' : status === 'expense' ? 'text-special-red' : 'text-secondary';
  
  return (
    <div className="flex items-center gap-6 py-6 border-b border-gray-06 last:border-b-0">
      {/* Icon */}
      <div className="w-12 h-12 rounded-lg bg-gray-06 flex items-center justify-center flex-shrink-0">
        <span className="text-xl">{icon}</span>
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-default-black">{name}</p>
        <p className="text-sm text-gray-03">{category}</p>
      </div>

      {/* Amount & Date */}
      <div className="text-right flex-shrink-0">
        <p className={`font-semibold ${statusColor}`}>{amount}</p>
        <p className="text-sm text-gray-03">{date}</p>
      </div>
    </div>
  );
}

export function ExpenseItem({ icon, label, amount, percentage, change = 'up', onAction = () => {} }) {
  const changeIcon = change === 'up' ? '↑' : '↓';
  const changeColor = change === 'up' ? 'text-special-green' : 'text-special-red';
  
  return (
    <div className="flex items-center gap-4 px-4 py-2 rounded-lg hover:bg-gray-06 transition-colors group cursor-pointer">
      {/* Icon */}
      <div className="w-14 h-14 rounded-lg bg-gray-06 flex items-center justify-center flex-shrink-0">
        <span className="text-2xl">{icon}</span>
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-02 font-medium">{label}</p>
        <p className="text-lg font-bold text-default-black">{amount}</p>
        <div className="flex items-center gap-1 mt-1">
          <p className="text-xs text-gray-03 font-medium">{percentage}*</p>
          <span className={`text-xs ${changeColor} font-bold`}>{changeIcon}</span>
        </div>
      </div>

      {/* Arrow */}
      <button onClick={onAction} className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity">
        →
      </button>
    </div>
  );
}

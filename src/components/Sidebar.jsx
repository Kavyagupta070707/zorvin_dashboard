import React from 'react';

export default function Sidebar() {
  const menuItems = [
    { name: 'Overview', icon: '📊', active: true },
    { name: 'Balances', icon: '💳', active: false },
    { name: 'Transactions', icon: '→', active: false },
    { name: 'Bills', icon: '📄', active: false },
    { name: 'Expenses', icon: '📈', active: false },
    { name: 'Goals', icon: '🎯', active: false },
    { name: 'Settings', icon: '⚙️', active: false },
  ];

  return (
    <aside className="w-full overflow-hidden border-b border-slate-200 bg-default-black px-4 py-3 text-white lg:w-[210px] lg:min-h-screen lg:border-b-0 lg:px-3 lg:py-4">
      <div className="mb-4 flex items-center justify-between lg:mb-6 lg:block">
        <h1 className="font-poppins text-base font-extrabold tracking-wide lg:text-lg">
          <span className="font-extrabold">FINE</span>
          <span className="font-medium">TRACK</span>
          
        </h1>
      </div>

      <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0">
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`flex min-w-max items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors lg:w-full lg:min-w-0 lg:justify-start lg:text-[13px] ${
              item.active
                ? 'bg-primary text-white'
                : 'text-gray-300 hover:bg-gray-800'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span className="font-semibold">{item.name}</span>
          </button>
        ))}
      </nav>

      <div className="mt-3 space-y-3 lg:mt-5 lg:space-y-4">
        <button className="flex w-full items-center gap-2.5 rounded-lg bg-gray-800 px-3 py-2.5 text-sm text-white transition-colors hover:bg-gray-700 lg:text-[13px]">
          <span className="text-lg">🚪</span>
          <span className="font-semibold">Logout</span>
        </button>

        <div className="flex items-center gap-3 border-t border-gray-700 pt-3 lg:pt-4">
          <div className="h-8 w-8 flex-shrink-0 rounded-full bg-primary"></div>
          <div className="text-left flex-1 min-w-0">
            <p className="truncate text-sm font-semibold text-white">Kavya Gupta</p>
            <p className="text-xs text-gray-400">View profile</p>
          </div>
          <span className="text-gray-400">›</span>
        </div>
      </div>
    </aside>
  );
}

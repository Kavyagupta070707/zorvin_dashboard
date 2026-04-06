export const sortOptions = [
  { value: 'latest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'amount-high', label: 'Amount high to low' },
  { value: 'amount-low', label: 'Amount low to high' },
];

export const baseTransactions = [
  { id: 1, date: '2026-04-03', label: 'Monthly salary', category: 'Salary', type: 'income', amount: 125000, icon: '💼', note: 'Primary paycheck' },
  { id: 2, date: '2026-04-01', label: 'Freelance retainer', category: 'Consulting', type: 'income', amount: 35000, icon: '🧠', note: 'Client invoice' },
  { id: 3, date: '2026-04-02', label: 'Groceries', category: 'Food', type: 'expense', amount: 4250, icon: '🛒', note: 'Weekly shop' },
  { id: 4, date: '2026-04-02', label: 'Metro pass', category: 'Transport', type: 'expense', amount: 2400, icon: '🚇', note: 'Monthly commute' },
  { id: 5, date: '2026-04-04', label: 'Coffee and snacks', category: 'Food', type: 'expense', amount: 1250, icon: '☕', note: 'Office supply' },
  { id: 6, date: '2026-03-28', label: 'Dinner with team', category: 'Food', type: 'expense', amount: 2850, icon: '🍜', note: 'Client meetup' },
  { id: 7, date: '2026-03-21', label: 'Laptop repair', category: 'Utilities', type: 'expense', amount: 7500, icon: '🛠️', note: 'Warranty service' },
  { id: 8, date: '2026-03-18', label: 'Dividend payout', category: 'Investments', type: 'income', amount: 18000, icon: '📈', note: 'Quarterly distribution' },
  { id: 9, date: '2026-03-16', label: 'Weekend trip', category: 'Travel', type: 'expense', amount: 12800, icon: '✈️', note: 'Hotel and fuel' },
  { id: 10, date: '2026-02-26', label: 'Rent', category: 'Housing', type: 'expense', amount: 28000, icon: '🏠', note: 'Monthly rent' },
  { id: 11, date: '2026-02-20', label: 'Client workshop', category: 'Consulting', type: 'income', amount: 48000, icon: '🧠', note: 'Workshop fee' },
  { id: 12, date: '2026-02-11', label: 'Streaming bundle', category: 'Entertainment', type: 'expense', amount: 799, icon: '🎬', note: 'Shared plan' },
];

export const startingBalance = 1824000;

export const emptyForm = {
  label: '',
  category: '',
  type: 'expense',
  amount: '',
  date: '2026-04-04',
  icon: '🧾',
  note: '',
};

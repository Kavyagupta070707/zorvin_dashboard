const currencyFormatterIndian = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

export function formatMoney(value) {
  return currencyFormatterIndian.format(value);
}

export function formatDate(value) {
  return dateFormatter.format(new Date(`${value}T12:00:00`));
}

export function formatMonthLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(new Date(year, month - 1, 1));
}

export function getMonthKey(value) {
  return value.slice(0, 7);
}

export function compareDates(a, b) {
  return new Date(a.date).getTime() - new Date(b.date).getTime();
}

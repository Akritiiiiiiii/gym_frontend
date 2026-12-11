export const formatINRFromPaise = (amountInPaise = 0) => {
  const rupees = Number(amountInPaise) / 100;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: rupees % 1 === 0 ? 0 : 2,
  }).format(rupees);
};

export const formatDate = (dateInput) => {
  if (!dateInput) return 'TBD';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateInput));
};

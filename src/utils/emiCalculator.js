
export const calculateEmi = (principal, annualRate, months) => {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = Math.pow(1 + monthlyRate, months);

  return (
    principal * monthlyRate * factor / (factor - 1)
  );
};

export const validateLoan = (amount, rate, tenure) => {
  const errors = {};

  const principal = Number(amount);
  const interest = Number(rate);
  const years = Number(tenure);

  if (
    amount.trim() === '' ||
    !Number.isFinite(principal) ||
    principal <= 0 ||
    principal > 1000000000
  ) {
    errors.amount = 'Enter a valid loan amount.';
  }

  if (
    rate.trim() === '' ||
    !Number.isFinite(interest) ||
    interest < 0 ||
    interest > 100
  ) {
    errors.rate = 'Interest rate must be between 0% and 100%.';
  }

  if (
    tenure.trim() === '' ||
    !Number.isInteger(years) ||
    years < 1 ||
    years > 40
  ) {
    errors.tenure = 'Tenure must be between 1 and 40 years.';
  }

  return errors;
};

export const formatMoney = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

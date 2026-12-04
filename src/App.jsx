
import React, { useMemo, useState } from 'react';

import Header from './components/Header';
import LoanForm from './components/LoanForm';
import EmiResult from './components/EmiResult';

import {
  calculateEmi,
  validateLoan
} from './utils/emiCalculator';

export default function App() {

  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');

  // Input validation
  const errors = useMemo(() => {
    return validateLoan(amount, rate, tenure);
  }, [amount, rate, tenure]);

  // EMI calculation
  const result = useMemo(() => {

    if (Object.keys(errors).length > 0) {
      return null;
    }

    const principal = Number(amount);
    const months = Number(tenure) * 12;

    const emi = calculateEmi(
      principal,
      Number(rate),
      months
    );

    const total = emi * months;

    return {
      emi,
      total,
      interest: total - principal,
      months
    };

  }, [amount, rate, tenure, errors]);

  // Reset all fields
  const handleReset = () => {
    setAmount('500000');
    setRate('8.5');
    setTenure('5');
  };

  return (
    <main className="page">

      <Header />

      <section className="intro">
        <div className="eyebrow">
          PLAN WITH CONFIDENCE
        </div>

        <h1>
          Loan EMI <span>Calculator</span>
        </h1>

        <p>
          Estimate your monthly payment and understand
          the true cost of your loan.
        </p>
      </section>

      <section
        className="calculator-card"
        aria-label="Loan EMI calculator"
      >

        <LoanForm
          amount={amount}
          rate={rate}
          tenure={tenure}
          setAmount={setAmount}
          setRate={setRate}
          setTenure={setTenure}
          errors={errors}
          onReset={handleReset}
        />

        <EmiResult
          result={result}
          amount={amount}
          tenure={tenure}
        />

      </section>

      <footer>
        EMI is an estimate based on a fixed annual
        interest rate. Actual lender terms may vary.
      </footer>

    </main>
  );
}

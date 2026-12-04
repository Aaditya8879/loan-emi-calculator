
import React from 'react';
import {
  IndianRupee,
  Percent,
  CalendarDays,
  RotateCcw
} from 'lucide-react';

import LoanInput from './LoanInput';

export default function LoanForm({
  amount,
  rate,
  tenure,
  setAmount,
  setRate,
  setTenure,
  errors,
  onReset
}) {
  return (
    <div className="form-panel">

      <div className="panel-heading">
        <div>
          <h2>Loan details</h2>
          <p>Adjust the values to calculate your EMI.</p>
        </div>

        <button
          className="reset-btn"
          onClick={onReset}
          type="button"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <LoanInput
        id="amount"
        label="Loan amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        error={errors.amount}
        Icon={IndianRupee}
        suffix="INR"
        min="1"
        max="1000000000"
        step="1000"
      />

      <LoanInput
        id="rate"
        label="Interest rate (per year)"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
        error={errors.rate}
        Icon={Percent}
        suffix="% p.a."
        min="0"
        max="100"
        step="0.1"
      />

      <LoanInput
        id="tenure"
        label="Loan tenure"
        value={tenure}
        onChange={(e) => setTenure(e.target.value)}
        error={errors.tenure}
        Icon={CalendarDays}
        suffix="YEARS"
        min="1"
        max="40"
        step="1"
        helper="Choose a tenure between 1 and 40 years."
      />

    </div>
  );
}

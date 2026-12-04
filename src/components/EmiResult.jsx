
import React from 'react';
import { formatMoney } from '../utils/emiCalculator';
import LoanBreakdown from './LoanBreakdown';

export default function EmiResult({ result, amount, tenure }) {
  return (
    <div className="result-panel" aria-live="polite">

      <div className="result-label">
        YOUR MONTHLY EMI
      </div>

      {result ? (
        <>
          <div className="emi-value">
            {formatMoney(result.emi)}
            <span>/mo</span>
          </div>

          <LoanBreakdown
            principal={Number(amount)}
            interest={result.interest}
            total={result.total}
          />

          <div className="tenure-note">
            {result.months} monthly payments over {tenure}{' '}
            {Number(tenure) === 1 ? 'year' : 'years'}
          </div>
        </>
      ) : (
        <div className="empty-result">
          Enter valid loan details to see your EMI breakdown.
        </div>
      )}

    </div>
  );
}

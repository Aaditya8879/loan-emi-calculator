
import React from 'react';
import { formatMoney } from '../utils/emiCalculator';

export default function LoanBreakdown({
  principal,
  interest,
  total
}) {
  const principalPercentage = (principal / total) * 100;
  const interestPercentage = (interest / total) * 100;

  return (
    <>
      <div className="result-divider" />

      <div className="result-row">
        <span>Principal amount</span>
        <strong>{formatMoney(principal)}</strong>
      </div>

      <div className="result-row">
        <span>Total interest</span>
        <strong className="interest">
          {formatMoney(interest)}
        </strong>
      </div>

      <div className="result-row total-row">
        <span>Total payment</span>
        <strong>{formatMoney(total)}</strong>
      </div>

      <div className="bar">
        <div
          className="principal-bar"
          style={{ width: `${principalPercentage}%` }}
        />

        <div
          className="interest-bar"
          style={{ width: `${interestPercentage}%` }}
        />
      </div>

      <div className="legend">
        <span>
          <i className="dot principal-dot" />
          Principal
        </span>

        <span>
          <i className="dot interest-dot" />
          Interest
        </span>
      </div>
    </>
  );
}


import React from 'react';

export default function LoanInput({
  id,
  label,
  value,
  onChange,
  error,
  Icon,
  suffix,
  min,
  max,
  step = 1,
  helper
}) {
  return (
    <div className="field">

      <label htmlFor={id}>{label}</label>

      <div className={`input-wrap ${error ? 'has-error' : ''}`}>

        {Icon && <Icon size={17} />}

        <input
          id={id}
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />

        <span className="suffix">{suffix}</span>

      </div>

      {error && (
        <small className="error" id={`${id}-error`}>
          {error}
        </small>
      )}

      {helper && (
        <div className="helper">{helper}</div>
      )}

    </div>
  );
}

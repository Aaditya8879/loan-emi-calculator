
import React from 'react';
import { Calculator } from 'lucide-react';

export default function Header() {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-icon">
          <Calculator size={20} />
        </span>

        <span>
          Clear<span className="brand-light">Calc</span>
        </span>
      </div>

      <span className="top-note">
        PERSONAL FINANCE TOOL
      </span>
    </header>
  );
}

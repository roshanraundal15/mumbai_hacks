import React, { useState } from "react";

function projectedValue(monthly, months, annualRate) {
  const r = annualRate / 12;
  if (r === 0) return monthly * months;
  return Math.round(monthly * (Math.pow(1 + r, months) - 1) / r);
}

export default function SIPCalculator() {
  const [monthly, setMonthly] = useState(500);
  const [years, setYears] = useState(5);
  const fv = projectedValue(monthly, years * 12, 0.12);

  return (
    <div className="sip">
      <h4>SIP Calculator</h4>
      <label>Monthly SIP</label>

      <div className="sip-controls">
        <button className="small" onClick={() => setMonthly(m => Math.max(100, m - 500))}>-</button>
        <input value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} type="number" />
        <button className="small" onClick={() => setMonthly(m => m + 500)}>+</button>
      </div>

      <label style={{marginTop:10}}>Years</label>
      <input type="range" min="1" max="30" value={years} onChange={(e) => setYears(Number(e.target.value))} />

      <div className="projected">
        Projected value ({years} yrs @12%): <strong>₹ {fv.toLocaleString()}</strong>
      </div>
    </div>
  );
}

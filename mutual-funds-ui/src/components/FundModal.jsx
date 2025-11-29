import React from "react";

export default function FundModal({ fund, close }) {
  if (!fund) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal">
        <div style={{display:"flex", alignItems:"flex-start", justifyContent:"space-between"}}>
          <div>
            <h3 style={{margin:0}}>{fund.name}</h3>
            <p style={{color:"#6b7280", marginTop:6}}>{fund.category} • AUM {fund.aum}</p>
          </div>
          <button className="btn ghost" onClick={close}>Close</button>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginTop:16}}>
          <div>
            <h4 style={{margin:0}}>Performance</h4>
            <ul style={{marginTop:8, color:"#334155"}}>
              <li>5Y Annualised: {fund.returns5Y}%</li>
              <li>Risk: {fund.risk}</li>
              <li>Expense Ratio: {fund.expenseRatio}%</li>
            </ul>
          </div>

          <div>
            <h4 style={{margin:0}}>Why invest?</h4>
            <p style={{color:"#334155", marginTop:8}}>
              Diversified basket, managed by professionals. Suitable for long-term goals like retirement, education and wealth creation.
            </p>
          </div>
        </div>

        <div style={{display:"flex", justifyContent:"flex-end", gap:10, marginTop:18}}>
          <button className="btn secondary" onClick={close}>Close</button>
        </div>
      </div>
    </div>
  );
}

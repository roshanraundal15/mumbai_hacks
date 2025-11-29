import React from "react";

export default function FundCard({ fund, onDetails }) {
  const initials = fund.name.split(" ").slice(0,2).map(s=>s[0]).join("").toUpperCase();

  return (
    <div className="fund-card">
      <div className="fund-left">
        <div className="fund-avatar">{initials}</div>
        <div className="fund-meta">
          <div className="name">{fund.name}</div>
          <div className="sub">{fund.category} • AUM {fund.aum} • Risk: {fund.risk}</div>
        </div>
      </div>

      <div className="fund-right">
        <div className="fund-returns">
          <div className="val">{fund.returns5Y}%</div>
          <div className="lbl">5Y (annualised)</div>
        </div>

        <div className="actions">
          <button className="btn secondary" onClick={() => onDetails(fund)}>Details</button>
        </div>
      </div>
    </div>
  );
}

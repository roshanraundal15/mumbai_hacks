import React from "react";

export default function Sidebar({ categories, selected, setSelected, sortBy, setSortBy }) {
  return (
    <aside className="sidebar card">
      <h6>Filters</h6>
      <div>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelected(cat)}
            className={`filter-btn ${selected === cat ? "active" : ""}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{marginTop:12}}>
        <label style={{fontSize:13, color:"#6b7280"}}>Sort by</label>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{width:"100%", padding:10, borderRadius:8, marginTop:8, border:"1px solid #e6e9ef"}}>
          <option value="returns">5Y Returns</option>
          <option value="name">Name</option>
        </select>
      </div>
    </aside>
  );
}

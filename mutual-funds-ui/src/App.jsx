import React, { useMemo, useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import FundCard from "./components/FundCard";
import SIPCalculator from "./components/SIPCalculator";
import FundModal from "./components/FundModal";
import { FUNDS } from "./data/funds";

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("returns");
  const [activeFund, setActiveFund] = useState(null);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(FUNDS.map(f => f.category)))],
    []
  );

  const filtered = useMemo(() => {
    let list = FUNDS.filter(f =>
      selectedCategory === "All" ? true : f.category === selectedCategory
    ).filter(f => f.name.toLowerCase().includes(query.toLowerCase()));

    if (sortBy === "returns") {
      return [...list].sort((a, b) => b.returns5Y - a.returns5Y);
    }
    return [...list].sort((a, b) => a.name.localeCompare(b.name));
  }, [query, selectedCategory, sortBy]);

  return (
    <div className="app">
      <Header query={query} setQuery={setQuery} />

      {/* Hero + SIP */}
      <section className="grid-3">
        <div className="card">
          <div style={{display:"flex", flexDirection:"column", gap:12}}>
            <div>
              <div className="hero-headline">Invest in Mutual Funds</div>
              <div className="hero-sub">
                Start an SIP or make a lumpsum investment — curated funds and powerful tools
                to help you choose the right fund.
              </div>
            </div>

            <div style={{display:"flex", gap:12, alignItems:"flex-start", justifyContent:"space-between", marginTop:8}}>
              <div style={{flex:1}}>
                <div className="stats">
                  <div className="stat">
                    <div className="label">Avg. 5Y Return</div>
                    <div className="value">12.4% p.a.</div>
                  </div>
                  <div className="stat">
                    <div className="label">Top Category</div>
                    <div className="value">Equity Funds</div>
                  </div>
                  <div className="stat">
                    <div className="label">Start From</div>
                    <div className="value">₹ 500</div>
                  </div>
                </div>
              </div>

              <SIPCalculator />
            </div>
          </div>
        </div>

        <aside className="card sidebar">
          <h4 style={{margin:0}}>Why choose funds?</h4>
          <ul style={{marginTop:12, color:"#334155"}}>
            <li style={{marginBottom:6}}>Professionally managed portfolios</li>
            <li style={{marginBottom:6}}>Low starting amounts</li>
            <li style={{marginBottom:6}}>Regulated & transparent</li>
          </ul>

          <div style={{marginTop:12}}>
            <div style={{fontSize:13, color:"#6b7280"}}>Investing tips</div>
            <ol style={{marginTop:8, color:"#334155", paddingLeft:18}}>
              <li>Start early and stay consistent</li>
              <li>Prefer SIPs to time the market</li>
              <li>Check fund's 5-year track record</li>
            </ol>
          </div>
        </aside>
      </section>

      {/* Layout with Sidebar & Fund list */}
      <section className="layout">
        <Sidebar
          categories={categories}
          selected={selectedCategory}
          setSelected={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <main>
          <div className="card">
            <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12}}>
              <h3 style={{margin:0}}>Top Funds</h3>
              <div style={{color:"#6b7280"}}>Showing {filtered.length} funds</div>
            </div>

            <div className="fund-list">
              {filtered.map(f => (
                <FundCard key={f.id} fund={f} onDetails={(fund) => setActiveFund(fund)} />
              ))}
            </div>
          </div>

          {/* Insights banner */}
          <div className="insights">
            <div style={{fontWeight:800, fontSize:18}}>Top Investment Themes</div>
            <p style={{opacity:0.95}}>Index funds, SIP winners and tax-saving ELSS funds.</p>

            <div className="insight-grid">
              <div className="insight-item">
                <div style={{fontSize:12}}>Index Funds</div>
                <div style={{fontWeight:700}}>Low cost • Passive</div>
              </div>
              <div className="insight-item">
                <div style={{fontSize:12}}>Best SIP Funds</div>
                <div style={{fontWeight:700}}>Consistent winners</div>
              </div>
            </div>
          </div>
        </main>
      </section>

      <div className="footer">Built with ❤️ — demo UI (plain CSS)</div>

      <FundModal fund={activeFund} close={() => setActiveFund(null)} />
    </div>
  );
}

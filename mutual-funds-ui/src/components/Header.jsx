import React from "react";
import { Search } from "lucide-react";

export default function Header({ query, setQuery }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">MF</div>
        <div className="title">
          <h1>Mutual Funds</h1>
          <p>Discover, compare and invest in mutual funds</p>
        </div>
      </div>

      <div className="header-actions">
        <div className="search" aria-hidden>
          <span className="icon"><Search size={16} /></span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search funds, categories or fund-house"
            aria-label="Search"
          />
        </div>
      </div>
    </header>
  );
}

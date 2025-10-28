import React from "react";

function TabBouton({ name, activeTab, setActiveTab }) {
  const isActive = activeTab === name;

  return (
    <li className="nav-item">
      <button
        className={`nav-link ${isActive ? "active" : ""}`}
        onClick={() => setActiveTab(name)}
      >
        {name}
      </button>
    </li>
  );
}

export default TabBouton;

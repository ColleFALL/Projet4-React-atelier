import React from "react";

function TabContent({ activeTab, tabs }) {
  const currentTab = tabs.find((tab) => tab.name === activeTab);
  return (
    <div className="tab-content p-3 border border-top-0">
      {currentTab ? currentTab.content : "Onglet inconnu."}
    </div>
  );
}

export default TabContent;

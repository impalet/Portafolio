import "./Tabs.css";

export default function Tabs({
  openTabs,
  activeTab,
  setActiveTab,
  closeFile,
}) {
  return (
    <div className="tabs">
      {openTabs.map((tab) => (
        <div
          key={tab}
          className={`tab ${tab === activeTab ? "active" : ""}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
          <span
            className="close"
            onClick={(e) => {
              e.stopPropagation();
              closeFile(tab);
            }}
          >
            ×
          </span>
        </div>
      ))}
    </div>
  );
}


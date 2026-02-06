import { useState } from "react";
import TitleBar from "./components/TitleBar/TitleBar";
import Sidebar from "./components/Sidebar/Sidebar";
import Explorer from "./components/Explorer/Explorer";
import Tabs from "./components/Tabs/Tabs";
import Editor from "./components/Editor/Editor";
import StatusBar from "./components/StatusBar/StatusBar";
 
import "./App.css";

export default function App() {
  const [openTabs, setOpenTabs] = useState(["README.md"]);
  const [activeTab, setActiveTab] = useState("README.md");

  const openFile = (file) => {
    if (!openTabs.includes(file)) {
      setOpenTabs([...openTabs, file]);
    }
    setActiveTab(file);
  };

  const closeFile = (file) => {
    const newTabs = openTabs.filter((f) => f !== file);

    if (file === activeTab) {
      setActiveTab(newTabs[newTabs.length - 1] || "");
    }

    setOpenTabs(newTabs);
  };

  return (
    <div className="app">
      <TitleBar />

      <div className="body">
        <Sidebar />
        <Explorer openFile={openFile} />

        <div className="main">
          <Tabs
            openTabs={openTabs}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            closeFile={closeFile}
          />

          <Editor activeTab={activeTab} />
        </div>
      </div>

      <StatusBar />
    </div>
  );
}

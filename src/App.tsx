import { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import ClientSettings from "./components/ClientSettings";
import EngineeringCompanySettings from "./components/EngineeringCompanySettings";
import EngineeringSettings from "./components/EngineeringSettings";
import RDSettings from "./components/RDSettings";
import BrandAffiliateSettings from "./components/BrandAffiliateSettings";

import "./App.css";

const App = () => {
  const [activeRole, setActiveRole] = useState("client");

  const renderContent = () => {
    switch (activeRole) {
      case "client":
        return <ClientSettings />;
      case "company":
        return <EngineeringCompanySettings />;
      case "engineer":
        return <EngineeringSettings />;
      case "rnd":
        return <RDSettings />;
      case "influencer":
        return <BrandAffiliateSettings />;
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f3f4f6",
        minHeight: "100vh",
      }}
    >
      <Header />

      <div className="sidebar-content-card">
        <Sidebar active={activeRole} onChange={setActiveRole} />
        <div style={{ flex: 1 }}>{renderContent()}</div>
      </div>
    </div>
  );
};

export default App;

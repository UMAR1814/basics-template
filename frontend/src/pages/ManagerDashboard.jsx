import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import ProjectDashboard from "./ProjectDashboard";

const ManagerDashboard = () => {
  const [activeTab, setActiveTab] = useState("projects");

  const menuItems = [
    {
      key: "projects",
      label: "Projects",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
      ),
    },
  ];

  return (
    <DashboardLayout
      title="Manager Panel"
      menuItems={menuItems}
      activeItem={activeTab}
      onItemClick={setActiveTab}
    >
      <ProjectDashboard embedded />
    </DashboardLayout>
  );
};

export default ManagerDashboard;

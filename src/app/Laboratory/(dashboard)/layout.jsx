"use client";

import LabSidebar from "../components/LabSidebar";
import DashboardHeader from "../components/DashboardHeader";

export default function LaboratoryLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <LabSidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="p-6 flex-1">{children}</main>
      </div>
    </div>
  );
}

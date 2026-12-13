
import React, { useState } from "react";
import {
  LayoutDashboard,
  ScanSearch,
  Upload,
  Package,
  History,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  Radar
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import SingleAnalysis from "./pages/SingleAnalysis";
import BulkAnalysis from "./pages/BulkAnalysis";
import ProductAnalysis from "./pages/ProductAnalysis";
import HistoryPage from "./pages/History";
import SettingsPage from "./pages/Settings";

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "single", label: "Single Analysis", icon: ScanSearch },
  { id: "bulk", label: "Bulk Analysis", icon: Upload },
  { id: "products", label: "Products", icon: Package },
  { id: "history", label: "History", icon: History }
];

const pageTitles = {
  dashboard: "Welcome back!",
  single: "Single Review Analysis",
  bulk: "Bulk Review Analysis",
  products: "Product Analysis",
  history: "Analysis History",
  settings: "Settings"
};

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (activePage) {
      case "single":
        return <SingleAnalysis />;

      case "bulk":
        return <BulkAnalysis />;

      case "products":
        return <ProductAnalysis />;

      case "history":
        return <HistoryPage />;

      case "settings":
        return <SettingsPage />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <Radar size={27} />
          </div>

          <div>
            <h2>Review<span>Radar</span></h2>
            <p>AI REVIEW ANALYTICS</p>
          </div>

          <button
            className="close-sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-link ${
                  activePage === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.id);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <button
            className={`nav-link ${
              activePage === "settings" ? "active" : ""
            }`}
            onClick={() => setActivePage("settings")}
          >
            <Settings size={19} />
            Settings
          </button>

          <div className="sidebar-promo">
            <span className="promo-star">✦</span>
            <h3>Turn Reviews<br />Into Insights</h3>
            <p>Make smarter decisions with AI.</p>
          </div>

          <div className="sidebar-version">
            REVIEWRADAR · V1.0
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        <header className="topbar">

          <div className="header-left">

            <button
              className="menu-button"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="breadcrumb">
                REVIEWRADAR / {activePage.toUpperCase()}
              </p>

              <h1>{pageTitles[activePage]}</h1>

              <p className="header-subtitle">
                Here's your review analytics overview.
              </p>
            </div>

          </div>

          <div className="header-actions">

            <button className="header-icon">
              <Search size={19} />
            </button>

            <button className="header-icon">
              <Bell size={19} />
            </button>

            <div className="user-profile">
              <div className="user-avatar">K</div>

              <div>
                <strong>ReviewRadar User</strong>
                <small>
                  <span className="online-dot"></span>
                  Workspace active
                </small>
              </div>
            </div>

          </div>
        </header>

        <div className="page-content">
          {renderPage()}
        </div>

        <footer className="footer">
          <span>© 2026 ReviewRadar</span>
          <span>Powered by AI ✦</span>
        </footer>

      </main>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

    </div>
  );
}

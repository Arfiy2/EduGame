
import React from "react";
import "./Sidebar.css";

const menuItems = [
  { icon: "🏠", label: "Beranda" },
  { icon: "☰", label: "Bank Soal" },
  { icon: "♧", label: "Sesi Game" },
  { icon: "👥", label: "Kelas & Siswa" },
  { icon: "📊", label: "Laporan" },
  { icon: "⚙️", label: "Pengaturan" },
];

function Sidebar({ activeMenu, setActiveMenu }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">▦</span>
        <h2>DOLAN</h2>
      </div>

      <p className="menu-title">MENU UTAMA</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`menu-item ${
              activeMenu === item.label ? "active" : ""
            }`}
            onClick={() => setActiveMenu(item.label)}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;

export default function Sidebar({
  menu,
  page,
  setPage,
  user,
  isTeacher,
  logout,
  resetQuestionForm,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo-icon">❖</div>
        <h2>DOLAN</h2>
      </div>

      <nav className="sidebar-nav">
        {menu.map((item) => (
          <button
            key={item.id}
            className={page === item.id ? "nav-item active" : "nav-item"}
            onClick={() => {
              resetQuestionForm();
              setPage(item.id);
            }}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
          <div className="user-meta">
            <strong>{user.name}</strong>
            <small>{isTeacher ? "Guru" : "Siswa"}</small>
          </div>
        </div>
        <button className="logout-button" onClick={logout}>
          ↪ Keluar
        </button>
      </div>
    </aside>
  );
}

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo">C</div>
        <h2>ChatConnect</h2>
      </div>

      <div className="sidebar-profile">
        <div className="profile-avatar">A</div>
        <div className="profile-info">
          <h4>Amol</h4>
          <span>My account</span>
        </div>
        <span className="profile-menu">•••</span>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">MENU</p>

        <div className="sidebar-link active">
          <span>▣</span>
          <span>Messages</span>
        </div>

        <div className="sidebar-link">
          <span>◉</span>
          <span>Contacts</span>
        </div>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-link">
          <span>⚙</span>
          <span>Settings</span>
        </div>

        <div className="sidebar-link">
          <span>↪</span>
          <span>Logout</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

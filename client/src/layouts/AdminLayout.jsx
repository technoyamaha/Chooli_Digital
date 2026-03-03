import { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "./AdminLayout.module.css";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  // sourav
  // const [postsSubmenuOpen, setPostsSubmenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const toggleProfileDropdown = () => {
    setProfileDropdownOpen(!profileDropdownOpen);
  };

// sourav
  // const togglePostsSubmenu = () => {
  //   setPostsSubmenuOpen(!postsSubmenuOpen);
  // };

  const toggleSubmenu = (menu) => {
  setOpenSubmenu(openSubmenu === menu ? null : menu);
};

  const isActive = (path) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  const isPostsActive = () => {
    return (
      isActive("/admin/posts") ||
      isActive("/admin/categories") ||
      isActive("/admin/tags")
    );
  };

  const menuItems = [
    { path: "/admin/dashboard", label: "Dashboard", icon: "📊" },
    {
      path: "/admin/posts",
      label: "Posts",
      icon: "📝",
      hasSubmenu: true,
      submenu: [
        { path: "/admin/posts", label: "All Posts", icon: "📝" },
        { path: "/admin/categories", label: "Categories", icon: "📁" },
        { path: "/admin/tags", label: "Tags", icon: "🏷️" },
      ],
    },
    { path: "/admin/home", label: "Homepage", icon: "🏠" },
    { path: "/admin/pages", label: "Pages", icon: "📄" },
    { path: "/admin/comments", label: "Comments", icon: "💬" },
    { path: "/admin/media", label: "Media", icon: "🖼️" },
  ];

  // Add Admin-only menu items
  if (user?.role === "Admin") {
    menuItems.push({ path: "/admin/users", label: "Users", icon: "👥" });
    // sourav
    // menuItems.push({ path: "/admin/settings", label: "Settings", icon: "⚙️" });
    menuItems.push({
  path: "/admin/settings",
  label: "Settings",
  icon: "⚙️",
  hasSubmenu: true,
  submenu: [
    { path: "/admin/settings", label: "Site Settings", icon: "🛠️" },
    { path: "/admin/settings/social", label: "Social Links", icon: "🔗" },
  ],
});
  }

  return (
    <div className={styles.adminLayout}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <button
            className={styles.menuToggle}
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <h1 className={styles.siteTitle}>ReactPress Admin</h1>
        </div>

        <div className={styles.headerRight}>
          <div className={styles.userProfile}>
            <button
              className={styles.profileButton}
              onClick={toggleProfileDropdown}
              aria-label="User menu"
            >
              <span className={styles.userName}>{user?.name || "User"}</span>
              <span className={styles.userRole}>({user?.role})</span>
              <span className={styles.dropdownArrow}>▼</span>
            </button>

            {profileDropdownOpen && (
              <div className={styles.profileDropdown}>
                <div className={styles.dropdownItem}>
                  <strong>{user?.name}</strong>
                  <div className={styles.userEmail}>{user?.email}</div>
                </div>
                <div className={styles.dropdownDivider}></div>
                <button
                  className={styles.dropdownButton}
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ""}`}
      >
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            {menuItems.map((item) => (
              <li key={item.path} className={styles.navItem}>
                {item.hasSubmenu ? (
                  <>
                    <button
                      className={`${styles.navLink} ${isActive(item.path) ? styles.navLinkActive : ""}`}
                      // onClick={togglePostsSubmenu}  
                      onClick={() => toggleSubmenu(item.path)}
                    >
                      <span className={styles.navIcon}>{item.icon}</span>
                      <span className={styles.navLabel}>{item.label}</span>
                      <span
                        className={`${styles.submenuArrow} ${openSubmenu === item.path ? styles.submenuArrowOpen : ""}`}
                      >
                        ▼
                      </span>
                    </button>
                    {openSubmenu === item.path && (
                      <ul className={styles.submenu}>
                        {item.submenu.map((subItem) => (
                          <li key={subItem.path} className={styles.submenuItem}>
                            <Link
                              to={subItem.path}
                              className={`${styles.submenuLink} ${isActive(subItem.path) ? styles.submenuLinkActive : ""}`}
                              onClick={closeSidebar}
                            >
                              <span className={styles.navIcon}>
                                {subItem.icon}
                              </span>
                              <span className={styles.navLabel}>
                                {subItem.label}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.path}
                    className={`${styles.navLink} ${isActive(item.path) ? styles.navLinkActive : ""}`}
                    onClick={closeSidebar}
                  >
                    <span className={styles.navIcon}>{item.icon}</span>
                    <span className={styles.navLabel}>{item.label}</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className={styles.overlay}
          onClick={closeSidebar}
          aria-hidden="true"
        ></div>
      )}

      {/* Main Content */}
      <main className={styles.main}>
        <div className={styles.content}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;

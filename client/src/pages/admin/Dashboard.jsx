import React, { useState, useEffect } from "react";
import dashboardService from "../../services/dashboardService";
import Loading from "../../components/common/Loading";
import Alert from "../../components/common/Alert";
import styles from "./Dashboard.module.css";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await dashboardService.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to load dashboard statistics",
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <h1>Dashboard</h1>
        <Loading text="Loading statistics..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <h1>Dashboard</h1>
        <Alert type="error" message={error} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1>Dashboard</h1>
      <p className={styles.welcome}>
        Welcome to the Chooli Digital admin dashboard.
      </p>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>📝</div>
          <div
            className={styles.statContent}
            onClick={() => navigate("/admin/posts")}
            style={{ cursor: "pointer" }}
          >
            <h3 className={styles.statValue}>{stats?.totalPosts || 0}</h3>
            <p className={styles.statLabel}>Total Posts</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>👥</div>
          <div
            className={styles.statContent}
            onClick={() => navigate("/admin/users")}
            style={{ cursor: "pointer" }}
          >
            <h3 className={styles.statValue}>{stats?.totalUsers || 0}</h3>
            <p className={styles.statLabel}>Total Users</p>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>💬</div>
          <div
            className={styles.statContent}
            onClick={() => navigate("/admin/comments")}
            style={{ cursor: "pointer" }}
          >
            <h3 className={styles.statValue}>{stats?.totalComments || 0}</h3>
            <p className={styles.statLabel}>Total Comments</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

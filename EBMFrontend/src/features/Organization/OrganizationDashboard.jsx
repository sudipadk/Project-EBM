import { useEffect, useState } from "react";
import axios from "axios";
import AuthNavbar from "../../components/AuthNavbar";
import OrganizationNavbar from "../../components/OrganizationNavbar";
import Button from "../../components/Button";
import styles from './OrganizationDashboard.module.css';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export default function OrganizationDashboard() {
  const role = localStorage.getItem("selectedRole");
  const [stats, setStats] = useState({
    total: 0,
    current: 0,
    past: 0,
    events: [],
  });
  const [profileCompleted, setProfileCompleted] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const res = await axios.get("http://localhost:4000/api/v1/events/company/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const today = new Date();
        const events = res.data.events || [];
        const current = events.filter(e => new Date(e.endDate) >= today).length;
        const past = events.length - current;

        setStats({
          total: events.length,
          current,
          past,
          events,
        });

        if (!res.data.profileCompleted) {
          setProfileCompleted(false);
        }
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
      }
    };

    fetchStats();
  }, []);

  const chartData = stats.events.map(e => ({
    name: e.eventTitle,
    participants: e.participants?.length || 0,
  }));

  return (
    <>
      {role === "company" ? <OrganizationNavbar /> : <AuthNavbar />}

      <section className={styles.mainWrapper}>
        <h1 className={styles.pageTitle}>Organization Dashboard</h1>

        <div className={styles.statsGrid}>
          <StatCard title="Total Events" value={stats.total} />
          <StatCard title="Current Events" value={stats.current} />
          <StatCard title="Past Events" value={stats.past} />
        </div>

        {!profileCompleted && (
          <div className={styles.completeProfileSection}>
            <p>Your profile is incomplete.</p>
            <Button text="Complete Profile" onClick={() => window.location.href = "/org/edit-profile"} />
          </div>
        )}

        <div className={styles.chartSection}>
          <h2>Event Participation Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="participants" fill="#4f46e5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.eventListSection}>
          <h2>Your Events</h2>
          <div className={styles.eventCards}>
            {stats.events.map((e) => (
              <div key={e._id} className={styles.eventCard}>
                <h4>{e.eventTitle}</h4>
                <p><strong>Participants:</strong> {e.participants?.length || 0}</p>
                <p><strong>Start:</strong> {new Date(e.startDate).toLocaleDateString()}</p>
                <p><strong>End:</strong> {new Date(e.endDate).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function StatCard({ title, value }) {
  return (
    <div className={styles.statCard}>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}

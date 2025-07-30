import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import styles from "./UserManagement.module.css";
import Button from "../../components/Button";
import AdminNavbar from "./AdminNavbar";

export default function UserManagement() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        console.log("Admin token:", token); // ✅ Check if it exists
        
        const res = await axios.get("http://localhost:4000/api/v1/admin/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsers(res.data.users); // 👈 adjust if response structure differs
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to fetch users. Please try again later.");
      }
    };

    fetchUsers();
  }, []);

  const handleView = (user) => {
    navigate("/admin/single-user-details", { state: { user } });
  };

  return (
    <div className={styles.layout}>
      <AdminNavbar />
      <main className={styles.content}>
        <h1>User Management</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <table className={styles.userTable}>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Name</th>
              <th>Address</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>
                      {user.address
                        ? `${user.address.province}, ${user.address.district}, ${user.address.city}, ${user.address.street}`
                        : "N/A"}
                    </td>
                  <td>{user.email}</td>
                  <td>
                    <Button onClick={() => handleView(user)}>View</Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No users found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
}

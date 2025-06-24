import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "./UserManagement.module.css";
import Button from "../../components/Button";
import AdminNavbar from "./AdminNavbar";

export default function UserManagement() {
  const navigate = useNavigate();

  // Static user data
  const users = [
    {
      id: 1,
      name: "Sudip Adhikari",
      address: "Kathmandu, Nepal",
      email: "sudip@example.com",
      phone: "9812345678",
      username: "sudip123",
      img: "/path/to/img1.jpg",
    },
    {
      id: 2,
      name: "Anjali Sharma",
      address: "Lalitpur, Nepal",
      email: "anjali@example.com",
      phone: "9801234567",
      username: "anjaliS",
      img: "/path/to/img2.jpg",
    },
    {
      id: 3,
      name: "Bishal Thapa",
      address: "Pokhara, Nepal",
      email: "bishal@example.com",
      phone: "9851234567",
      username: "bishalT",
      img: "/path/to/img3.jpg",
    },
    {
      id: 4,
      name: "Manisha Karki",
      address: "Bhaktapur, Nepal",
      email: "manisha@example.com",
      phone: "9841234567",
      username: "manishaK",
      img: "/path/to/img4.jpg",
    },
  ];

  const handleView = (user) => {
    navigate("/admin/single-user-details", { state: { user } });
  };

  return (
    <div className={styles.layout}>
      <AdminNavbar />
      <main className={styles.content}>
        <h1>User Management</h1>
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
            {users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.address}</td>
                <td>{user.email}</td>
                <td>
                  <Button onClick={() => handleView(user)}>View</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

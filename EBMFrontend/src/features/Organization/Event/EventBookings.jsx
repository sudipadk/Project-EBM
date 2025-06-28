import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styles from "./EventBookings.module.css";
import OrganizationNavbar from "../../../components/OrganizationNavbar";

export default function EventBookings() {
  const { id } = useParams(); // eventId
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/v1/registrations/event/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });
        setBookings(res.data.data);
      } catch (err) {
        console.error("Error fetching bookings", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [id]);

  return (
    <>
      <OrganizationNavbar />
      <div className={styles.container}>
        <h2>Users Booked for this Event</h2>

        {loading ? (
          <p>Loading...</p>
        ) : bookings.length === 0 ? (
          <p>No users have booked this event yet.</p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>S.N</th>
                  <th>Profile</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Booked On</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(({ _id, name, email, phone, userId, bookingDate }, index) => (
                  <tr key={_id}>
                    <td>{index + 1}</td>
                    <td>
                      <img
                        src={userId?.profileImg || "/default-avatar.jpg"}
                        alt="avatar"
                        className={styles.avatar}
                      />
                    </td>
                    <td>{userId?.name || name}</td>
                    <td>{userId?.email || email}</td>
                    <td>{userId?.phone || phone}</td>
                    <td>{new Date(bookingDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

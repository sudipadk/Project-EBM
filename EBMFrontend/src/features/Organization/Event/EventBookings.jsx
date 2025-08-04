import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./EventBookings.module.css";
import OrganizationNavbar from "../../../components/OrganizationNavbar";
import { IconPencil } from "../../../components/icons/IconPencil.jsx";
import Button from "../../../components/Button.jsx";

export default function EventBookings() {
  const { id } = useParams(); // eventId
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [eventStartTime, setEventStartTime] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookingsAndEvent = async () => {
      try {
        // Fetch bookings
        const bookingsRes = await axios.get(
          `http://localhost:4000/api/v1/registrations/event/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );
        setBookings(bookingsRes.data.data);

        // Fetch event details (to get start time)
        const eventRes = await axios.get(
          `http://localhost:4000/api/v1/events/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
            },
          }
        );

        const startDateStr = eventRes.data.data.startDate; // e.g. "2025-08-12T00:00:00.000Z"
        const startTimeStr = eventRes.data.data.startTime; // e.g. "09:00"

        // Parse date and override time with startTime
        const startDateObj = new Date(startDateStr);
        const [hours, minutes] = startTimeStr.split(":").map(Number);

        startDateObj.setHours(hours, minutes, 0, 0);

        setEventStartTime(startDateObj);
        console.log("Event start time:", startDateObj);
      } catch (err) {
        console.error("Error fetching bookings or event data", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookingsAndEvent();
  }, [id]);

  const canEdit = eventStartTime && eventStartTime > new Date();

  return (
    <>
      <OrganizationNavbar />
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Users Booked for this Event</h2>

          {canEdit && (
            <Button
              className={styles.editBtn}
              onClick={() => navigate(`/org/edit-event/${id}`)}
              fill="outline"
              layout="sm"
              color="neutralLight"
            >
              <IconPencil /> Edit Event
            </Button>
          )}
        </div>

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

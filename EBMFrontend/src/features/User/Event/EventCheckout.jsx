import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import styles from "./EventCheckout.module.css";
import InputField from "../../../components/InputField";
import Button from "../../../components/Button";
import UserNavbar from "../../../components/UserNavbar";
import { useAuth } from "../../../context/AuthContext";

const EventCheckout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { accessToken, user } = useAuth();

  const [event, setEvent] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
    },
  });

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/api/v1/events/${id}`);
        console.log("Fetched event details:", res.data.data);
        
        setEvent(res.data.data);
      } catch (err) {
        console.error("Failed to fetch event details:", err);
      }
    };
    fetchEventDetails();
  }, [id]);

  const onSubmit = async (data) => {
  if (!event) return;
console.log("Form Submitted:", data);
console.log("Event price:", event?.price);

  try {
    if (event.price === 0) {
      // Free event - complete registration
      await axios.post(
        `http://localhost:4000/api/v1/registrations`,
        { ...data, eventId: id },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      navigate("/event-registration-success");
    } else {
      // Paid event - initiate payment
      const res = await axios.post(
        `http://localhost:4000/api/v1/registrations/create-checkout-session`,
        {
          eventId: event._id,
          eventTitle: event.eventTitle,
          price: event.price,
          banner: event.banner,
          name: data.name,
          email: data.email,
          phone: data.phone
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      // Redirect to Stripe Checkout URL
      console.log("Checkout URL:", res.data.checkoutUrl);

      if (res.data && res.data.checkoutUrl) {
        window.location.href = res.data.checkoutUrl;
      } else {
        console.error("Failed to create checkout session.");
      }
    }
  } catch (err) {
      console.error("Checkout failed:", err);
      if (err.response) {
        console.error("Error response:", err.response.data);
      }
  }

};


  return (
    <>
      <UserNavbar />
      <div className={styles.checkoutWrapper}>
        <div className={styles.checkoutCard}>
          {/* Left Section: Event Details */}
          <div className={styles.leftSection}>
            {event ? (
              <>
                <img src={`http://localhost:4000/uploads/${event.banner}`} alt={event.eventTitle} className={styles.eventImage} />
                <div className={styles.eventInfo}>
                  <h2>{event.eventTitle}</h2>
                  <p><strong>Location:</strong> {event.address}</p>
                  <p><strong>Date:</strong> {new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}</p>

                  <p><strong>Price:</strong> {event.price === 0 ? "Free" : `Rs. ${event.price}`}</p>
                  <p><strong>Company:</strong> {event.postedBy?.companyName || "N/A"}</p>
                </div>
              </>
            ) : (
              <p>Loading event details...</p>
            )}
          </div>

          {/* Right Section: User Form */}
          <div className={styles.rightSection}>
            <h2>Reserve a Spot</h2>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Full Name</label>
                <InputField
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  {...register("name", { required: true })}
                />
                {errors.name && <p className={styles.error}>Name is required</p>}
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="email">Email</label>
                <InputField
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  {...register("email", { required: true })}
                />
                {errors.email && <p className={styles.error}>Email is required</p>}
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="phone">Phone Number</label>
                <InputField
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number (optional)"
                  {...register("phone")}
                />
              </div>

              <Button>Confirm Reservation</Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default EventCheckout;
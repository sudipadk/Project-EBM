import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import styles from "./EventCheckout.module.css";
import InputField from "../../../components/InputField";
import Button from "../../../components/Button";
import UserNavbar from "../../../components/UserNavbar";
import { useAuth } from "../../../context/AuthContext"; // ✅ Import Auth

const EventCheckout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { accessToken } = useAuth(); // ✅ Get token from context

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post(
        `http://localhost:4000/api/v1/registrations`,
        {
          ...data,
          eventId: id,
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`, // ✅ Send token
            "Content-Type": "application/json",
          },
          withCredentials: true, // ✅ if backend uses cookies too
        }
      );
      navigate("/event-registration-success");
    } catch (err) {
      console.error("Registration failed:", err);
    }
  };

  return (
    <>
      <UserNavbar />
      <div className={styles.checkoutContainer}>
        <h2 className={styles.heading}>Event Registration</h2>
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
            <label htmlFor="phone">Phone</label>
            <InputField
              id="phone"
              type="tel"
              placeholder="Enter your phone number (optional)"
              {...register("phone")}
            />
          </div>

          <Button type="submit" label="Register">Submit</Button>
        </form>
      </div>
    </>
  );
};

export default EventCheckout;

import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import styles from "./AddEvent.module.css";
import UserNavbar from "../../../components/UserNavbar";
import InputField from "../../../components/InputField";

export default function AddEvent() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      // Append text fields
      formData.append("eventTitle", data.eventTitle);
      formData.append("eventDescription", data.eventDescription);
      formData.append("address", data.address);
      formData.append("startDate", data.startDate);
      formData.append("endDate", data.endDate);
      formData.append("startTime", data.startTime);
      formData.append("endTime", data.endTime);

      // Append file
      if (data.banner && data.banner.length > 0) {
        formData.append("banner", data.banner[0]);
      } else {
        toast.error("Event banner is required");
        return;
      }

      // Get token from localStorage (adjust if you store token elsewhere)
      const token = localStorage.getItem("token");

      await axios.post("/api/v1/events/create", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Event created successfully!", {
        autoClose: 2000,
        position: "top-right",
      });

      navigate("/");
    } catch (error) {
      toast.error("Failed to create event. Please try again.", {
        autoClose: 2000,
        position: "top-right",
      });
      console.error(error);
    }
  };

  return (
    <>
      <UserNavbar />
      <div className={styles.addEventContainer}>
        <div className={styles.formBox}>
          <h2>Create New Event</h2>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.inputGroup}>
              <label>
                Event Title <span className={styles.required}>*</span>
              </label>
              <InputField
                {...register("eventTitle", { required: "Event title is required" })}
                error={errors.eventTitle?.message}
              />
            </div>

            <div className={styles.inputGroup}>
              <label>
                Description <span className={styles.required}>*</span>
              </label>
              <InputField
                type="textarea"
                {...register("eventDescription", { required: "Description is required" })}
                error={errors.eventDescription?.message}
              />
            </div>

            <div className={styles.inputGroup}>
              <label>
                Address <span className={styles.required}>*</span>
              </label>
              <InputField
                {...register("address", { required: "Address is required" })}
                error={errors.address?.message}
              />
            </div>

            <div className={styles.gridRow}>
              <div className={styles.inputGroup}>
                <label>
                  Start Date <span className={styles.required}>*</span>
                </label>
                <InputField
                  type="date"
                  {...register("startDate", { required: "Start date is required" })}
                  error={errors.startDate?.message}
                />
              </div>

              <div className={styles.inputGroup}>
                <label>
                  End Date <span className={styles.required}>*</span>
                </label>
                <InputField
                  type="date"
                  {...register("endDate", { required: "End date is required" })}
                  error={errors.endDate?.message}
                />
              </div>
            </div>

            <div className={styles.gridRow}>
              <div className={styles.inputGroup}>
                <label>
                  Start Time <span className={styles.required}>*</span>
                </label>
                <InputField
                  type="time"
                  {...register("startTime", { required: "Start time is required" })}
                  error={errors.startTime?.message}
                />
              </div>

              <div className={styles.inputGroup}>
                <label>
                  End Time <span className={styles.required}>*</span>
                </label>
                <InputField
                  type="time"
                  {...register("endTime", { required: "End time is required" })}
                  error={errors.endTime?.message}
                />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label>
                Event Banner <span className={styles.required}>*</span>
              </label>
              <input
                type="file"
                accept="image/*"
                {...register("banner", { required: "Event banner is required" })}
              />
              {errors.banner && <span className={styles.error}>{errors.banner.message}</span>}
            </div>

            <button type="submit" className={styles.submitButton}>
              Create Event
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

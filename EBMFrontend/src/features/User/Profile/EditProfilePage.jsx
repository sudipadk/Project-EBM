import React, { useState, useEffect } from "react";
import styles from "./EditProfilePage.module.css";
import { useAuth } from "../../../context/AuthContext";
import Button from "../../../components/Button";
import UserNavbar from "../../../components/UserNavbar";
import InputField from "../../../components/InputField";

const EditProfilePage = () => {
  const { user, token, login } = useAuth();

  // Store image file separately
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [imageFile, setImageFile] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("address", formData.address);
      if (imageFile) {
        data.append("profileImage", imageFile);
      }

      const res = await fetch("http://localhost:4000/api/v1/users/profile", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          // DO NOT set Content-Type here, browser sets multipart automatically
        },
        body: data,
      });

      if (!res.ok) throw new Error("Failed to update profile");

      const responseData = await res.json();
      login(responseData.data, token); // update context with new user data
      alert("Profile updated successfully");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <UserNavbar />
      <div className={styles.container}>
        <h2>Edit Profile</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.fieldGroup}>
            <label htmlFor="name">Name</label>
            <InputField
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full name"
              required
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="email">Email</label>
            <InputField
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email address"
              required
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="phone">Phone</label>
            <InputField
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone number"
            />
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="address">Address</label>
            <InputField
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
            />
          </div>

          {/* Replace text input with file input for profile image */}
          <div className={styles.fieldGroup}>
            <label htmlFor="image">Profile Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <Button type="submit" disabled={loading} fill="fill" color="primary">
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </div>
    </>
  );
};

export default EditProfilePage;
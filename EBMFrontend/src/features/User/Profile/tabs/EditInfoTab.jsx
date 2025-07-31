import React, { useState, useEffect } from "react";
import styles from "./EditInfoTab.module.css";
import InputField from "../../../../components/InputField";
import Button from "../../../../components/Button";
import { IconFacebook } from "../../../../components/icons/IconFacebook";
import { IconInstagram } from "../../../../components/icons/IconInstagram";
import { IconX } from "../../../../components/icons/IconX";
import { useAuth } from "../../../../context/AuthContext";

const EditUserProfile = () => {
  const { user, accessToken, login } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    gender: "",
    province: "",
    district: "",
    city: "",
    street: "",
    latitude: "",
    longitude: "",
    facebook: "",
    instagram: "",
    x: "",
    about: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Prefill data from user context
  useEffect(() => {
    if (user) {
      const [first, ...last] = user.name?.split(" ") || [];
      setFormData({
        firstName: first || "",
        lastName: last?.join(" ") || "",
        phone: user.phone || "",
        email: user.email || "",
        gender: user.gender || "",
        profileImage: user.profileImage || "",
        province: user.address?.province || "",
        district: user.address?.district || "",
        city: user.address?.city || "",
        street: user.address?.street || "",
        latitude: user.address?.lat || "",
        longitude: user.address?.long || "",
        facebook: user.socialLinks?.facebook || "",
        instagram: user.socialLinks?.instagram || "",
        x: user.socialLinks?.x || "",
        about: user.description || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenderChange = (value) => {
    setFormData(prev => ({ ...prev, gender: value }));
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
              data.append("name", formData.firstName + " " + formData.lastName);
              data.append("phone", formData.phone);
              data.append("email", formData.email);
              data.append("gender", formData.gender);
              data.append("about", formData.about);

              // Send address and socialLinks as JSON strings
              data.append("address", JSON.stringify({
                province: formData.province,
                district: formData.district,
                city: formData.city,
                street: formData.street,
                lat: formData.latitude,
                long: formData.longitude,
              }));

              data.append("socialLinks", JSON.stringify({
                facebook: formData.facebook,
                instagram: formData.instagram,
                x: formData.x,
              }));

              if (imageFile) {
                data.append("profileImage", imageFile);
              }


      const res = await fetch("http://localhost:4000/api/v1/users/profile", {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: data,
      });

      if (!res.ok) throw new Error("Failed to update profile");

      const resData = await res.json();
      login(resData.data, accessToken);
      alert("Profile updated successfully");
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.editProfileWrapper}>
      <h2>Edit User Information</h2>
      <p>Update your profile's information</p>

      <div className={styles.section}>
        <h4>Basic Details</h4>
        <div className={styles.basicDetails}>
          <div className={styles.profileImageSection}>
            <div className={styles.imagePlaceholder}>📷</div>
            <div className={styles.imageButtons}>
              <Button variant="secondary" type="button">Remove</Button>
              <input type="file" onChange={handleFileChange} accept="image/*" />
            </div>
            <p className={styles.recommendation}>
              Recommended: Square image, at least 300x300 pixels, JPG or PNG format
            </p>
          </div>

          <div className={styles.formGrid}>
            <div>
              <label htmlFor="firstName">First Name*</label>
              <InputField
                id="firstName"
                name="firstName"
                layout="sm"
                value={formData.firstName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="lastName">Last Name</label>
              <InputField
                id="lastName"
                name="lastName"
                layout="sm"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="phone">Phone no*</label>
              <InputField
                id="phone"
                name="phone"
                layout="sm"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="email">E-mail*</label>
              <InputField
                id="email"
                name="email"
                layout="sm"
                value={formData.email}
                onChange={handleChange}
                disabled
              />
            </div>

            <div className={styles.genderSection}>
              <label>Gender</label>
              <div className={styles.genderOptions}>
                {["male", "female", "others"].map(opt => (
                  <label key={opt}>
                    <input
                      type="radio"
                      name="gender"
                      value={opt}
                      checked={formData.gender === opt}
                      onChange={() => handleGenderChange(opt)}
                    />{" "}
                    {opt.charAt(0).toUpperCase() + opt.slice(1)}
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.addressSection}>
              <h4>Address Section</h4>
              <div className={styles.addressGrid}>
                <div>
                  <label htmlFor="province">Province*</label>
                  <InputField id="province" name="province" layout="sm" value={formData.province} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="district">District*</label>
                  <InputField id="district" name="district" layout="sm" value={formData.district} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="city">City*</label>
                  <InputField id="city" name="city" layout="sm" value={formData.city} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="street">Street*</label>
                  <InputField id="street" name="street" layout="sm" value={formData.street} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="latitude">Latitude</label>
                  <InputField id="latitude" name="latitude" layout="sm" value={formData.latitude} onChange={handleChange} />
                </div>
                <div>
                  <label htmlFor="longitude">Longitude</label>
                  <InputField id="longitude" name="longitude" layout="sm" value={formData.longitude} onChange={handleChange} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h4>Social Media Links</h4>
        <div className={styles.socialGrid}>
          <div>
            <label htmlFor="facebook"><IconFacebook /> Facebook</label>
            <InputField id="facebook" name="facebook" layout="sm" value={formData.facebook} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="instagram"><IconInstagram /> Instagram</label>
            <InputField id="instagram" name="instagram" layout="sm" value={formData.instagram} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="x"><IconX /> Twitter (X)</label>
            <InputField id="x" name="x" layout="sm" value={formData.x} onChange={handleChange} />
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h4>About You</h4>
        <div className={styles.about}>
          <label htmlFor="about">About*</label>
          <textarea
            id="about"
            name="about"
            placeholder="Describe about yourself"
            rows={8}
            className={styles.aboutTextarea}
            value={formData.about}
            onChange={handleChange}
          />
        </div>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.actionSection}>
        <Button type="submit" layout="sm" disabled={loading}>
          {loading ? "Saving..." : "Apply Changes"}
        </Button>
        <Button type="button" layout="sm" color="neutral">
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default EditUserProfile;

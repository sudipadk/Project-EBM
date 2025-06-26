import React, { useState } from "react";
import styles from "./ProfilePage.module.css";
import { Tabs, Tab } from "@mui/material";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa";
import { BsGenderMale } from "react-icons/bs";
import { useAuth } from "../../../context/AuthContext";
import UserNavbar from "../../../components/UserNavbar";
import Button from "../../../components/Button";
import { IconUserProfile } from "../../../components/icons/IconUserProfile";
import { useNavigate } from "react-router-dom";

const ProfilePage = () => {
  const [tab, setTab] = useState(0);
  const { user } = useAuth();

  const navigate = useNavigate();

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  if (!user) return <p>Loading user profile...</p>;

  return (
    <>
      <UserNavbar />
      <div className={styles.container}>
        <div className={styles.mainContent}>
          {/* Left Side */}
          <div className={styles.leftPanel}>
            <div className={styles.profileHeader}>
              <div className={styles.profileInfo}>
                <img
                  src={user.profileImg || "https://avatars.githubusercontent.com/u/1?v=4"}
                  alt="avatar"
                  className={styles.avatar}
                />
                <div>
                  <h2 className={styles.name}>{user.name || "Full Name"}</h2>
                  <p className={styles.location}>{user.address || "Unknown Location"}</p>
                </div>
              </div>
              <Button
                onClick={() => navigate("/userProfile/edit")}
                layout="fit"
                icon={<IconUserProfile />}
                fill="fill"
              >
                Edit profile
              </Button>
            </div>

            <div className={styles.tabSection}>
              <Tabs
                value={tab}
                onChange={handleTabChange}
                textColor="primary"
                indicatorColor="primary"
                variant="fullWidth"
              >
                <Tab label="About" />
                <Tab label="Events" />
                <Tab label="History" />
              </Tabs>

              {tab === 0 && (
                <div className={styles.tabContent}>
                  <div>
                    <h3 className={styles.label}>About User</h3>
                    <p className={styles.aboutText}>
                      {user.description || "No description provided."}
                    </p>
                  </div>
                </div>
              )}

              {tab === 1 && (
                <div className={styles.tabContent}>
                  <h3 className={styles.label}>Events</h3>
                  <p>No events available.</p>
                </div>
              )}
              {tab === 2 && (
                <div className={styles.tabContent}>
                  <h3 className={styles.label}>History</h3>
                  <p>No activity history available.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Side */}
          <div className={styles.rightPanel}>
            <h3 className={styles.sectionTitle}>User Information</h3>
            <ul className={styles.infoList}>
              <li><span className={styles.infoLabel}>Technology</span></li>
              <li><BsGenderMale className={styles.icon} /> {user.gender || "N/A"}</li>
              <li><FaMapMarkerAlt className={styles.icon} /> {user.address || "Not provided"}</li>
              <li><FaPhone className={styles.icon} /> {user.phone || "Not provided"}</li>
              <li><FaEnvelope className={styles.icon} /> {user.email || "Not provided"}</li>
            </ul>

            <div className={styles.socialSection}>
              <h4 className={styles.socialTitle}>Social Media</h4>
              <div className={styles.socialIcons}>
                {user.facebook && <FaFacebook className={styles.socialIcon} />}
                {user.instagram && <FaInstagram className={styles.socialIcon} />}
                {user.twitter && <FaTwitter className={styles.socialIcon} />}
                {user.linkedin && <FaLinkedin className={styles.socialIcon} />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;

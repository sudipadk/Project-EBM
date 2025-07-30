import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./ProfilePage.module.css";
import Button from "../../../components/Button.jsx";
import { IconUserProfile } from "../../../components/icons/IconUserProfile.jsx";
import { IconLocationPinned } from "../../../components/icons/IconLocationPinned.jsx";
import { IconPhone } from "../../../components/icons/IconPhone.jsx";
import { IconEnvelope } from "../../../components/icons/IconEnvelope.jsx";
import { IconInstagram } from "../../../components/icons/IconInstagram.jsx";
import { IconFacebook } from "../../../components/icons/IconFacebook.jsx";
import { IconX } from "../../../components/icons/IconX.jsx";
import { useAuth } from "../../../context/AuthContext.jsx";
import UserNavbar from "../../../components/UserNavbar.jsx";
import EventHistory from "./tabs/EventHistory.jsx";
import EventsReserved from "./tabs/ReservedEvents.jsx";
import EditInfoTab from "./tabs/EditInfoTab.jsx";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("about");
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEditTab, setShowEditTab] = useState(false); // ✅ state to show/hide Edit tab
  const { accessToken } = useAuth();

  const api = axios.create({
    baseURL: "http://localhost:4000/api/v1",
    withCredentials: true,
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  useEffect(() => {
    if (!accessToken) return;

    const fetchUserProfile = async () => {
      try {
        const res = await api.get("/users/me");
        setUserData(res.data?.data || null);
      } catch (err) {
        console.error("Error fetching user profile:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [accessToken]);

  if (loading) return <p>Loading user profile...</p>;
  if (!userData) return <p>Unable to load profile data.</p>;

  const fullAddress = userData.address
    ? `${userData.address.street || ""}, ${userData.address.city || ""}, ${userData.address.district || ""}, ${userData.address.province || ""}`
    : "Unknown Location";

  const avatar = userData.profileImage?.trim()
  ? `http://localhost:4000/${userData.profileImage}`
  : "https://avatars.githubusercontent.com/u/1?v=4";

  return (
    <>
      <UserNavbar />
      <div className={styles.container}>
        <div className={styles.profileHeader}>
          <div className={styles.profileInfo}>
            <img src={avatar} alt="avatar" className={styles.avatar} />
            <div>
              <h2 className={styles.name}>{userData.name || "Full Name"}</h2>
              <p className={styles.location}>{fullAddress}</p>
            </div>
          </div>
          <Button
            onClick={() => {
              setShowEditTab(true); // ✅ reveal Edit tab
              setActiveTab("edit"); // ✅ switch to Edit tab
            }}
            layout="fit"
            icon={<IconUserProfile />}
            fill="fill"
          >
            Edit Profile
          </Button>
        </div>

        <div className={styles.tabsContainer}>
          <div className={styles.tabs}>
            {["about", "events", "history"]
              .concat(showEditTab ? ["edit"] : []) // ✅ conditionally include Edit tab
              .map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
          </div>
        </div>

        <div className={styles.tabContentWrapper}>
          {activeTab === "about" && (
            <div className={styles.aboutContent}>
              <div className={styles.aboutLeft}>
                <div className={styles.introSection}>
                  <h2>About {userData.name}</h2>
                  <div className={styles.aboutText}>
                    <p>{userData.description || "No description provided."}</p>
                  </div>
                </div>
              </div>

              <div className={styles.infoAndSocial}>
                <div className={styles.userOtherInfo}>
                  <h2>User Information</h2>
                  <div className={styles.infoList}>
                    <span><IconLocationPinned /> {fullAddress}</span>
                    <span><IconPhone /> {userData.phone || "Not provided"}</span>
                    <span><IconEnvelope /> {userData.email || "Not provided"}</span>
                  </div>
                </div>

                <div className={styles.socialInfo}>
                  <h4>Social Media</h4>
                  <div className={styles.socialsList}>
                    {userData.socialLinks?.instagram && (
                      <a href={userData.socialLinks.instagram} target="_blank" rel="noreferrer">
                        <IconInstagram />
                      </a>
                    )}
                    {userData.socialLinks?.facebook && (
                      <a href={userData.socialLinks.facebook} target="_blank" rel="noreferrer">
                        <IconFacebook />
                      </a>
                    )}
                    {userData.socialLinks?.x && (
                      <a href={userData.socialLinks.x} target="_blank" rel="noreferrer">
                        <IconX />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "events" && (
            <div className={styles.tabContent}>
              <h3 className={styles.label}>Your Booked Events</h3>
              <EventsReserved />
            </div>
          )}

          {activeTab === "history" && (
            <div className={styles.tabContent}>
              <h3 className={styles.label}>Past Bookings</h3>
              <EventHistory />
            </div>
          )}

          {activeTab === "edit" && showEditTab && ( // ✅ show only if activated
            <div className={styles.tabContent}>
              <h3 className={styles.label}>Edit Profile Information</h3>
              <EditInfoTab userData={userData} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

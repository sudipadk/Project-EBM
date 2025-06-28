import React, { useState } from "react";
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
import EditInfoTab from "./tabs/EditInfoTab.jsx"; // ✅ Import Edit Tab

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("about");
  const { user } = useAuth();

  if (!user) return <p>Loading user profile...</p>;

  return (
    <>
      <UserNavbar />
      <div className={styles.container}>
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
            onClick={() => setActiveTab("edit")}
            layout="fit"
            icon={<IconUserProfile />}
            fill="fill"
          >
            Edit Profile
          </Button>
        </div>

        <div className={styles.tabsContainer}>
          <div className={styles.tabs}>
            <button
              type="button"
              className={`${styles.tab} ${activeTab === "about" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("about")}
            >
              About
            </button>
            <button
              type="button"
              className={`${styles.tab} ${activeTab === "events" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("events")}
            >
              Events
            </button>
            <button
              type="button"
              className={`${styles.tab} ${activeTab === "history" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("history")}
            >
              History
            </button>
            <button
              type="button"
              className={`${styles.tab} ${activeTab === "edit" ? styles.activeTab : ""}`}
              onClick={() => setActiveTab("edit")}
            >
              Edit
            </button>
          </div>
        </div>

        <div className={styles.tabContentWrapper}>
          {activeTab === "about" && (
            <div className={styles.aboutContent}>
              <div className={styles.aboutLeft}>
                <div className={styles.introSection}>
                  <h2>About {user.name}</h2>
                  <div className={styles.aboutText}>
                    <p>{user.description || "No description provided."}</p>
                  </div>
                </div>
              </div>

              <div className={styles.infoAndSocial}>
                <div className={styles.userOtherInfo}>
                  <h2>User Information</h2>
                  <div className={styles.infoList}>
                    <span><IconLocationPinned /> {user.address || "Not provided"}</span>
                    <span><IconPhone /> {user.phone || "Not provided"}</span>
                    <span><IconEnvelope /> {user.email || "Not provided"}</span>
                  </div>
                </div>

                <div className={styles.socialInfo}>
                  <h4>Social Media</h4>
                  <div className={styles.socialsList}>
                    {user.instagram && (
                      <a href={`https://instagram.com/${user.instagram}`} target="_blank" rel="noreferrer">
                        <IconInstagram />
                      </a>
                    )}
                    {user.facebook && (
                      <a href={`https://facebook.com/${user.facebook}`} target="_blank" rel="noreferrer">
                        <IconFacebook />
                      </a>
                    )}
                    {user.twitter && (
                      <a href={`https://twitter.com/${user.twitter}`} target="_blank" rel="noreferrer">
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

          {activeTab === "edit" && (
            <div className={styles.tabContent}>
              <h3 className={styles.label}>Edit Profile Information</h3>
              <EditInfoTab />
            </div>
          )}
        </div>
      </div>
    </>
  );
}

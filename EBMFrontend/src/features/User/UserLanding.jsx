import { useEffect, useState } from "react";
import UserNavbar from "../../components/UserNavbar";
import AuthNavBar from "../../components/AuthNavbar";
import Footer from "../../components/Footer";

import NearbyEvents from "./Landing/NearbyEvents";
// import MostInvolvedEvents from "./Landing/MostInvolvedEvents";
// import MostPopularCompanies from "./Landing/MostPopularCompanies";
// import RecentlyClosedEvents from "./Landing/RecentlyClosedEvents";

import styles from "./UserLanding.module.css";

export default function UserLanding() {
  const [locationAllowed, setLocationAllowed] = useState(false);
  const [checkingLocation, setCheckingLocation] = useState(true);

  const role = localStorage.getItem("selectedRole");

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Later use latitude & longitude with H3
          setLocationAllowed(true);
          setCheckingLocation(false);
        },
        (error) => {
          console.warn("Location access denied:", error);
          setLocationAllowed(false);
          setCheckingLocation(false);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
      setLocationAllowed(false);
      setCheckingLocation(false);
    }
  }, []);

  return (
    <>
      {role === "user" ? <UserNavbar /> : <AuthNavBar />}

      <div className={styles.Banner}>
        {/* <img src="BANNER.svg" alt="Welcome Banner" /> */}
      </div>

      <section className={styles.sectionWrapper}>
        {checkingLocation ? (
          <p className={styles.message}>Checking your location...</p>
        ) : locationAllowed ? (
          <NearbyEvents />
        ) : (
          <div className={styles.locationPrompt}>
            <h2>Location Access Required</h2>
            <p>Please enable location services in your browser to view events near you.</p>
          </div>
        )}
      </section>

      {/* <section className={styles.sectionWrapper}>
        <MostInvolvedEvents />
      </section>

      <section className={styles.sectionWrapper}>
        <MostPopularCompanies />
      </section>

      <section className={styles.sectionWrapper}>
        <RecentlyClosedEvents />
      </section> */}

        <Footer />
    </>
  );
}

import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AboutTab.module.css";

import Button from "../../../components/Button.jsx";
import Footer from "../../../components/Footer.jsx";

import { IconOrganizationBuilding } from "../../../components/icons/IconOrganizationBuilding.jsx";
import { IconPeople } from "../../../components/icons/IconPeople.jsx";
import { IconLocationPinned } from "../../../components/icons/IconLocationPinned.jsx";
import { IconPhone } from "../../../components/icons/IconPhone.jsx";
import { IconEnvelope } from "../../../components/icons/IconEnvelope.jsx";
import { IconInstagram } from "../../../components/icons/IconInstagram.jsx";
import { IconFacebook } from "../../../components/icons/IconFacebook.jsx";
import { IconX } from "../../../components/icons/IconX.jsx";

export default function AboutTab() {
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  // Axios instance with credentials
  const api = axios.create({
    baseURL: "http://localhost:4000/api/v1",
    withCredentials: true,
  });

  useEffect(() => {
    const fetchCompanyProfile = async () => {
      try {
        const response = await api.get("/companies/me");
        setCompany(response.data?.data || null);
      } catch (err) {
        console.error("Error fetching company profile:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanyProfile();
  }, []);

  if (loading) return <p>Loading company profile...</p>;
  if (!company) return <p>Failed to load company details.</p>;

  const {
    companyName,
    companyType,
    description,
    phone,
    email,
    address,
    socials,
  } = company;

  const industry = companyType || "Technology";
  const employeeCount = "N/A";
  const formattedAddress = address?.street && address?.city
    ? `${address.street}, ${address.city}`
    : "Address not available";

  const aboutParagraphs = description
    ? description.split("\n").filter(Boolean)
    : ["No description provided."];

  return (
    <div className={styles.aboutContent}>
      <div className={styles.aboutAndBenefits}>
        <div className={styles.introSection}>
          <h2>About {companyName}</h2>
          <div className={styles.aboutText}>
            {aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.infoAndHiring}>
        <div className={styles.companyOtherInfo}>
          <h2>Company Information</h2>
          <div className={styles.infoList}>
            <span>
              <IconOrganizationBuilding />
              {industry}
            </span>
            <span>
              <IconPeople />
              {employeeCount}
            </span>
            <span className={styles.showLocation}>
              <span className={styles.locationDetails}>
                <IconLocationPinned />
                {formattedAddress}
              </span>
              <Button fill="text" color="accent">
                Show Location
              </Button>
            </span>
            <span>
              <IconPhone />
              {phone || "Not provided"}
            </span>
            <span>
              <IconEnvelope />
              {email || "Not provided"}
            </span>
          </div>

          <div className={styles.socialInfo}>
            <h4>Social Media</h4>
            <div className={styles.socialsList}>
              {socials?.instagram && (
                <a
                  href={`https://instagram.com/${socials.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconInstagram />
                </a>
              )}
              {socials?.facebook && (
                <a
                  href={`https://facebook.com/${socials.facebook}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconFacebook />
                </a>
              )}
              {socials?.x && (
                <a
                  href={`https://twitter.com/${socials.x}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <IconX />
                </a>
              )}
            </div>
          </div>
        </div>

        <div>
          <Footer />
        </div>
      </div>
    </div>
  );
}

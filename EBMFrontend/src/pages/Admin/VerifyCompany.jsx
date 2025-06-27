import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import styles from "./VerifyCompany.module.css";
import Button from "../../components/Button";
import AdminNavbar from "./AdminNavbar";

export default function VerifyCompany() {
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        console.log("Admin token:", token);

        const res = await axios.get("http://localhost:4000/api/v1/admin/companies", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setCompanies(res.data.companies); // adjust if response structure differs
      } catch (err) {
        console.error("Error fetching companies:", err);
        setError("Failed to fetch companies. Please try again later.");
      }
    };

    fetchCompanies();
  }, []);

  const handleView = (company) => {
    navigate("/admin/single-company-details", { state: { company } });
  };

  const handleVerify = async (companyId) => {
    try {
      const token = localStorage.getItem("accessToken");
      await axios.patch(
        `http://localhost:4000/api/v1/admin/companies/${companyId}/verify`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      // After verification, refresh the list or update the state
      setCompanies((prev) =>
        prev.map((comp) =>
          comp._id === companyId ? { ...comp, isVerified: true } : comp
        )
      );
    } catch (err) {
      console.error("Verification failed:", err);
      alert("Verification failed. Please try again.");
    }
  };

  return (
    <div className={styles.layout}>
      <AdminNavbar />
      <main className={styles.content}>
        <h1>Verify Companies</h1>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <table className={styles.companyTable}>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Company Name</th>
              <th>Email</th>
              <th>Verification Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {companies.length > 0 ? (
              companies.map((company, index) => (
                <tr key={company._id}>
                  <td>{index + 1}</td>
                  <td>{company.companyName}</td>
                  <td>{company.email}</td>
                  <td>
                    {company.isVerified ? (
                      <span className={styles.verified}>Verified</span>
                    ) : (
                      <span className={styles.notVerified}>Not Verified</span>
                    )}
                  </td>
                  <td className={styles.actionButtons}>
                    <Button onClick={() => handleView(company)}>View</Button>{" "}
                    {!company.isVerified && (
                      <Button onClick={() => handleVerify(company._id)} variant="success">
                        Verify
                      </Button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No companies found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
}

import { useState } from "react";
import styles from "./EditTab.module.css";
import Button from "../../../components/Button.jsx";
import InputField from "../../../components/InputField.jsx";
import { IconInstagram } from "../../../components/icons/IconInstagram.jsx";
import { IconFacebook } from "../../../components/icons/IconFacebook.jsx";
import { IconX } from "../../../components/icons/IconX.jsx";
import ImageUpload from "../../../components/ImageUpload.jsx";
import { AuthProvider } from "../../../context/AuthContext.jsx";

import { useContext } from "react";
import axios from "axios";

const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();

  // Append fields (exclude email)
  formData.append("orgName", orgName);
  formData.append("district", district);
  formData.append("address", address);
  formData.append("phone", phone);
  formData.append("foundedYear", foundedYear);
  formData.append("firstName", firstName);
  formData.append("sizeType", sizeType);
  formData.append("minValue", minValue);
  if (sizeType === "range") formData.append("maxValue", maxValue);
  formData.append("about", about);
  formData.append("instagram", instagram);
  formData.append("facebook", facebook);
  formData.append("twitter", twitter);

  if (companyLogo) formData.append("companyLogo", companyLogo);
  if (companyCover) formData.append("companyCover", companyCover);

  try {
    const { token } = useContext(AuthProvider); // You must get accessToken from context

    const response = await axios.put(
      "http://localhost:4000/api/v1/companies/update",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      }
    );

    console.log("✅ Company Updated:", response.data);
    // Optionally show toast or navigate
  } catch (error) {
    console.error("❌ Update failed:", error.response?.data || error.message);
    // Optionally show error to user
  }
};




export default function EditTab() {
  const [orgName, setOrgName] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [foundedYear, setFoundedYear] = useState("");
  const [firstName, setFirstName] = useState("");
  const [sizeType, setSizeType] = useState("fixed");
  const [minValue, setMinValue] = useState("");
  const [maxValue, setMaxValue] = useState("");
  const [about, setAbout] = useState("");
  const [instagram, setInstagram] = useState("");
  const [facebook, setFacebook] = useState("");
  const [twitter, setTwitter] = useState("");
  const [companyLogo, setCompanyLogo] = useState(null);
  const [companyCover, setCompanyCover] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      orgName,
      district,
      address,
      phone,
      email,
      foundedYear,
      firstName,
      sizeType,
      minValue,
      maxValue,
      about,
      instagram,
      facebook,
      twitter,
      companyLogo,
      companyCover,
    };
    console.log("🚀 Submitted Data:", payload);
  };

  return (
    <section className={styles.editTabSection}>
      <div className={styles.pageTitle}>
        <h1>Edit Information</h1>
        <p>Update your company's profile information</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Basic Details */}
        <div className={styles.basicDetails}>
          <h2>Basic Details</h2>
          <div className={styles.bd_container}>
            <div className={styles.inputfield}>
              <label>Organization's Name<span className={styles.requiredAsterisk}>*</span></label>
              <InputField placeholder="Enter Organization's Name" layout="md" value={orgName} onChange={(e) => setOrgName(e.target.value)} />
            </div>
            <div className={styles.inputfield}>
              <label>District<span className={styles.requiredAsterisk}>*</span></label>
              <InputField placeholder="Enter District" layout="md" value={district} onChange={(e) => setDistrict(e.target.value)} />
            </div>
            <div className={styles.inputfield}>
              <label>Address<span className={styles.requiredAsterisk}>*</span></label>
              <InputField placeholder="Enter Address" layout="md" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div className={styles.inputfield}>
              <label>Phone No.<span className={styles.requiredAsterisk}>*</span></label>
              <InputField placeholder="Enter Phone no" layout="md" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className={styles.inputfield}>
              <label>E-mail<span className={styles.requiredAsterisk}>*</span></label>
              <InputField placeholder="Enter Organization's Email" layout="md" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className={styles.inputfield}>
              <label>Founded Year<span className={styles.requiredAsterisk}>*</span></label>
              <InputField placeholder="Enter Founded Year" layout="md" value={foundedYear} onChange={(e) => setFoundedYear(e.target.value)} />
            </div>
          </div>
        </div>

        {/* Company Info */}
        <div className={styles.companyInfo}>
          <h2>Company Information</h2>
          <div className={styles.ci_container}>
            <div className={styles.inputfield}>
              <label>Owner's Name<span className={styles.requiredAsterisk}>*</span></label>
              <InputField placeholder="Enter Owner's Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            </div>

          <div className={styles.middle}>
            <div className={styles.companySize}>
              <label className={styles.inputLabel}>Company Size</label>
              <div className={styles.radioGroup}>
                <label>
                  <input
                    type="radio"
                    name="sizeType"
                    value="fixed"
                    checked={sizeType === "fixed"}
                    onChange={(e) => setSizeType(e.target.value)}
                  />
                  Fixed
                </label>
                <label>
                  <input
                    type="radio"
                    name="sizeType"
                    value="range"
                    checked={sizeType === "range"}
                    onChange={(e) => setSizeType(e.target.value)}
                  />
                  Range
                </label>
              </div>

              <div className={styles.minmax}>
                <div className={styles.inputWrapper}>
                  <label>Minimum<span className={styles.requiredAsterisk}>*</span></label>
                  <InputField
                    layout="sm"
                    value={minValue}
                    onChange={(e) => setMinValue(e.target.value)}
                    placeholder="e.g. 10"
                  />
                </div>
                <div className={styles.inputWrapper}>
                  <label>Maximum</label>
                  <InputField
                    layout="sm"
                    value={maxValue}
                    onChange={(e) => setMaxValue(e.target.value)}
                    placeholder="e.g. 50"
                    disabled={sizeType === "fixed"}
                    className={sizeType === "fixed" ? styles.disabledInput : ""}
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.textAreaGroup}>
              <label>About<span className={styles.requiredAsterisk}>*</span></label>
              <textarea
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                placeholder="Describe your company"
                rows={4}
                className={styles.textarea}
              />
            </div>
          </div>
        </div>

        {/* Social Profile */}
        <div className={styles.socialProfile}>
          <h2>Social Profile</h2>
          <div className={styles.sp_container}>
            <div className={styles.social}>
              <IconInstagram />
              <InputField placeholder="e.g. instagram_username" layout="fw" value={instagram} onChange={(e) => setInstagram(e.target.value)} />
            </div>
            <div className={styles.social}>
              <IconFacebook />
              <InputField placeholder="e.g. facebook_username" layout="fw" value={facebook} onChange={(e) => setFacebook(e.target.value)} />
            </div>
            <div className={styles.social}>
              <IconX />
              <InputField placeholder="e.g. twitter_username" layout="fw" value={twitter} onChange={(e) => setTwitter(e.target.value)} />
            </div>
          </div>
        </div>

        {/* Brand Assets */}
        <div className={styles.brandAssets}>
          <h2>Brand Assets</h2>
          <div className={styles.ba_container}>
            <div className={styles.logoContainer}>
              <ImageUpload
                id="companyLogo"
                shape="circle"
                imgFile={companyLogo}
                onChange={(file) => setCompanyLogo(file)}
              />
              <div className={styles.rightSide}>
                <label>Company Logo</label>
                <Button type="button" layout="xs" color="neutralLight" fill="outline" onClick={() => setCompanyLogo(null)}>
                  Remove
                </Button>
              </div>
            </div>
            <span>Recommended: Square image, at least 300x300px, JPG or PNG</span>

            <div className={styles.coverContainer}>
              <label>Cover Photo</label>
              <ImageUpload
                id="companyCover"
                imgFile={companyCover}
                ImgUploadText="Upload Cover Photo"
                onChange={(file) => setCompanyCover(file)}
              />
              <Button className={styles.removeBtns} type="button" layout="xs" color="neutralLight" fill="outline" onClick={() => setCompanyCover(null)}>
                Remove
              </Button>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className={styles.buttons}>
          <Button layout="sm" fill="outline" color="neutralLight" type="button">
            Cancel
          </Button>
          <Button layout="sm" type="submit">
            Save Changes
          </Button>
        </div>
      </form>
    </section>
  );
}
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import Button from "../../../components/Button";
import InputField from "../../../components/InputField";
import { IconCross } from "../../../components/icons/IconCross";
import { IconAdd } from "../../../components/icons/IconAdd";
import OrganizationNavbar from "../../../components/OrganizationNavBar";
import ImageUpload from "../../../components/ImageUpload";
import EventLocationPicker from "./EventLocationPicker";
import styles from "./PostEvent.module.css";

const EVENT_TYPE_OPTIONS = [
  { value: "Conference", label: "Conference" },
  { value: "Workshop", label: "Workshop" },
  { value: "Seminar", label: "Seminar" },
  { value: "Meetup", label: "Meetup" },
  { value: "Exhibition", label: "Exhibition" },
  { value: "Hackathon", label: "Hackathon" },
  { value: "Food Fest", label: "Food Fest" },
  { value: "Bike Launch", label: "Bike Launch" },
  { value: "Product Launch", label: "Product Launch" },
  { value: "Tech Expo", label: "Tech Expo" },
  { value: "Art Exhibition", label: "Art Exhibition" },
  { value: "Music Festival", label: "Music Festival" },
  { value: "Virtual Event", label: "Virtual Event" },
];

const TAG_OPTIONS = [
  { value: "Tech", label: "Tech" },
  { value: "Innovation", label: "Innovation" },
  { value: "Business", label: "Business" },
  { value: "Networking", label: "Networking" },
  { value: "Education", label: "Education" },
  { value: "Startup", label: "Startup" },
  { value: "AI", label: "Artificial Intelligence" },
  { value: "Cloud", label: "Cloud Computing" },
  { value: "Blockchain", label: "Blockchain" },
  { value: "HealthTech", label: "HealthTech" },
  { value: "FinTech", label: "FinTech" },
  { value: "Sustainability", label: "Sustainability" },
  { value: "Design", label: "Design" },
  { value: "Marketing", label: "Marketing" },
  { value: "Gaming", label: "Gaming" },
  { value: "E-commerce", label: "E-commerce" },
  { value: "Social Impact", label: "Social Impact" },
  { value: "Community", label: "Community" },
];

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [availableTags, setAvailableTags] = useState(TAG_OPTIONS);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [latitude, setLatitude] = useState(null);
  const [longitude, setLongitude] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    register("latitude", { required: "Please select a location on the map" });
    register("longitude", { required: "Please select a location on the map" });
  }, [register]);

  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await axios.get(`http://localhost:4000/api/v1/events/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });

        const event = res.data.data;

        const tagValues = event.tags.map(tag => ({ value: tag, label: tag }));

        setSelectedTags(tagValues);
        setAvailableTags(TAG_OPTIONS.filter(tag => !event.tags.includes(tag.value)));
        setSelectedAddress(event.address);
        setLatitude(event.latitude);
        setLongitude(event.longitude);

        reset({
          eventTitle: event.eventTitle,
          eventDescription: event.eventDescription,
          address: event.address,
          latitude: event.latitude,
          longitude: event.longitude,
          startDate: event.startDate?.split("T")[0],
          endDate: event.endDate?.split("T")[0],
          startTime: event.startTime,
          endTime: event.endTime,
          price: event.price,
          eventType: event.eventType,
          banner: event.banner,
          tags: tagValues,
        });
      } catch (err) {
        toast.error("Failed to load event data");
        console.error(err);
      }
    }
    fetchEvent();
  }, [id, reset]);

  const isPaidEvent = watch("price", 0) > 0;

  const handleLocationChange = (locationData) => {
    setSelectedAddress(locationData.address);
    setLatitude(locationData.latitude);
    setLongitude(locationData.longitude);
    setValue("address", locationData.address);
    setValue("latitude", locationData.latitude);
    setValue("longitude", locationData.longitude);
  };

  const handleTagSelect = (e) => {
    const selectedValue = e.target.value;
    if (selectedValue && !selectedTags.some(tag => tag.value === selectedValue)) {
      const tagToAdd = TAG_OPTIONS.find(tag => tag.value === selectedValue);
      if (tagToAdd) {
        const newSelectedTags = [...selectedTags, tagToAdd];
        setSelectedTags(newSelectedTags);
        setValue("tags", newSelectedTags);
        setAvailableTags(availableTags.filter(tag => tag.value !== selectedValue));
      }
    }
  };

  const handleTagRemove = (tagValue) => {
    const tagToRemove = selectedTags.find(tag => tag.value === tagValue);
    if (tagToRemove) {
      const newSelectedTags = selectedTags.filter(tag => tag.value !== tagValue);
      setSelectedTags(newSelectedTags);
      setValue("tags", newSelectedTags);
      setAvailableTags([...availableTags, tagToRemove]);
    }
  };

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("eventTitle", data.eventTitle);
      formData.append("eventDescription", data.eventDescription);
      formData.append("address", selectedAddress);
      formData.append("latitude", latitude);
      formData.append("longitude", longitude);
      formData.append("startDate", data.startDate);
      formData.append("endDate", data.endDate);
      formData.append("startTime", data.startTime);
      formData.append("endTime", data.endTime);
      formData.append("price", Number(data.price));
      formData.append("eventType", data.eventType);
      formData.append("banner", data.banner);
      selectedTags.forEach(tag => formData.append("tags", tag.value));

      await axios.put(`http://localhost:4000/api/v1/events/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Event updated successfully!");
      setTimeout(() => navigate("/org/orgProfile"), 1000);
    } catch (err) {
      toast.error("Failed to update event");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <OrganizationNavbar />
      <section className={styles.addEventSection}>
        <Link to="/events" className={styles.backBtn}>
          <IconAdd /> Back
        </Link>
        <div className={styles.formContainer}>
          <div className={styles.pageTitle}>
            <h1>Update the Event</h1>
            <p>Change the below data to update.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className={styles.eventDetails}>
              <h2>Event Details</h2>
              <div className={styles.ed_container}>
                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>
                      Event Title<span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <InputField
                      {...register("eventTitle", {
                        required: "Event title is required",
                        minLength: {
                          value: 3,
                          message: "Event title must be at least 3 characters long",
                        },
                      })}
                      placeholder="e.g. Tech Conference Nepal 2025"
                    />
                    <span className={styles.error}>{errors.eventTitle?.message}</span>
                  </div>

                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>
                      Event Type<span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <select
                      className={styles.selectInput}
                      {...register("eventType", { required: "Event type is required" })}
                    >
                      {EVENT_TYPE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <span className={styles.error}>{errors.eventType?.message}</span>
                  </div>
                </div>

                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>
                      Event Description<span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <textarea
                      className={styles.textArea}
                      {...register("eventDescription", {
                        required: "Event description is required",
                        minLength: {
                          value: 50,
                          message: "Description should be at least 50 characters",
                        },
                      })}
                      placeholder="Describe the event, its purpose, and what attendees can expect."
                      rows={4}
                    />
                    <span className={styles.error}>{errors.eventDescription?.message}</span>
                  </div>
                </div>

                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>
                      Address<span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <div style={{ display: "flex", gap: "8px", flexDirection: "column" }}>
                      <InputField
                        {...register("address", {
                          required: "Please select an address on the map",
                        })}
                        value={selectedAddress}
                        readOnly
                        placeholder="Click on the map to select address"
                        style={{ cursor: "pointer" }}
                      />
                      <EventLocationPicker
                        address={selectedAddress}
                        onLocationChange={handleLocationChange}
                      />
                    </div>
                    <span className={styles.error}>{errors.address?.message}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.dateTimeDetails}>
              <h2>Date & Time</h2>
              <div className={styles.dt_container}>
                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>
                      Start Date<span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <InputField
                    type="date"
                    {...register("startDate", {
                      required: "Start date is required",
                      validate: {
                        futureDate: (value) => {
                          const today = new Date()
                          today.setHours(0, 0, 0, 0)
                          const selectedDate = new Date(value)
                          return selectedDate >= today || "Date must be in the future"
                        },
                      },
                    })}
                  />
                    {/* <InputField
                      {...register("address", {
                        required: "Please select an address on the map",
                      })}
                      placeholder="Click on the map to set the event location"
                      value={selectedAddress}
                      readOnly
                      style={{ cursor: "pointer" }}
                    /> */}
                    <span className={styles.error}>{errors.startDate?.message}</span>
                  </div>

                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>
                      End Date<span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <InputField
                      type="date"
                      {...register("endDate", {
                        required: "End date is required",
                        validate: {
                          afterStart: (value) => {
                            const startDate = watch("startDate")
                            return (
                              !startDate ||
                              new Date(value) >= new Date(startDate) ||
                              "End date must be after start date"
                            )
                          },
                        },
                      })}
                    />
                    <span className={styles.error}>{errors.endDate?.message}</span>
                  </div>
                </div>

                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>
                      Start Time<span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <InputField
                      type="time"
                      {...register("startTime", {
                        required: "Start time is required",
                      })}
                    />
                    <span className={styles.error}>{errors.startTime?.message}</span>
                  </div>

                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>
                      End Time<span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <InputField
                      type="time"
                      {...register("endTime", {
                        required: "End time is required",
                        validate: {
                          afterStart: (value) => {
                            const startTime = watch("startTime")
                            if (watch("startDate") === watch("endDate")) {
                              return (
                                value > startTime ||
                                "End time must be after start time for same-day events"
                              )
                            }
                            return true
                          },
                        },
                      })}
                    />
                    <span className={styles.error}>{errors.endTime?.message}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.pricingDetails}>
              <h2>Pricing</h2>
              <div className={styles.pd_container}>
                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>Price (NPR)</label>
                    <InputField
                      type="number"
                      {...register("price", {
                        min: {
                          value: 0,
                          message: "Price cannot be negative",
                        },
                      })}
                      placeholder="0 for free events"
                    />
                    <span className={styles.error}>{errors.price?.message}</span>
                    {isPaidEvent && (
                      <div className={styles.paidEventNote}>
                        This will be displayed as a paid event
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.tagsDetails}>
              <h2>Tags & Categories</h2>
              <div className={styles.td_container}>
                <div className={styles.specialities}>
                  <div className={styles.selectfield}>
                    <label htmlFor="tags">
                      Tags
                      <span className={styles.requiredAsterisk}>*</span>
                    </label>
                    <select
                      className={styles.selectInput}
                      onChange={handleTagSelect}
                      value=""
                    >
                      <option value="">Select tags...</option>
                      {availableTags.map((tag) => (
                        <option key={tag.value} value={tag.value}>
                          {tag.label}
                        </option>
                      ))}
                    </select>
                    {errors.tags && (
                      <span className={styles.error}>{errors.tags.message}</span>
                    )}
                  </div>

                  <div className={styles.selectedTags}>
                    <h3>Selected Tags</h3>
                    <div className={styles.tagsContainer}>
                      {selectedTags.length > 0 ? (
                        selectedTags.map((tag) => (
                          <span key={tag.value} className={styles.tag}>
                            {tag.label}
                            <button
                              type="button"
                              className={styles.removeBtn}
                              onClick={() => handleTagRemove(tag.value)}
                            >
                              <IconCross />
                            </button>
                          </span>
                        ))
                      ) : (
                        <span>No tags selected</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.bannerDetails}>
              <h2>Event Banner</h2>
              <div className={styles.bd_container}>
                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>Banner Image URL</label>
                    <ImageUpload
                      value={watch("banner")}
                      onChange={(file) => setValue("banner", file)}
                    />
                    <span className={styles.error}>{errors.banner?.message}</span>
                  </div>
                </div>
              </div>
            </div>

                <div className={styles.buttons}>
              <Button type="button" layout="sm" fill="outline" color="neutralLight">
                Cancel
              </Button>
              <Button type="submit" layout="sm" disabled={isSubmitting}>
                {isSubmitting ? "Updating..." : "Update Event"}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
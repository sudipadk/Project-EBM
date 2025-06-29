import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

import Button from "../../../components/Button";
import InputField from "../../../components/InputField";
import OrganizationNavbar from "../../../components/OrganizationNavBar";
import { IconAdd } from "../../../components/icons/IconAdd";
import { IconCross } from "../../../components/icons/IconCross";
import styles from "./PostEvent.module.css";

const EVENT_TYPE_OPTIONS = [
  { value: "Conference", label: "Conference" },
  { value: "Workshop", label: "Workshop" },
  { value: "Seminar", label: "Seminar" },
  { value: "Meetup", label: "Meetup" },
  { value: "Exhibition", label: "Exhibition" },
  { value: "Hackathon", label: "Hackathon" },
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
];

export default function EventEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedTags, setSelectedTags] = useState([]);
  const [availableTags, setAvailableTags] = useState(TAG_OPTIONS);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const isPaidEvent = watch("price", 0) > 0;

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const response = await axios.get(`http://localhost:4000/api/v1/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const event = response.data.data;

        reset({
          eventTitle: event.eventTitle,
          eventDescription: event.eventDescription,
          address: event.address,
          startDate: event.startDate?.substring(0, 10),
          endDate: event.endDate?.substring(0, 10),
          startTime: event.startTime,
          endTime: event.endTime,
          price: event.price,
          eventType: event.eventType,
        });

        const formattedTags = event.tags.map((tag) => {
          const match = TAG_OPTIONS.find((t) => t.value === tag);
          return match || { value: tag, label: tag };
        });

        setSelectedTags(formattedTags);
        setAvailableTags(TAG_OPTIONS.filter((t) => !formattedTags.some((sel) => sel.value === t.value)));
        setValue("tags", formattedTags.map((tag) => tag.value));

        setLoading(false);
      } catch (error) {
        toast.error("Failed to fetch event data");
        navigate("/events");
      }
    };

    fetchEvent();
  }, [id, navigate, reset, setValue]);

  const handleTagSelect = (e) => {
    const selectedValue = e.target.value;
    if (selectedValue && !selectedTags.some(tag => tag.value === selectedValue)) {
      const tagToAdd = TAG_OPTIONS.find(tag => tag.value === selectedValue);
      if (tagToAdd) {
        const updatedTags = [...selectedTags, tagToAdd];
        setSelectedTags(updatedTags);
        setAvailableTags(availableTags.filter(tag => tag.value !== selectedValue));
        setValue("tags", updatedTags.map(t => t.value));
      }
    }
  };

  const handleTagRemove = (tagValue) => {
    const tagToRemove = selectedTags.find(tag => tag.value === tagValue);
    const updatedTags = selectedTags.filter(tag => tag.value !== tagValue);
    setSelectedTags(updatedTags);
    setAvailableTags([...availableTags, tagToRemove]);
    setValue("tags", updatedTags.map(t => t.value));
  };

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      const token = localStorage.getItem("accessToken");

      const formData = new FormData();
      for (let key in data) {
        if (key === "tags") {
          selectedTags.forEach((tag) => formData.append("tags", tag.value));
        } else {
          formData.append(key, data[key]);
        }
      }

      const response = await axios.put(`http://localhost:4000/api/v1/events/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      toast.success("Event updated successfully");
      navigate("/events");
    } catch (error) {
      toast.error("Failed to update event");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <div className={styles.loading}>Loading...</div>;

  return (
    <>
      <OrganizationNavbar />
      <section className={styles.addEventSection}>
        <Link to="/events" className={styles.backBtn}>
          <IconAdd /> Back
        </Link>
        <div className={styles.formContainer}>
          <div className={styles.pageTitle}>
            <h1>Edit Event</h1>
            <p>Modify the details below to update your event</p>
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
                        minLength: { value: 3, message: "Minimum 3 characters" },
                      })}
                      placeholder="e.g. Tech Conference 2025"
                    />
                    <span className={styles.error}>{errors.eventTitle?.message}</span>
                  </div>

                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>Event Type</label>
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
                    <label className={styles.fieldLabel}>Event Description</label>
                    <textarea
                      className={styles.textArea}
                      {...register("eventDescription", {
                        required: "Description is required",
                        minLength: { value: 50, message: "Minimum 50 characters" },
                      })}
                      rows={4}
                    />
                    <span className={styles.error}>{errors.eventDescription?.message}</span>
                  </div>
                </div>

                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>Address</label>
                    <InputField
                      {...register("address", {
                        required: "Address is required",
                        minLength: { value: 5, message: "Minimum 5 characters" },
                      })}
                    />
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
                    <label className={styles.fieldLabel}>Start Date</label>
                    <InputField type="date" {...register("startDate", { required: "Required" })} />
                    <span className={styles.error}>{errors.startDate?.message}</span>
                  </div>

                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>End Date</label>
                    <InputField type="date" {...register("endDate", { required: "Required" })} />
                    <span className={styles.error}>{errors.endDate?.message}</span>
                  </div>
                </div>

                <div className={styles.inputRow}>
                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>Start Time</label>
                    <InputField type="time" {...register("startTime", { required: "Required" })} />
                    <span className={styles.error}>{errors.startTime?.message}</span>
                  </div>

                  <div className={styles.inputField}>
                    <label className={styles.fieldLabel}>End Time</label>
                    <InputField type="time" {...register("endTime", { required: "Required" })} />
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
                        min: { value: 0, message: "Price cannot be negative" },
                      })}
                    />
                    <span className={styles.error}>{errors.price?.message}</span>
                    {isPaidEvent && <div className={styles.paidEventNote}>This will be a paid event</div>}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.tagsDetails}>
              <h2>Tags</h2>
              <div className={styles.selectfield}>
                <select className={styles.selectInput} onChange={handleTagSelect} value="">
                  <option value="">Select tag...</option>
                  {availableTags.map((tag) => (
                    <option key={tag.value} value={tag.value}>
                      {tag.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className={styles.tagsContainer}>
                {selectedTags.map((tag) => (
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
                ))}
              </div>
            </div>

            <div className={styles.buttons}>
              <Button type="button" layout="sm" fill="outline" color="neutralLight" onClick={() => navigate(-1)}>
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

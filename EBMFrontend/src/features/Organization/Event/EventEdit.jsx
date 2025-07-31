import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import axios from "axios";
import styles from "./EventEdit.module.css";

import Button from "../../../components/Button";
import InputField from "../../../components/InputField";
import { IconCross } from "../../../components/icons/IconCross";
import OrganizationNavbar from "../../../components/OrganizationNavBar";
import ImageUpload from "../../../components/ImageUpload";
// import styles from "./PostEvent.module.css";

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

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  // Load existing event data
  useEffect(() => {
    async function fetchEvent() {
      try {
        const res = await axios.get(`http://localhost:4000/api/v1/events/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        });

        const event = res.data.data;

        const tagValues = event.tags.map(tag => ({
          value: tag,
          label: tag,
        }));

        setSelectedTags(tagValues);
        setAvailableTags(TAG_OPTIONS.filter(tag => !event.tags.includes(tag.value)));

        reset({
          eventTitle: event.eventTitle,
          eventDescription: event.eventDescription,
          address: event.address,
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
        toast.error("Failed to load event data",err);
      }
    }

    fetchEvent();
  }, [id, reset]);

  const isPaidEvent = watch("price", 0) > 0;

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
      formData.append("address", data.address);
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
      console.error(err);
      toast.error("Failed to update event");
    } finally {
      setIsSubmitting(false);
    }
  };

return (
  <>
    <OrganizationNavbar />
    <div className={styles.editEventContainer}>
      <h1>Edit Event</h1>
      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.grid}>
          <div className={styles.fullWidth}>
            <label htmlFor="eventTitle">Event Title</label>
            <InputField
              id="eventTitle"
              placeholder="Enter event title"
              {...register("eventTitle", { required: true })}
            />
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="eventType">Event Type</label>
            <select
              id="eventType"
              className={styles.select}
              {...register("eventType", { required: true })}
            >
              <option value="">Select type</option>
              {EVENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="address">Address</label>
            <InputField
              id="address"
              placeholder="Event location"
              {...register("address", { required: true })}
            />
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="startDate">Start Date</label>
            <InputField
              id="startDate"
              type="date"
              {...register("startDate", { required: true })}
            />
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="endDate">End Date</label>
            <InputField
              id="endDate"
              type="date"
              {...register("endDate", { required: true })}
            />
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="startTime">Start Time</label>
            <InputField
              id="startTime"
              type="time"
              {...register("startTime", { required: true })}
            />
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="endTime">End Time</label>
            <InputField
              id="endTime"
              type="time"
              {...register("endTime", { required: true })}
            />
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="price">Price</label>
            <InputField
              id="price"
              type="number"
              placeholder="Enter price or 0 for free"
              {...register("price", { required: true, valueAsNumber: true })}
            />
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="tagSelector">Tags</label>
            <select
              id="tagSelector"
              onChange={handleTagSelect}
              className={styles.select}
            >
              <option value="">Select a tag</option>
              {availableTags.map((tag) => (
                <option key={tag.value} value={tag.value}>
                  {tag.label}
                </option>
              ))}
            </select>
            <div className={styles.selectedTags}>
              {selectedTags.map((tag) => (
                <span key={tag.value} className={styles.tag}>
                  {tag.label}
                  <button type="button" onClick={() => handleTagRemove(tag.value)}>
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className={styles.fullWidth}>
            <label htmlFor="eventDescription">Description</label>
            <textarea
              id="eventDescription"
              placeholder="Write event details here..."
              className={styles.textarea}
              {...register("eventDescription", { required: true })}
            />
          </div>

          <div className={styles.fullWidth}>
            <label>Banner</label>
            <ImageUpload
              onImageSelect={(file) => setValue("banner", file)}
              existingImage={watch("banner")}
            />
          </div>
        </div>

        <div className={styles.buttonWrapper}>
          <Button type="submit" label={isSubmitting ? "Updating..." : "Update Event"} />
        </div>
      </form>
    </div>
  </>
);




}

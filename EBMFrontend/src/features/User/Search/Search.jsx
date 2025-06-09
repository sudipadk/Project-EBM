import React, { useEffect, useState } from "react";
import styles from "./Search.module.css";
import UserNavbar from "../../../components/UserNavbar";
import Button from "../../../components/Button";
import EventCard from "../../../components/EventCard";
import { IconSearch } from "../../../components/icons/IconSearch";
import { IconAdd } from "../../../components/icons/IconAdd";
import InputField from "../../../components/InputField";
import { IconLocation } from "../../../components/icons/IconLocation";
import fetchEvents from "../../../services/apiEvents.js";

const EventSearch = () => {
  const [filters, setFilters] = useState({
    eventType: [],
    eventLocation: [],
    minPrice: "",
    maxPrice: "",
    searchQuery: "",
    locationQuery: "",
  });

  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleCheckboxChange = (field, value) => {
    setFilters((prev) => {
      const current = new Set(prev[field]);
      if (current.has(value)) {
        current.delete(value);
      } else {
        current.add(value);
      }
      return { ...prev, [field]: Array.from(current) };
    });
  };

  const handlePriceChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearchChange = (e) => {
    setFilters((prev) => ({ ...prev, searchQuery: e.target.value }));
  };

  const handleLocationChange = (e) => {
    setFilters((prev) => ({ ...prev, locationQuery: e.target.value }));
  };

  const clearAllFilters = () => {
    setFilters({
      eventType: [],
      eventLocation: [],
      minPrice: "",
      maxPrice: "",
      searchQuery: "",
      locationQuery: "",
    });
  };

  // Fetch all events once when component mounts (empty filters)
  useEffect(() => {
    const fetchAllEvents = async () => {
      setLoading(true);
      try {
        const result = await fetchEvents({});
        setFilteredEvents(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        console.error("Error loading events:", err.message);
        setFilteredEvents([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAllEvents();
  }, []);

  // Fetch events only when user clicks Apply/Search button
  const fetchFilteredEvents = async () => {
    setLoading(true);
    try {
      const result = await fetchEvents(filters);
      setFilteredEvents(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      console.error("Error loading events:", err.message);
      setFilteredEvents([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <UserNavbar />
      <p className={styles.backBtn}>
        <IconAdd /> Back
      </p>
      <div className={styles.searchPageWrapper}>
        <div className={styles.containerTitle}>
          <h1>Explore Events</h1>
          <p>Find exciting experiences near you</p>
        </div>

        <div className={styles.searchPageBox}>
          <div className={styles.filterContainer}>
            <h3>Filter Events</h3>

            <div className={styles.filterGroup}>
              <p>Event Type</p>
              <div className={styles.filterOptions}>
                {["Conference", "Workshop", "Meetup", "Seminar", "Webinar"].map((type) => (
                  <label key={type}>
                    <input
                      type="checkbox"
                      onChange={() => handleCheckboxChange("eventType", type)}
                      checked={filters.eventType.includes(type)}
                    />{" "}
                    {type}
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.filterGroup}>
              <p>Location</p>
              <div className={styles.filterOptions}>
                {["Online", "New York, NY", "San Francisco, CA"].map((loc) => (
                  <label key={loc}>
                    <input
                      type="checkbox"
                      onChange={() => handleCheckboxChange("eventLocation", loc)}
                      checked={filters.eventLocation.includes(loc)}
                    />{" "}
                    {loc}
                  </label>
                ))}
              </div>
            </div>

            <div className={styles.paySection}>
              <p>Price Range</p>
              <div className={styles.payInputs}>
                <InputField
                  layout="xs"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => handlePriceChange("minPrice", e.target.value)}
                />
                <InputField
                  layout="xs"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => handlePriceChange("maxPrice", e.target.value)}
                />
              </div>
            </div>

            <div className={styles.filterButtons}>
              <Button layout="sm" fill="outline" color="neutralLight" onClick={clearAllFilters}>
                Clear All
              </Button>
              <Button layout="sm" fill="fill" color="neutral" onClick={fetchFilteredEvents}>
                Apply
              </Button>
            </div>
          </div>

          <div className={styles.searchResultContainer}>
            <div className={styles.searchBar}>
              <div className={styles.searchInput}>
                <IconSearch className={styles.icon} />
                <InputField
                  layout="fw"
                  placeholder="Search for events, organizers, or places"
                  value={filters.searchQuery}
                  onChange={handleSearchChange}
                />
              </div>

              <div className={styles.locationInput}>
                <IconLocation className={styles.icon} />
                <InputField
                  layout="fw"
                  placeholder="Search for Location"
                  value={filters.locationQuery}
                  onChange={handleLocationChange}
                />
              </div>

              <Button layout="sm" fill="fill" color="neutral" onClick={fetchFilteredEvents}>
                Search
              </Button>
            </div>

            <div className={styles.eventCardContainer}>
              <div className={styles.eventCardWrapper}>
                {loading ? (
                  <p>Loading events...</p>
                ) : filteredEvents.length > 0 ? (
                  filteredEvents.map((event, idx) => (
                    <EventCard
                      key={idx}
                      eventName={event.eventTitle}
                      organizer={event.organizer}
                      location={event.address}
                      date={event.startDate}
                      time={event.startTime}
                      price={event.price}
                      tags={event.tags}
                      views={event.views}
                    />
                  ))
                ) : (
                  <p>No events found.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventSearch;
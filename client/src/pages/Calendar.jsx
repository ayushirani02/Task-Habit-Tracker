import { useEffect, useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

import {
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
  FaPlus,
  FaTrash,
} from "react-icons/fa";

import "../styles/calendar.css";


/* =========================================
   DATE HELPER
========================================= */

const createDateKey = (year, month, day) => {
  return `${year}-${String(month + 1).padStart(
    2,
    "0"
  )}-${String(day).padStart(2, "0")}`;
};


/* =========================================
   CALENDAR
========================================= */

function Calendar() {

  /* =========================================
     TODAY
  ========================================= */

  const today = new Date();

  const todayKey = createDateKey(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );


  /* =========================================
     CURRENT MONTH
  ========================================= */

  const [currentDate, setCurrentDate] =
    useState(
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      )
    );


  /* =========================================
     SELECTED DATE
  ========================================= */

  const [selectedDate, setSelectedDate] =
    useState(todayKey);


  /* =========================================
     EVENTS
  ========================================= */

  const [events, setEvents] = useState(() => {

    const savedEvents =
      localStorage.getItem(
        "taskflow-events"
      );

    if (!savedEvents) {
      return [];
    }

    try {

      const parsedEvents =
        JSON.parse(savedEvents);

      if (!Array.isArray(parsedEvents)) {
        return [];
      }

      /*
       * Convert old events that used
       * only a day number into today's date.
       */

      return parsedEvents.map((event) => {

        if (
          typeof event.date ===
          "number"
        ) {
          return {
            ...event,
            date: todayKey,
          };
        }

        return event;

      });

    } catch (error) {

      console.error(
        "Failed to load events:",
        error
      );

      return [];
    }

  });


  /* =========================================
     SAVE EVENTS
  ========================================= */

  useEffect(() => {

    localStorage.setItem(
      "taskflow-events",
      JSON.stringify(events)
    );

    window.dispatchEvent(
      new Event(
        "taskflow-events-updated"
      )
    );

    window.dispatchEvent(
      new Event(
        "taskflow-data-updated"
      )
    );

  }, [events]);


  /* =========================================
     FORM
  ========================================= */

  const [showForm, setShowForm] =
    useState(false);

  const [formData, setFormData] =
    useState({
      title: "",
      time: "",
    });


  /* =========================================
     MONTH NAMES
  ========================================= */

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];


  /* =========================================
     CURRENT MONTH DATA
  ========================================= */

  const year =
    currentDate.getFullYear();

  const month =
    currentDate.getMonth();


  /* =========================================
     CALENDAR CALCULATIONS
  ========================================= */

  const firstDay =
    new Date(
      year,
      month,
      1
    ).getDay();

  const daysInMonth =
    new Date(
      year,
      month + 1,
      0
    ).getDate();


  /* =========================================
     PREVIOUS MONTH
  ========================================= */

  const previousMonth = () => {

    const newDate =
      new Date(
        year,
        month - 1,
        1
      );

    setCurrentDate(newDate);

    setSelectedDate(
      createDateKey(
        newDate.getFullYear(),
        newDate.getMonth(),
        1
      )
    );

    setShowForm(false);
  };


  /* =========================================
     NEXT MONTH
  ========================================= */

  const nextMonth = () => {

    const newDate =
      new Date(
        year,
        month + 1,
        1
      );

    setCurrentDate(newDate);

    setSelectedDate(
      createDateKey(
        newDate.getFullYear(),
        newDate.getMonth(),
        1
      )
    );

    setShowForm(false);
  };


  /* =========================================
     GO TO TODAY
  ========================================= */

  const goToToday = () => {

    const newDate =
      new Date(
        today.getFullYear(),
        today.getMonth(),
        1
      );

    setCurrentDate(newDate);

    setSelectedDate(todayKey);

    setShowForm(false);
  };


  /* =========================================
     FORM CHANGE
  ========================================= */

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };


  /* =========================================
     ADD EVENT
  ========================================= */

  const addEvent = (e) => {

    e.preventDefault();

    const title =
      formData.title.trim();

    if (!title) {
      return;
    }

    const newEvent = {

      id: Date.now(),

      date: selectedDate,

      title,

      time:
        formData.time ||
        "All Day",

      type: "Event",

    };

    setEvents(
      (currentEvents) => [
        ...currentEvents,
        newEvent,
      ]
    );

    setFormData({
      title: "",
      time: "",
    });

    setShowForm(false);
  };


  /* =========================================
     DELETE EVENT
  ========================================= */

  const deleteEvent = (id) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this event?"
      );

    if (!confirmed) {
      return;
    }

    setEvents(
      (currentEvents) =>
        currentEvents.filter(
          (event) =>
            event.id !== id
        )
    );

  };


  /* =========================================
     SELECTED EVENTS
  ========================================= */

  const selectedEvents =
    events.filter(
      (event) =>
        event.date ===
        selectedDate
    );


  /* =========================================
     SELECTED DATE
  ========================================= */

  const selectedDateObject =
    new Date(
      `${selectedDate}T00:00:00`
    );

  const selectedDay =
    selectedDateObject.getDate();

  const selectedMonth =
    selectedDateObject.getMonth();

  const selectedYear =
    selectedDateObject.getFullYear();


  /* =========================================
     RETURN
  ========================================= */

  return (

    <div className="dashboard-layout">

      {/* =====================================
          SIDEBAR
      ===================================== */}

      <Sidebar />


      {/* =====================================
          MAIN CONTENT
      ===================================== */}

      <main className="dashboard-content">

        <Topbar />


        <div className="calendar-page">


          {/* =================================
              PAGE HEADER
          ================================= */}

          <div className="calendar-header">

            <div>

              <p className="welcome-label">
                SCHEDULE
              </p>

              <h1>
                Calendar
              </h1>

              <p>
                Plan your tasks and manage your
                schedule.
              </p>

            </div>


            <button
              type="button"
              className="primary-btn"
              onClick={() =>
                setShowForm(!showForm)
              }
            >

              <FaPlus />

              Add Event

            </button>

          </div>


          {/* =================================
              ADD EVENT FORM
          ================================= */}

          {showForm && (

            <div className="calendar-form-card">

              <h2>
                Add Event
              </h2>

              <p>
                Create an event for{" "}
                <strong>
                  {monthNames[selectedMonth]}{" "}
                  {selectedDay}
                </strong>
                .
              </p>


              <form onSubmit={addEvent}>

                <div className="calendar-form-grid">


                  {/* TITLE */}

                  <div className="calendar-field">

                    <label>
                      Event Title
                    </label>

                    <input
                      type="text"
                      name="title"
                      placeholder="Enter event title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  {/* TIME */}

                  <div className="calendar-field">

                    <label>
                      Time
                    </label>

                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                    />

                  </div>

                </div>


                {/* FORM ACTIONS */}

                <div className="calendar-form-actions">

                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() =>
                      setShowForm(false)
                    }
                  >
                    Cancel
                  </button>


                  <button
                    type="submit"
                    className="primary-btn"
                  >

                    <FaPlus />

                    Add Event

                  </button>

                </div>

              </form>

            </div>

          )}


          {/* =================================
              CALENDAR LAYOUT
          ================================= */}

          <div className="calendar-layout">


            {/* =================================
                CALENDAR CARD
            ================================= */}

            <div className="calendar-card">


              {/* MONTH NAVIGATION */}

              <div className="calendar-top">

                <button
                  type="button"
                  className="calendar-nav-btn"
                  onClick={previousMonth}
                  aria-label="Previous month"
                >
                  <FaChevronLeft />
                </button>


                <h2>
                  {monthNames[month]}{" "}
                  {year}
                </h2>


                <button
                  type="button"
                  className="calendar-nav-btn"
                  onClick={nextMonth}
                  aria-label="Next month"
                >
                  <FaChevronRight />
                </button>

              </div>


              {/* TODAY */}

              <button
                type="button"
                className="today-btn"
                onClick={goToToday}
              >
                Today
              </button>


              {/* WEEK DAYS */}

              <div className="calendar-weekdays">

                {[
                  "Sun",
                  "Mon",
                  "Tue",
                  "Wed",
                  "Thu",
                  "Fri",
                  "Sat",
                ].map((day) => (

                  <div key={day}>
                    {day}
                  </div>

                ))}

              </div>


              {/* DAYS */}

              <div className="calendar-days">


                {/* EMPTY DAYS */}

                {Array.from({
                  length: firstDay,
                }).map(
                  (_, index) => (

                    <div
                      className="calendar-day empty"
                      key={`empty-${index}`}
                    />

                  )
                )}


                {/* MONTH DAYS */}

                {Array.from({
                  length: daysInMonth,
                }).map(
                  (_, index) => {

                    const day =
                      index + 1;


                    const dateKey =
                      createDateKey(
                        year,
                        month,
                        day
                      );


                    const hasEvent =
                      events.some(
                        (event) =>
                          event.date ===
                          dateKey
                      );


                    const isToday =
                      dateKey ===
                      todayKey;


                    const isSelected =
                      dateKey ===
                      selectedDate;


                    return (

                      <button
                        key={day}
                        type="button"
                        className={`calendar-day ${
                          isSelected
                            ? "selected"
                            : ""
                        } ${
                          isToday
                            ? "today"
                            : ""
                        }`}
                        onClick={() => {
                          setSelectedDate(
                            dateKey
                          );

                          setShowForm(false);
                        }}
                      >

                        <span>
                          {day}
                        </span>


                        {hasEvent && (
                          <span className="event-dot" />
                        )}

                      </button>

                    );

                  }
                )}

              </div>

            </div>


            {/* =================================
                SELECTED DAY EVENTS
            ================================= */}

            <div className="events-card">


              <div className="events-header">

                <div>

                  <h2>
                    {monthNames[selectedMonth]}{" "}
                    {selectedDay}
                  </h2>

                  <p>
                    {selectedYear}
                  </p>

                  <p>
                    Scheduled events
                  </p>

                </div>


                <FaCalendarAlt />

              </div>


              {/* =================================
                  NO EVENTS
              ================================= */}

              {selectedEvents.length === 0 ? (

                <div className="no-events">

                  <div className="no-events-icon">
                    <FaCalendarAlt />
                  </div>

                  <h3>
                    No events
                  </h3>

                  <p>
                    Nothing scheduled for this day.
                  </p>

                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() =>
                      setShowForm(true)
                    }
                  >

                    <FaPlus />

                    Add Event

                  </button>

                </div>

              ) : (

                /* =================================
                   EVENT LIST
                ================================= */

                <div className="event-list">

                  {selectedEvents.map(
                    (event) => (

                      <div
                        className="event-item"
                        key={event.id}
                      >

                        <div className="event-icon">
                          <FaCalendarAlt />
                        </div>


                        <div className="event-info">

                          <h3>
                            {event.title}
                          </h3>

                          <p>
                            {event.time}
                          </p>

                          <span>
                            {event.type ||
                              "Event"}
                          </span>

                        </div>


                        <button
                          type="button"
                          className="event-delete-btn"
                          onClick={() =>
                            deleteEvent(
                              event.id
                            )
                          }
                          title="Delete event"
                          aria-label="Delete event"
                        >
                          <FaTrash />
                        </button>

                      </div>

                    )
                  )}

                </div>

              )}

            </div>

          </div>

        </div>

      </main>

    </div>

  );
}


export default Calendar;
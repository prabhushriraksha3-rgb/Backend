
import { useState } from "react";
import "./Dashboard.css";

type Appointment = {
  name: string;
  service: string;
  date: string;
  time: string;
  status: string;
};

function Dashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      name: "Priya Sharma",
      service: "General Consultation",
      date: "2026-12-08",
      time: "10:00 AM",
      status: "Confirmed",
    },
    {
      name: "Rahul Kumar",
      service: "Dental Checkup",
      date: "2026-12-09",
      time: "11:30 AM",
      status: "Pending",
    },
    {
      name: "Ananya Rao",
      service: "Health Consultation",
      date: "2026-12-10",
      time: "02:00 PM",
      status: "Confirmed",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setAppointments([
      ...appointments,
      {
        name: "New Patient",
        service,
        date,
        time,
        status: "Pending",
      },
    ]);

    setService("");
    setDate("");
    setTime("");
    setShowForm(false);
  };

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>✦ Appointly</h2>

        <p className="menu-title">MENU</p>

        <div className="menu active">▦ Dashboard</div>
        <div className="menu">▣ Appointments</div>
        <div className="menu">◷ Schedule</div>
        <div className="menu">♙ Patients</div>
        <div className="menu">⚙ Settings</div>

        <div className="sidebar-bottom">
          <h3>Appointment Manager</h3>
          <p>Manage your schedule with ease.</p>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your appointment overview.</p>
          </div>

          <div className="profile">
            <span>👤</span>
            <div>
              <strong>Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>

        <section className="welcome-card">
          <div>
            <h2>Good day! 👋</h2>
            <p>
              Stay organized and manage your appointments
              effortlessly.
            </p>
            <button onClick={() => setShowForm(!showForm)}>
              + Book Appointment
            </button>
          </div>
          <div className="welcome-icon">📅</div>
        </section>

        <section className="stats">

          <div className="stat-card">
            <span>📋</span>
            <p>Total Appointments</p>
            <h2>{appointments.length}</h2>
          </div>

          <div className="stat-card">
            <span>⏳</span>
            <p>Pending Appointments</p>
            <h2>
              {appointments.filter(a => a.status === "Pending").length}
            </h2>
          </div>

          <div className="stat-card">
            <span>✓</span>
            <p>Confirmed Appointments</p>
            <h2>
              {appointments.filter(a => a.status === "Confirmed").length}
            </h2>
          </div>

          <div className="stat-card">
            <span>👥</span>
            <p>Total Patients</p>
            <h2>{appointments.length}</h2>
          </div>

        </section>

        {showForm && (
          <form className="booking-form" onSubmit={handleBooking}>
            <h2>Book New Appointment</h2>

            <label>Service</label>
            <input
              value={service}
              onChange={e => setService(e.target.value)}
              placeholder="Enter service name"
              required
            />

            <label>Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />

            <label>Time</label>
            <input
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              required
            />

            <button type="submit">Confirm Booking</button>
            <button type="button" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </form>
        )}

        <section className="appointments-section">
          <div className="section-heading">
            <div>
              <h2>Recent Appointments</h2>
              <p>Manage your latest bookings here.</p>
            </div>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((appointment, index) => (
                  <tr key={index}>
                    <td>{appointment.name}</td>
                    <td>{appointment.service}</td>
                    <td>{appointment.date}</td>
                    <td>{appointment.time}</td>
                    <td>
                      <span className={`status ${appointment.status.toLowerCase()}`}>
                        {appointment.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;

import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Checkups from "./pages/Checkups";
import Appointment from "./pages/Appointment";
import Doctors from "./pages/Doctors";
import BloodDonate from "./pages/BloodDonate";
import BloodRequest from "./pages/BloodRequest";
import Symptoms from "./pages/Symptoms";
import Emergency from "./pages/Emergency";
import About from "./pages/About";

function App() {

  // The logged-in patient now lives in real state instead of a
  // hardcoded object. It starts as null (nobody logged in).
  const [patient, setPatient] = useState(null);

  // On first load, check localStorage for an existing session
  // (e.g. the user refreshed the page after logging in) and
  // restore it instead of forcing them to log in again.
  useEffect(() => {
    const saved = localStorage.getItem("lifecare_patient");
    if (saved) {
      setPatient(JSON.parse(saved));
    }
  }, []);

  function handleLogin(loggedInPatient) {
    setPatient(loggedInPatient);
  }

  function handleLogout() {
    setPatient(null);
    localStorage.removeItem("lifecare_patient");
  }

  return (
    <>
      <Navbar patient={patient} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/login"
          element={
            patient ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        <Route
          path="/dashboard"
          element={
            patient ? (
              <Dashboard patient={patient} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route path="/checkups" element={<Checkups />} />

        <Route path="/appointment" element={<Appointment />} />

        <Route path="/doctors" element={<Doctors />} />

        <Route path="/donate" element={<BloodDonate />} />

        <Route path="/request" element={<BloodRequest />} />

        <Route path="/symptoms" element={<Symptoms />} />

        <Route path="/emergency" element={<Emergency />} />

        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;

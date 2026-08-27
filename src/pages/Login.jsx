import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { findPatient, idExists, registerPatient } from "../utils/patientStore";

function Login({ onLogin }) {

  // "login" or "signup" — toggles which form is shown
  const [mode, setMode] = useState("login");

  // shared fields
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // signup-only fields
  const [confirmPassword, setConfirmPassword] = useState("");
  const [blood, setBlood] = useState("");

  const navigate = useNavigate();


  function completeLogin(patient) {
    localStorage.setItem("lifecare_patient", JSON.stringify(patient));
    onLogin(patient);
    navigate("/dashboard", { replace: true });
  }


  function login() {

    if (name === "" || id === "" || password === "") {
      setError("Please enter your name, patient ID and password.");
      return;
    }

    const match = findPatient(id, name, password);

    if (!match) {
      setError("Invalid name, patient ID or password. New patient? Use Sign Up below.");
      return;
    }

    completeLogin(match);
  }


  function signup() {

    if (name === "" || id === "" || password === "" || blood === "") {
      setError("Please fill in all fields, including blood group.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (idExists(id)) {
      setError("This Patient ID is already registered. Please login instead.");
      return;
    }

    const newPatient = registerPatient({ id, name, password, blood });
    completeLogin(newPatient);
  }


  function handleSubmit() {
    setError("");
    if (mode === "login") {
      login();
    } else {
      signup();
    }
  }


  function switchMode(newMode) {
    setMode(newMode);
    setError("");
    setPassword("");
    setConfirmPassword("");
  }


  return (

    <div className="login-page">

      <div className="login-box">

        <div className="login-icon">
          🏥
        </div>

        <h2>
          {mode === "login" ? "Patient Login" : "New Patient Signup"}
        </h2>

        <p>
          {mode === "login"
            ? "Login to access your LifeCare dashboard."
            : "Create your account to access LifeCare."}
        </p>


        <div className="login-tabs">
          <button
            type="button"
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => switchMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={mode === "signup" ? "tab active" : "tab"}
            onClick={() => switchMode("signup")}
          >
            Sign Up
          </button>
        </div>


        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />


        <input
          type="text"
          placeholder="Patient ID"
          value={id}
          onChange={(e) =>
            setId(e.target.value)
          }
        />


        {mode === "signup" && (
          <select
            value={blood}
            onChange={(e) => setBlood(e.target.value)}
          >
            <option value="">Select Blood Group</option>
            <option>O+</option>
            <option>O-</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>AB+</option>
            <option>AB-</option>
          </select>
        )}


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />


        {mode === "signup" && (
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}


        <button onClick={handleSubmit}>
          {mode === "login" ? "Login to Dashboard" : "Create Account"}
        </button>


        {error !== "" && (
          <p className="login-error">
            ⚠️ {error}
          </p>
        )}


        <p className="login-note">
          {mode === "login"
            ? "Demo credentials — ID: P101, Name: Lavishka, Password: lifecare123"
            : "Pick any unused Patient ID — this creates a real local account."}
        </p>

      </div>

    </div>

  );
}

export default Login;

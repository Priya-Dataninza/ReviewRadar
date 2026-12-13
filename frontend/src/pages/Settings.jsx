import React, { useState } from "react";

import {
  Server,
  Save,
  Wifi,
  WifiOff,
  CheckCircle2,
  AlertCircle,
  LoaderCircle
} from "lucide-react";

import { checkBackendHealth } from "../services/api";

export default function SettingsPage() {

  const [url, setUrl] = useState(
    localStorage.getItem("reviewRadarApiUrl") ||
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000"
  );

  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("unknown");
  const [testing, setTesting] = useState(false);


  // =================================
  // VALIDATE API URL
  // =================================

  function validateUrl(value) {

    try {

      const parsed = new URL(value.trim());

      if (!["http:", "https:"].includes(parsed.protocol)) {
        return false;
      }

      if (parsed.username || parsed.password) {
        return false;
      }

      return true;

    } catch {

      return false;

    }

  }


  // =================================
  // TEST BACKEND CONNECTION
  // =================================

  async function testConnection() {

    const cleanUrl = url.trim().replace(/\/+$/, "");

    if (!validateUrl(cleanUrl)) {

      setStatus("error");
      setMessage("Please enter a valid API URL.");

      return;

    }

    setTesting(true);
    setMessage("");
    setStatus("unknown");

    try {

      const data = await checkBackendHealth(cleanUrl);

      if (
        data.status !== "healthy" ||
        data.model_loaded !== true ||
        data.vectorizer_loaded !== true
      ) {
        throw new Error(
          "Backend responded, but the ML model or vectorizer is not ready."
        );
      }

      setStatus("connected");

      setMessage(
        "Successfully connected! Backend and ML model are ready."
      );

    } catch (error) {

      setStatus("error");

      setMessage(
        error.message || "Unable to connect to the backend."
      );

    } finally {

      setTesting(false);

    }

  }


  // =================================
  // SAVE SETTINGS
  // =================================

  function saveSettings() {

    const cleanUrl = url.trim().replace(/\/+$/, "");

    if (!validateUrl(cleanUrl)) {

      setStatus("error");
      setMessage("Please enter a valid API URL.");

      return;

    }

    localStorage.setItem(
      "reviewRadarApiUrl",
      cleanUrl
    );

    setUrl(cleanUrl);

    setMessage("API URL saved successfully.");

    setStatus("saved");

  }


  // =================================
  // COMPONENT UI
  // =================================

  return (

    <div className="page-section">

      {/* PAGE HEADING */}

      <div className="section-heading">

        <div>

          <h2>Application Settings</h2>

          <p>
            Manage your ReviewRadar configuration
            and backend connection.
          </p>

        </div>

      </div>


      {/* BACKEND SETTINGS PANEL */}

      <div className="panel form-panel">

        <div className="panel-heading">

          <div>

            <h3>Backend Connection</h3>

            <p>
              Configure your FastAPI server address.
            </p>

          </div>

          <Server
            color="#39D98A"
            size={25}
          />

        </div>


        {/* API URL INPUT */}

        <label htmlFor="api-url">
          API Base URL
        </label>

        <input
          id="api-url"
          type="url"
          value={url}
          onChange={(e) => {

            setUrl(e.target.value);
            setMessage("");
            setStatus("unknown");

          }}
          placeholder="http://127.0.0.1:8000"
          disabled={testing}
        />


        <p className="settings-hint">
          Enter the address where your FastAPI
          backend is running.
        </p>


        {/* CONNECTION STATUS */}

        <div className={`connection-status ${status}`}>

          {status === "connected" && (
            <CheckCircle2 size={19} />
          )}

          {status === "error" && (
            <WifiOff size={19} />
          )}

          {status === "saved" && (
            <CheckCircle2 size={19} />
          )}

          {status === "unknown" && (
            <Wifi size={19} />
          )}

          <span>
            {status === "connected"
              ? "Backend Connected"
              : status === "error"
              ? "Connection Failed"
              : status === "saved"
              ? "Settings Saved"
              : "Connection Not Tested"}
          </span>

        </div>


        {/* ACTION BUTTONS */}

        <div className="form-actions settings-actions">

          <button
            className="secondary-btn"
            onClick={testConnection}
            disabled={testing || !url.trim()}
            type="button"
          >

            {testing ? (

              <>
                <LoaderCircle
                  size={16}
                  className="settings-spinner"
                />
                Testing...
              </>

            ) : (

              <>
                <Wifi size={16} />
                Test Connection
              </>

            )}

          </button>


          <button
            className="primary-btn save-button"
            onClick={saveSettings}
            disabled={testing}
            type="button"
          >

            <Save size={16} />

            Save Settings

          </button>

        </div>


        {/* MESSAGE */}

        {message && (

          <div className={`form-message ${status}`}>

            {status === "error" ? (
              <AlertCircle size={17} />
            ) : (
              <CheckCircle2 size={17} />
            )}

            <span>{message}</span>

          </div>

        )}

      </div>

    </div>

  );

}
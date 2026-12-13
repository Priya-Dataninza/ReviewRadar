import React, { useEffect, useState } from "react";
import {
  History as HistoryIcon,
  RefreshCw,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

import { getAnalysisHistory } from "../services/api";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchHistory() {
    setLoading(true);
    setError("");

    try {
      const data = await getAnalysisHistory();

      setHistory(
        Array.isArray(data) ? data : data.history || []
      );
    } catch (err) {
      setError(err.message || "Unable to load analysis history.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHistory();
  }, []);

  function formatDate(date) {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleString();
  }

  function formatConfidence(confidence) {
    if (confidence === null || confidence === undefined) return "—";
    return `${Number(confidence).toFixed(2)}%`;
  }

  function sentimentClass(sentiment) {
    const value = (sentiment || "").toLowerCase();

    if (value === "positive") return "positive";
    if (value === "negative") return "negative";
    if (value === "neutral") return "neutral";

    return "";
  }

  return (
    <div className="page-section">

      <div className="section-heading">
        <div>
          <h2>Analysis History</h2>
          <p>Review your previously analyzed customer feedback.</p>
        </div>

        <button
          className="secondary-btn"
          onClick={fetchHistory}
          disabled={loading}
        >
          <RefreshCw size={16} />
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      <div className="panel results-table">

        <div className="panel-heading">
          <div>
            <h3>
              <HistoryIcon size={17} />
              Previous Analyses
            </h3>
            <p>Your saved analysis records</p>
          </div>
        </div>

        {error && (
          <p className="error-message">
            <AlertCircle size={16} />
            {error}
          </p>
        )}

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Review</th>
                <th>Sentiment</th>
                <th>Confidence</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4">
                    <LoaderCircle className="settings-spinner" size={18} />
                    Loading history...
                  </td>
                </tr>
              ) : history.length > 0 ? (
                history.map((item, index) => (
                  <tr key={item.id || index}>
                    <td className="history-review">
                      {item.review || "—"}
                    </td>

                    <td>
                      <span className={`sentiment-badge ${sentimentClass(item.sentiment)}`}>
                        {item.sentiment || "—"}
                      </span>
                    </td>

                    <td>{formatConfidence(item.confidence)}</td>

                    <td>{formatDate(item.created_at)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">
                    No analysis history available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
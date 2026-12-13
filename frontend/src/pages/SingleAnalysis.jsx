
import React, { useState } from "react";
import { ScanSearch, RotateCcw } from "lucide-react";
import { predictSentiment } from "../services/api";

export default function SingleAnalysis() {
  const [review, setReview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Connect to FastAPI prediction endpoint
  async function analyzeReview() {
    if (!review.trim()) {
      setError("Please enter a customer review.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Call the shared API service
      const data = await predictSentiment(review.trim());

      setResult(data);

    } catch (err) {
      setError(err.message || "Unable to analyze review.");
    } finally {
      setLoading(false);
    }
  }

  // Clear input and results
  function clearForm() {
    setReview("");
    setResult(null);
    setError("");
  }

  // Format confidence score
  function formatConfidence(confidence) {
    if (confidence == null) {
      return "Not provided";
    }

    const value = Number(confidence);

    if (!Number.isFinite(value)) {
      return "Not provided";
    }

    return `${
      (value <= 1 ? value * 100 : value).toFixed(1)
    }%`;
  }

  return (
    <div className="page-section">

      {/* SECTION HEADING */}
      <div className="section-heading">
        <div>
          <h2>Analyze Customer Feedback</h2>
          <p>
            Discover the sentiment behind an individual review.
          </p>
        </div>
      </div>

      {/* REVIEW INPUT */}
      <div className="panel form-panel">

        <div className="panel-heading">
          <div>
            <h3>Review Input</h3>
            <p>
              Enter the text you want your ML model to analyze.
            </p>
          </div>

          <ScanSearch color="#39D98A" />
        </div>

        <label>Customer Review</label>

        <textarea
          rows="7"
          placeholder="Write or paste your customer review here..."
          value={review}
          onChange={(e) => {
            setReview(e.target.value);
            setError("");
          }}
          disabled={loading}
        />

        <div className="form-footer">

          <span>{review.length} characters</span>

          <div className="form-actions">

            <button
              className="secondary-btn"
              onClick={clearForm}
              disabled={loading}
            >
              <RotateCcw size={15} />
              Clear
            </button>

            <button
              className="primary-btn"
              onClick={analyzeReview}
              disabled={loading || !review.trim()}
            >
              {loading
                ? "Analyzing..."
                : "Predict Sentiment →"}
            </button>

          </div>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

      </div>

      {/* PREDICTION RESULT */}
      {result && (
        <div className="panel result-panel">

          <h3>Prediction Result</h3>

          <div className="result-details">

            <div>
              <small>Predicted Sentiment</small>

              <h2 className="result-sentiment">
                {String(result.sentiment).toUpperCase()}
              </h2>
            </div>

            <div>
              <small>Confidence Score</small>

              <h2>
                {formatConfidence(result.confidence)}
              </h2>
            </div>

          </div>

          <div className="result-review">
            <small>Original Review</small>
            <p>{result.original_review}</p>
          </div>

          <div className="result-review">
            <small>Preprocessed Review</small>
            <p>{result.cleaned_review}</p>
          </div>

        </div>
      )}

    </div>
  );
}

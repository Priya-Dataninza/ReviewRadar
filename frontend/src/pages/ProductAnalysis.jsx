import React, { useState } from "react";

import {
  ScanSearch,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  MessageSquareText,
  TrendingUp
} from "lucide-react";

import { predictSentiment } from "../services/api";

export default function SingleAnalysis() {

  const [review, setReview] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // --------------------------------
  // PREDICT SENTIMENT
  // --------------------------------

  async function analyzeReview() {

    if (!review.trim()) {
      setError("Please enter a customer review.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {

      const data = await predictSentiment(review);

      setResult(data);

    } catch (err) {

      setError(
        err.message || "Unable to analyze review."
      );

    } finally {

      setLoading(false);

    }
  }


  // --------------------------------
  // CLEAR FORM
  // --------------------------------

  function clearForm() {

    if (loading) return;

    setReview("");
    setResult(null);
    setError("");

  }


  // --------------------------------
  // FORMAT CONFIDENCE
  // Backend returns percentage (0-100)
  // --------------------------------

  function formatConfidence(confidence) {

    if (confidence == null) {
      return "N/A";
    }

    const value = Number(confidence);

    if (!Number.isFinite(value)) {
      return "N/A";
    }

    return `${value.toFixed(2)}%`;

  }


  // --------------------------------
  // SENTIMENT STYLING
  // --------------------------------

  function getSentimentClass(sentiment) {

    const value = String(sentiment || "")
      .toLowerCase();

    if (value === "positive") return "positive";

    if (value === "negative") return "negative";

    if (value === "neutral") return "neutral";

    return "";

  }


  // --------------------------------
  // COMPONENT UI
  // --------------------------------

  return (

    <div className="page-section">

      {/* PAGE HEADING */}

      <div className="section-heading">

        <div>
          <h2>Single Review Analysis</h2>

          <p>
            Discover customer sentiment using
            your trained machine learning model.
          </p>
        </div>

      </div>


      {/* REVIEW INPUT PANEL */}

      <div className="panel form-panel">

        <div className="panel-heading">

          <div>
            <h3>Review Input</h3>

            <p>
              Enter a customer review to analyze
              its sentiment.
            </p>
          </div>

          <ScanSearch
            color="#39D98A"
            size={25}
          />

        </div>


        <label htmlFor="customer-review">
          Customer Review
        </label>


        <textarea
          id="customer-review"
          rows="7"
          maxLength={5000}
          placeholder="Write or paste your customer review here..."
          value={review}
          onChange={(e) => {

            setReview(e.target.value);
            setError("");
            setResult(null);

          }}
          disabled={loading}
        />


        {/* FORM FOOTER */}

        <div className="form-footer">

          <span>
            {review.length}/5000 characters
          </span>


          <div className="form-actions">

            <button
              className="secondary-btn"
              onClick={clearForm}
              disabled={loading}
              type="button"
            >

              <RotateCcw size={15} />
              Clear

            </button>


            <button
              className="primary-btn"
              onClick={analyzeReview}
              disabled={loading || !review.trim()}
              type="button"
            >

              {loading ? (

                <>
                  <span className="loader" />
                  Analyzing...
                </>

              ) : (

                <>
                  <Sparkles size={16} />
                  Predict Sentiment
                </>

              )}

            </button>

          </div>

        </div>


        {/* ERROR MESSAGE */}

        {error && (

          <div className="error-message">

            <AlertCircle size={17} />

            <span>{error}</span>

          </div>

        )}

      </div>


      {/* LOADING PANEL */}

      {loading && (

        <div className="panel loading-panel">

          <Sparkles size={22} />

          <p>
            Analyzing your review using the
            ReviewRadar ML model...
          </p>

        </div>

      )}


      {/* PREDICTION RESULT */}

      {result && (

        <div className="panel result-panel">

          <div className="panel-heading">

            <div>
              <h3>Prediction Result</h3>

              <p>
                Your review has been successfully analyzed.
              </p>
            </div>

            <CheckCircle2
              color="#39D98A"
              size={25}
            />

          </div>


          {/* RESULT CARDS */}

          <div className="result-details">


            {/* SENTIMENT */}

            <div className="result-card">

              <div className="result-card-heading">

                <MessageSquareText size={18} />

                <small>
                  Predicted Sentiment
                </small>

              </div>

              <h2
                className={`result-sentiment ${getSentimentClass(result.sentiment)}`}
              >
                {String(
                  result.sentiment || "Unknown"
                ).toUpperCase()}
              </h2>

            </div>


            {/* CONFIDENCE */}

            <div className="result-card">

              <div className="result-card-heading">

                <TrendingUp size={18} />

                <small>
                  Confidence Score
                </small>

              </div>

              <h2>
                {formatConfidence(result.confidence)}
              </h2>

            </div>

          </div>


          {/* ORIGINAL REVIEW */}

          <div className="result-review">

            <small>
              Original Review
            </small>

            <p>
              {result.original_review}
            </p>

          </div>


          {/* PREPROCESSED REVIEW */}

          <div className="result-review">

            <small>
              Preprocessed Review
            </small>

            <p>
              {result.cleaned_review || "Not available"}
            </p>

          </div>


          {/* RESET */}

          <button
            className="secondary-btn"
            onClick={clearForm}
            type="button"
          >

            <RotateCcw size={15} />

            Analyze Another Review

          </button>

        </div>

      )}

    </div>

  );

}
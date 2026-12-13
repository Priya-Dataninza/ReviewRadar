
import React, { useState } from "react";
import { bulkPredictReviews } from "../services/api";

import "./BulkAnalysis.css";

export default function BulkAnalysis() {

  const [reviewsText, setReviewsText] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Split reviews using new lines
  const reviews = reviewsText
    .split("\n")
    .map((review) => review.trim())
    .filter((review) => review.length > 0);

  // Analyze all reviews
  const handleBulkAnalysis = async () => {

    setError("");
    setResults(null);

    if (reviews.length === 0) {
      setError("Please enter at least one review.");
      return;
    }

    if (reviews.length > 500) {
      setError("You can analyze a maximum of 500 reviews at once.");
      return;
    }

    const invalidReview = reviews.find(
      (review) => review.length < 3 || review.length > 5000
    );

    if (invalidReview) {
      setError("Each review must contain between 3 and 5000 characters.");
      return;
    }

    try {
      setLoading(true);

      const data = await bulkPredictReviews(reviews);

      setResults(data);

    } catch (err) {
      setError(err.message || "Unable to analyze reviews.");

    } finally {
      setLoading(false);
    }
  };

  // Clear everything
  const handleClear = () => {
    setReviewsText("");
    setResults(null);
    setError("");
  };

  const summary = results?.sentiment_summary || {};

  return (
    <div className="page-section">

      {/* PAGE HEADER */}
      <div className="section-heading">
        <div>
          <h2>Bulk Review Analysis</h2>
          <p>
            Analyze multiple customer reviews at once using machine learning.
          </p>
        </div>
      </div>

      {/* INPUT SECTION */}
      <div className="bulk-input-card">

        <div className="bulk-card-header">
          <h3>Enter Customer Reviews</h3>
          <span>{reviews.length} Reviews</span>
        </div>

        <p className="bulk-description">
          Enter each product review on a separate line.
        </p>

        <textarea
          className="bulk-review-textarea"
          placeholder={`Enter your reviews here...

Example:
Excellent product, amazing quality and fast delivery.
Very poor quality, completely disappointed.
The product is good for its price.`}
          value={reviewsText}
          onChange={(e) => {
            setReviewsText(e.target.value);
            setResults(null);
            setError("");
          }}
          rows={9}
          disabled={loading}
        />

        <div className="bulk-input-footer">
          <span>
            {reviews.length} / 500 reviews
          </span>

          <div className="bulk-actions">

            <button
              className="bulk-clear-btn"
              onClick={handleClear}
              disabled={loading}
            >
              Clear
            </button>

            <button
              className="bulk-analyze-btn"
              onClick={handleBulkAnalysis}
              disabled={loading || reviews.length === 0}
            >
              {loading ? "Analyzing..." : "Analyze Reviews"}
            </button>

          </div>
        </div>

        {error && (
          <div className="bulk-error">
            {error}
          </div>
        )}

      </div>

      {/* RESULTS SECTION */}
      {results && (

        <div className="bulk-results-section">

          <div className="bulk-results-heading">
            <div>
              <h3>Analysis Results</h3>
              <p>
                Successfully analyzed {results.total_reviews} customer reviews.
              </p>
            </div>
          </div>

          {/* SUMMARY CARDS */}
          <div className="bulk-summary-grid">

            <div className="bulk-summary-card">
              <span>Total Reviews</span>
              <h2>{results.total_reviews}</h2>
            </div>

            <div className="bulk-summary-card positive">
              <span>Positive Reviews</span>
              <h2>{summary.positive || 0}</h2>
            </div>

            <div className="bulk-summary-card negative">
              <span>Negative Reviews</span>
              <h2>{summary.negative || 0}</h2>
            </div>

            <div className="bulk-summary-card neutral">
              <span>Neutral Reviews</span>
              <h2>{summary.neutral || 0}</h2>
            </div>

          </div>

          {/* SENTIMENT DISTRIBUTION */}
          <div className="bulk-distribution-card">

            <h3>Sentiment Distribution</h3>

            {["positive", "negative", "neutral"].map((sentiment) => {

              const count = summary[sentiment] || 0;

              const percentage = results.total_reviews
                ? (count / results.total_reviews) * 100
                : 0;

              return (
                <div className="bulk-distribution-item" key={sentiment}>

                  <div className="bulk-distribution-label">
                    <span>{sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}</span>
                    <span>
                      {count} ({percentage.toFixed(1)}%)
                    </span>
                  </div>

                  <div className="bulk-progress-track">
                    <div
                      className={`bulk-progress-fill ${sentiment}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                </div>
              );
            })}

          </div>

          {/* INDIVIDUAL RESULTS */}
          <div className="bulk-table-card">

            <h3>Individual Review Predictions</h3>

            <div className="bulk-results-list">

              {results.results.map((item, index) => (

                <div className="bulk-result-item" key={index}>

                  <div className="bulk-result-top">

                    <span className="bulk-review-number">
                      Review #{index + 1}
                    </span>

                    <span
                      className={`bulk-sentiment-badge ${item.sentiment}`}
                    >
                      {item.sentiment}
                    </span>

                  </div>

                  <p className="bulk-original-review">
                    {item.original_review}
                  </p>

                  <div className="bulk-confidence">
                    Confidence:{" "}
                    {item.confidence !== null &&
                    item.confidence !== undefined
                      ? `${item.confidence}%`
                      : "Not available"}
                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

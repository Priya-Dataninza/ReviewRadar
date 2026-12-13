import React, { useEffect, useState } from "react";

import {
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Minus,
  ArrowUpRight,
  Activity
} from "lucide-react";

import StatCard from "../components/StatCard";

import {
  SentimentChart,
  PerformanceChart
} from "../components/Charts";

import { getDashboardStats } from "../services/api";

const initialStats = {
  total_reviews: 0,
  positive: 0,
  negative: 0,
  neutral: 0,
  recent_activity: [],
  top_products: [],
  performance: []
};

const ranges = [
  { value: "1D", label: "1 Day" },
  { value: "5D", label: "5 Days" },
  { value: "1W", label: "1 Week" },
  { value: "1M", label: "1 Month" },
  { value: "2M", label: "2 Months" },
  { value: "6M", label: "6 Months" },
  { value: "1Y", label: "1 Year" }
];

export default function Dashboard() {
  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [range, setRange] = useState("6M");

  // FETCH DASHBOARD DATA

  useEffect(() => {
    let isMounted = true;

    async function fetchDashboard() {
      try {
        const data = await getDashboardStats(range);

        if (isMounted) {
          setStats({
            ...initialStats,
            ...data
          });

          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.message || "Unable to load dashboard statistics."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    setLoading(true);
    fetchDashboard();

    const interval = setInterval(fetchDashboard, 30000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [range]);

  // CALCULATE STATISTICS

  const total = Number(stats.total_reviews) || 0;
  const positive = Number(stats.positive) || 0;
  const negative = Number(stats.negative) || 0;
  const neutral = Number(stats.neutral) || 0;

  const percentage = (value) =>
    total
      ? `${((value / total) * 100).toFixed(1)}%`
      : "0%";

  // CHART DATA

  const sentimentData = [
    { name: "Positive", value: positive },
    { name: "Neutral", value: neutral },
    { name: "Negative", value: negative }
  ];

  const activity = stats.recent_activity || [];
  const products = stats.top_products || [];
  const performance = stats.performance || [];

  return (
    <div className="dashboard">

      {/* PAGE HEADING */}

      <div className="section-heading">
        <div>
          <h2>Performance Overview</h2>
          <p>
            Understand what your customers are saying.
          </p>
        </div>

        <span className="live-label">
          <i></i> LIVE ANALYTICS
        </span>
      </div>

      {/* BACKEND ERROR */}

      {error && (
        <p className="error-message">
          {error} Please check whether FastAPI is running.
        </p>
      )}

      {/* STATISTICS CARDS */}

      <div className="stats-grid">

        <StatCard
          title="Total Reviews"
          value={loading ? "..." : total.toLocaleString()}
          subtitle="Reviews analyzed"
          icon={MessageSquare}
          color="green"
        />

        <StatCard
          title="Positive Reviews"
          value={loading ? "..." : positive.toLocaleString()}
          subtitle={`${percentage(positive)} of total reviews`}
          icon={ThumbsUp}
          color="green"
        />

        <StatCard
          title="Negative Reviews"
          value={loading ? "..." : negative.toLocaleString()}
          subtitle={`${percentage(negative)} of total reviews`}
          icon={ThumbsDown}
          color="red"
        />

        <StatCard
          title="Neutral Reviews"
          value={loading ? "..." : neutral.toLocaleString()}
          subtitle={`${percentage(neutral)} of total reviews`}
          icon={Minus}
          color="yellow"
        />

      </div>

      {/* CHARTS AND ACTIVITY */}

      <div className="dashboard-grid">

        {/* SENTIMENT DISTRIBUTION */}

        <div className="panel sentiment-panel">

          <div className="panel-heading">
            <div>
              <h3>Sentiment Distribution</h3>
              <p>Customer feedback breakdown</p>
            </div>

            <Activity size={19} color="#39D98A" />
          </div>

          <div className="donut-wrapper">

            <div className="donut-container">
              <SentimentChart data={sentimentData} />

              <div className="donut-center">
                <strong>{percentage(positive)}</strong>
                <small>Positive</small>
              </div>
            </div>

            <div className="chart-legend">
              {sentimentData.map((item, index) => (
                <div className="legend-item" key={item.name}>
                  <span className={`legend-dot dot-${index}`}></span>
                  <span>{item.name}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* RECENT ACTIVITY */}

        <div className="panel activity-panel">

          <div className="panel-heading">
            <div>
              <h3>Recent Activity</h3>
              <p>Your latest review analysis</p>
            </div>

            <ArrowUpRight size={19} color="#39D98A" />
          </div>

          <div className="activity-list">

            {activity.length ? (
              activity.slice(0, 5).map((item, index) => (
                <div
                  className="activity-item"
                  key={item.id || index}
                >
                  <span className="activity-marker"></span>

                  <div>
                    <strong>
                      {item.title || item.review || "Review analyzed"}
                    </strong>

                    <small>
                      {item.description || item.sentiment || "Analysis completed"}
                    </small>
                  </div>

                  <span className="activity-time">
                    {item.time
                      ? new Date(item.time).toLocaleString()
                      : ""}
                  </span>
                </div>
              ))
            ) : (
              <p className="empty-state">
                {loading
                  ? "Loading activity..."
                  : "No recent activity available yet."}
              </p>
            )}

          </div>
        </div>

        {/* TOP PRODUCTS */}

        <div className="panel products-panel">

          <div className="panel-heading">
            <div>
              <h3>Top Products</h3>
              <p>Most analyzed products</p>
            </div>

            <ArrowUpRight size={19} color="#39D98A" />
          </div>

          <div className="product-list">

            {products.length ? (
              products.slice(0, 5).map((item, index) => (
                <div
                  className="product-item"
                  key={item.id || index}
                >
                  <div className="product-icon">◇</div>

                  <div className="product-info">
                    <strong>{item.name || "Product"}</strong>
                    <small>{item.review_count || 0} reviews</small>
                  </div>

                  <span className="product-score">
                    {item.positive_percent ?? 0}%
                  </span>
                </div>
              ))
            ) : (
              <p className="empty-state">
                {loading
                  ? "Loading products..."
                  : "No product data available yet."}
              </p>
            )}

          </div>
        </div>

      </div>

      {/* PERFORMANCE GRAPH */}

      <div className="panel performance-panel">

        <div className="panel-heading">
          <div>
            <h3>Review Performance</h3>
            <p>Number of reviews analyzed over time</p>
          </div>

          {/* RANGE DROPDOWN */}

          <div className="range-dropdown">
            <select
              value={range}
              onChange={(e) => setRange(e.target.value)}
            >
              {ranges.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

        </div>

        {performance.length ? (
          <PerformanceChart data={performance} />
        ) : (
          <p className="empty-state">
            {loading
              ? "Loading performance data..."
              : "No performance data available yet."}
          </p>
        )}

      </div>

    </div>
  );
}
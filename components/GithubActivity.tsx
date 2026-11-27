"use client";

import { useEffect, useState } from "react";
import { githubActivityMonths } from "@/lib/data";

type Contribution = {
  date: string;
  count: number;
  level: number;
};

type ContributionResponse = {
  contributions: Contribution[];
  error?: string;
};

export default function GithubActivity({ username }: { username: string }) {
  const [contributions, setContributions] = useState<Contribution[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(Boolean(username));
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    if (!username.trim()) {
      setLoading(false);
      setContributions(null);
      setError(null);
      return;
    }

    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/github-contributions/${encodeURIComponent(username)}`,
          { cache: "no-store", signal: controller.signal },
        );
        const result = await response.json() as ContributionResponse;
        if (!response.ok) {
          throw new Error(result.error ?? `Contribution service returned HTTP ${response.status}.`);
        }

        if (
          !Array.isArray(result.contributions) ||
          !result.contributions.every((item) =>
            typeof item.date === "string" &&
            Number.isInteger(item.count) &&
            item.count >= 0 &&
            Number.isInteger(item.level) &&
            item.level >= 0 &&
            item.level <= 4
          )
        ) {
          throw new Error("Contribution service returned data in an unexpected format.");
        }

        setContributions(result.contributions);
      } catch (reason) {
        if (controller.signal.aborted) return;
        setError(reason instanceof Error ? reason.message : "Could not load GitHub contributions.");
        setContributions(null);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    void load();
    const refreshTimer = window.setInterval(load, 15 * 60 * 1000);
    return () => {
      controller.abort();
      window.clearInterval(refreshTimer);
    };
  }, [username, refreshKey]);

  const total = contributions?.reduce((sum, item) => sum + item.count, 0) ?? 0;
  const lastUpdated = contributions?.length
    ? new Date(`${contributions[contributions.length - 1].date}T00:00:00`).toLocaleDateString()
    : null;

  return (
    <div className="github-card">
      <div className="github-heading">
        <div>
          <strong>Contribution activity</strong>
          <span>{username ? `@${username}` : "GitHub account not configured"}</span>
        </div>
        <button
          className="github-refresh"
          type="button"
          aria-label="Refresh GitHub contributions"
          title="Refresh contributions"
          disabled={!username || loading}
          onClick={() => setRefreshKey((key) => key + 1)}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13.2 6A5.5 5.5 0 0 0 3 4.5L2 5.8m0 0V2.9m0 2.9h2.9M2.8 10A5.5 5.5 0 0 0 13 11.5l1-1.3m0 0v2.9m0-2.9h-2.9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          </svg>
        </button>
      </div>

      <div className="activity-months" aria-hidden="true">
        {githubActivityMonths.map((month) => <span key={month}>{month}</span>)}
      </div>

      {contributions && (
        <div className="activity-grid" role="img" aria-label={`${total} GitHub contributions in the last year`}>
          {contributions.map((item) => (
            <span
              className={`activity-cell level-${item.level}`}
              key={item.date}
              title={`${item.count} contributions on ${item.date}`}
            />
          ))}
        </div>
      )}

      {!username && (
        <p className="activity-message" role="status">
          Add your GitHub username in the portfolio data to load live contributions.
        </p>
      )}
      {loading && (
        <p className="activity-message" role="status">Loading live contributions…</p>
      )}
      {error && (
        <p className="activity-message activity-error" role="alert">
          Could not load contributions: {error}
        </p>
      )}

      <div className="github-footer">
        <span>
          {contributions
            ? `${total.toLocaleString()} contributions · updated ${lastUpdated}`
            : "Live data from a public GitHub contribution feed"}
        </span>
        {contributions && (
          <span>Less <i className="level-0" /><i className="level-1" /><i className="level-2" /><i className="level-3" /><i className="level-4" /> More</span>
        )}
      </div>
    </div>
  );
}

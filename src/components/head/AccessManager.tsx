"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import type { Admin } from "@/lib/head/types";
export function AccessManager({
  admins,
  organization,
}: {
  admins: Admin[];
  organization: string;
}) {
  const router = useRouter();
  const [login, setLogin] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  async function change(method: string, body: unknown) {
    setBusy(true);
    setMessage("");
    setFailed(false);
    try {
      const response = await fetch("/api/head/admins", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setMessage(
        method === "POST"
          ? "Access granted. This account must be an active organization member to sign in."
          : "Access removed. Posts and author credits remain unchanged.",
      );
      setLogin("");
      router.refresh();
    } catch (error) {
      setFailed(true);
      setMessage(
        error instanceof Error ? error.message : "Could not update access.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <div className="head-admin-heading">
        <div>
          <span className="head-eyebrow">ORGANIZATION OWNERS</span>
          <h1>The editorial team.</h1>
          <p>
            {organization} owners manage HEAD. Other members need explicit
            publishing access.
          </p>
        </div>
      </div>
      <form
        className="head-access-form"
        onSubmit={(event) => {
          event.preventDefault();
          void change("POST", { login: login.trim() });
        }}
      >
        <label className="head-field">
          <span>GitHub username</span>
          <input
            className="head-input"
            required
            value={login}
            onChange={(event) => setLogin(event.target.value)}
            placeholder="e.g. octocat"
            autoComplete="off"
          />
        </label>
        <button className="head-button" disabled={busy}>
          <UserPlus size={16} /> Grant access
        </button>
      </form>
      {message && (
        <div
          role={failed ? "alert" : "status"}
          className={`head-message ${failed ? "error" : ""}`}
        >
          {message}
        </div>
      )}
      <div className="head-table-scroll">
        <table className="head-admin-table">
          <thead>
            <tr>
              <th>Admin</th>
              <th>Granted by</th>
              <th>
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.githubId}>
                <td>
                  <strong>@{admin.login}</strong>
                </td>
                <td>@{admin.grantedBy}</td>
                <td>
                  <button
                    disabled={busy}
                    className="head-button secondary"
                    onClick={() =>
                      void change("DELETE", { githubId: admin.githubId })
                    }
                  >
                    Remove access
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!admins.length && (
        <p className="head-note">
          No additional admins yet. Organization owners already have access.
        </p>
      )}
    </>
  );
}

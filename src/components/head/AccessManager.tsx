"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import type { Admin } from "@/lib/head/types";
import { useLanguage } from "@/providers/LanguageProvider";
import { apiHeaders } from "@/lib/head/client";
export function AccessManager({
  admins,
  organization,
}: {
  admins: Admin[];
  organization: string;
}) {
  const { lang, t } = useLanguage();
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
        headers: apiHeaders(lang),
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setMessage(
        method === "POST" ? t.admin.access.granted : t.admin.access.removed,
      );
      setLogin("");
      router.refresh();
    } catch (error) {
      setFailed(true);
      setMessage(
        error instanceof Error ? error.message : t.admin.access.failed,
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <div className="head-admin-heading">
        <div>
          <span className="head-eyebrow">{t.admin.access.eyebrow}</span>
          <h1>{t.admin.access.title}</h1>
          <p>
            {t.admin.access.subtitle.replace("{organization}", organization)}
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
          <span>{t.admin.access.username}</span>
          <input
            className="head-input"
            required
            value={login}
            onChange={(event) => setLogin(event.target.value)}
            placeholder={t.admin.access.usernamePlaceholder}
            autoComplete="off"
          />
        </label>
        <button className="head-button" disabled={busy}>
          <UserPlus size={16} /> {t.admin.access.grant}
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
              <th>{t.admin.access.columnAdmin}</th>
              <th>{t.admin.access.columnGrantedBy}</th>
              <th>
                <span className="sr-only">{t.admin.access.columnActions}</span>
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
                    {t.admin.access.remove}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!admins.length && <p className="head-note">{t.admin.access.none}</p>}
    </>
  );
}

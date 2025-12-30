const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8001";

function prettyErrorMessage(status, data, rawText) {
  // FastAPI renvoie souvent { detail: ... }
  if (data && typeof data === "object") {
    if (typeof data.detail === "string") return data.detail;

    // cas ValidationError: detail = [{loc, msg, ...}]
    if (Array.isArray(data.detail)) {
      const lines = data.detail
        .map((e) => {
          const loc = Array.isArray(e.loc) ? e.loc.join(".") : "";
          const msg = e.msg || JSON.stringify(e);
          return loc ? `${loc}: ${msg}` : msg;
        })
        .filter(Boolean);
      if (lines.length) return lines.join(" | ");
    }
  }

  // fallback
  if (typeof data === "string" && data.trim()) return data;
  if (rawText && rawText.trim()) return rawText;
  return `HTTP ${status}`;
}

export async function postJSON(path, payload) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const rawText = await res.text();

  let data = null;
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      data = rawText;
    }
  }

  if (!res.ok) {
    const msg = prettyErrorMessage(res.status, data, rawText);
    throw new Error(msg);
  }

  return data;
}

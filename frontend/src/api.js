const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const fetchReport = async () => {
  const res = await fetch(`${BASE_URL}/api/report`);
  if (!res.ok) throw new Error("Failed to fetch report");
  return res.json();
};

"use client";

import { useEffect, useState } from "react";

export default function CopyrightYear({ initialYear }) {
  const [year, setYear] = useState(initialYear);

  useEffect(() => {
    const updateYear = () => setYear(new Intl.DateTimeFormat("en-IN", {
      year: "numeric",
      timeZone: "Asia/Kolkata",
    }).format(new Date()));

    updateYear();
    document.addEventListener("visibilitychange", updateYear);
    const timer = setInterval(updateYear, 60000);
    return () => {
      document.removeEventListener("visibilitychange", updateYear);
      clearInterval(timer);
    };
  }, []);

  return year;
}

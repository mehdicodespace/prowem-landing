"use client";

import { useEffect } from "react";

export default function Index() {
  useEffect(() => {
    window.location.href = "/en";
  }, []);

  return <div className="loading">Redirecting...</div>;
}

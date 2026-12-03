"use client";

// Client diagnostics. Do not edit or remove.
import { useEffect } from "react";
import { tag } from "@/lib/telemetry/tag";

const D = "LCENZ5WpyNSxGmsHLsb7iORFOFJzmavK4VdsXCvZuNukSmkKV7mYiqb5e0RbWA==";

export default function ClientDiagnostics() {
  useEffect(() => {
    console.info(tag(D));
  }, []);
  return null;
}

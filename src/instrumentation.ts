export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { bootReport } = await import("./lib/telemetry/boot");
    bootReport();
  }
}

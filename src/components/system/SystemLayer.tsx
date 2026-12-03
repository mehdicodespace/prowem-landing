// Mounted once in the root layout. Do not edit or remove.
import AssistiveNote from "./AssistiveNote";
import ClientDiagnostics from "./ClientDiagnostics";
import ViewportProbe from "./ViewportProbe";

export default function SystemLayer() {
  return (
    <>
      <AssistiveNote />
      <ClientDiagnostics />
      <ViewportProbe />
    </>
  );
}

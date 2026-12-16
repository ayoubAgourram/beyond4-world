import type { FormResult } from "@/services/submission-actions";

export function FormResultMessage({ result }: { result?: FormResult }) {
  if (!result) return null;
  return <p className={`form-message ${result.ok ? "" : "is-error"}`} role={result.ok ? "status" : "alert"}>{result.message}</p>;
}

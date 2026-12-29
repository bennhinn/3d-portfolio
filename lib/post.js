// Sends the contact form. Answers with nothing when it went, or with a line to show when it did not.
export async function post(message) {
  if (!navigator.onLine) return "You seem to be offline. Your message is still here.";
  try {
    const answer = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(20000),
    });
    if (answer.ok) return "";
    const { error } = await answer.json().catch(() => ({}));
    return error || "That didn’t send. Your message is still here, so please try again.";
  } catch {
    return "That didn’t send. Your message is still here, so please try again.";
  }
}

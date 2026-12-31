
export async function submitEnquiry(payload) {
  let response;

  try {
    response = await fetch("/api/enquiries", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      "Unable to connect. Please check your internet connection and try again.",
    );
  }

  const result = await response.json().catch(() => null);

  if (!response.ok || !result?.success) {
    throw new Error(
      result?.message || "Your submission could not be completed.",
    );
  }

  return {
  ...result,
  reference_number: result.reference_number || result.reference,
};
}

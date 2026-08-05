export const getErrorMessage = (err, fallback = "Something went wrong. Please try again.") => {
  const data = err?.response?.data;

  if (data?.message) return data.message;

  if (data?.errors && Array.isArray(data.errors) && data.errors.length > 0) {
    const first = data.errors[0];
    if (first?.msg) return first.msg;
    if (first?.message) return first.message;
  }

  if (err?.code === "ERR_NETWORK") {
    return "Cannot reach the server. Please check your connection.";
  }

  return err?.message || fallback;
};
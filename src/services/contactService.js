export const sendMessage = async (data) => {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    return { success: false, message: "Web3Forms access key is not configured." };
  }

  const payload = {
    access_key: accessKey,
    name: data.name.trim(),
    email: data.email.trim(),
    subject: data.subject.trim(),
    message: data.message.trim(),
    from_name: data.name.trim(),
    botcheck: data.botcheck || "",
  };

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (result.success) {
      return { success: true, message: "" };
    }

    return {
      success: false,
      message:
        result.message || "Unable to send your message. Please try again later.",
    };
  } catch {
    return {
      success: false,
      message: "Unable to send your message. Please try again later.",
    };
  }
};

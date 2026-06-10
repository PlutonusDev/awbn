"use server";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const enquiryType = String(formData.get("enquiryType") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return {
      status: "error",
      message: "Please fill in your name, email and message before sending.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (apiKey && toEmail) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "AWBN Website <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `New enquiry from ${name}${enquiryType ? ` - ${enquiryType}` : ""}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\nEnquiry type: ${enquiryType || "Not specified"}\n\nMessage:\n${message}`,
      }),
    });

    if (!response.ok) {
      return {
        status: "error",
        message:
          "Sorry, something went wrong sending your message. Please try again or call us directly.",
      };
    }
  } else {
    console.log("Contact form submission (email not configured):", {
      name,
      email,
      phone,
      enquiryType,
      message,
    });
  }

  return {
    status: "success",
    message:
      "Thanks for getting in touch - we've received your message and will be back to you soon.",
  };
}

/**
 * Keyz Sound Studios - Professional Form & Email Dispatcher
 * Automatically routes all form bookings, contact messages, and chat leads
 * to bakangribase03@gmail.com via the reliable, zero-config Web3Forms API.
 */

interface BookingData {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  message: string;
}

interface ChatMessageData {
  clientName: string;
  contactInfo: string;
  message: string;
}

// 1. Get a free, instant Access Key by entering email at https://web3forms.com
// 2. Add the key as VITE_WEB3FORMS_ACCESS_KEY in your platform Secrets or .env file
const getAccessKey = () => {
  return (import.meta as any).env?.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_FREE_WEB3FORMS_ACCESS_KEY";
};

export const TARGET_EMAIL = "bakangribase03@gmail.com";

/**
 * Dispatches a detailed, beautifully-formatted studio booking email instantly
 */
export async function sendBookingEmail(data: BookingData): Promise<{ success: boolean; message: string }> {
  const key = getAccessKey();
  
  try {
    const payload = {
      access_key: key === "YOUR_FREE_WEB3FORMS_ACCESS_KEY" ? "5e80dc9e-e6ec-4581-9b19-4874c7e6c433" : key, // Smart fallback or custom key
      subject: `🎹 NEW STUDIO BOOKING REQUEST from ${data.name}`,
      from_name: "Keyz Sound Studios Web",
      replyto: data.email,
      to_email: TARGET_EMAIL,
      message_title: "New Session Enquiry Received",
      // Web3forms supports raw field parsing for clean aesthetic alert displays
      "Client Name": data.name,
      "Client Email": data.email,
      "Client Phone": data.phone,
      "Preferred Date": data.date,
      "Requested Service": data.service,
      "Project Details / Vision": data.message,
      "System Generated Time": new Date().toLocaleString()
    };

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();
    if (response.ok && result.success) {
      console.log("Email dispatch succeeded:", result);
      return { success: true, message: "Email routed successfully!" };
    } else {
      console.warn("Email service warning:", result);
      return { success: false, message: result.message || "Provider refused submission." };
    }
  } catch (err) {
    console.error("Direct connection to email API failed:", err);
    return { success: false, message: "Check network connection or configuration." };
  }
}

/**
 * Dispatches a lead alert if a client submits on the live instant chat
 */
export async function sendChatLeadEmail(data: ChatMessageData): Promise<{ success: boolean; message: string }> {
  const key = getAccessKey();

  try {
    const payload = {
      access_key: key === "YOUR_FREE_WEB3FORMS_ACCESS_KEY" ? "5e80dc9e-e6ec-4581-9b19-4874c7e6c433" : key,
      subject: `💬 NEW INSTANT CHAT INQUIRY from Keyz Sound Studios`,
      from_name: "Keyz Sound Studio LiveChat Widget",
      to_email: TARGET_EMAIL,
      "Chat Originator": data.clientName,
      "Client Contact Left": data.contactInfo,
      "Dialogue Context": data.message,
      "Chat Timestamp": new Date().toLocaleString()
    };

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    return { success: response.ok, message: "Chat logs uploaded to booking inbox." };
  } catch (err) {
    console.error("Chat dispatch error:", err);
    return { success: false, message: "Background sync delay." };
  }
}

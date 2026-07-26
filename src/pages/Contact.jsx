import { useState } from "react";

const EMAIL = "lostsatday@gmail.com";
const WHATSAPP_NUMBER = "6285139660006";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    organization: "",
    contact: "",
    collaborationType: "Sponsorship",
    message: "",
  });

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  };

  const createMessage = () => {
    return `
NEW LOST SATURDAY COLLABORATION

Name:
${form.name}

Brand / Community / Organization:
${form.organization || "-"}

Email or WhatsApp:
${form.contact}

Collaboration Type:
${form.collaborationType}

Idea:
${form.message}
    `.trim();
  };

  const validateForm = () => {
    if (!form.name.trim()) {
      window.alert("Please enter your name.");
      return false;
    }

    if (!form.contact.trim()) {
      window.alert("Please enter your email or WhatsApp.");
      return false;
    }

    if (!form.message.trim()) {
      window.alert("Please tell us about your idea.");
      return false;
    }

    return true;
  };

  const sendToEmail = () => {
    if (!validateForm()) return;

    const subject = encodeURIComponent(
      `Lost Saturday Collaboration — ${form.collaborationType}`,
    );

    const body = encodeURIComponent(createMessage());

    const gmailUrl =
      "https://mail.google.com/mail/?view=cm&fs=1" +
      `&to=${encodeURIComponent(EMAIL)}` +
      `&su=${subject}` +
      `&body=${body}`;

    const gmailWindow = window.open(
      gmailUrl,
      "_blank",
      "noopener,noreferrer",
    );

    if (!gmailWindow) {
      window.alert(
        "Gmail could not be opened. Please allow pop-ups for this website.",
      );
    }
  };

  const sendToWhatsApp = () => {
    if (!validateForm()) return;

    const message = encodeURIComponent(createMessage());

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}` +
      `?text=${message}`;

    const whatsappWindow = window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer",
    );

    if (!whatsappWindow) {
      window.alert(
        "WhatsApp could not be opened. Please allow pop-ups for this website.",
      );
    }
  };

  return (
    <div className="page contact">
      <p className="eyebrow">CONTACT / COLLABORATION</p>

      <h1 className="page-title">
        SEND THE IDEA BEFORE YOU TALK YOURSELF OUT OF IT.
      </h1>

      <p className="lead">
        Events, partnerships, venues, brands, collaborations, strange
        concepts—we are listening.
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label htmlFor="name">
          Your name
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={updateField}
            required
          />
        </label>

        <label htmlFor="organization">
          Brand, community, or organization
          <input
            id="organization"
            name="organization"
            type="text"
            value={form.organization}
            onChange={updateField}
          />
        </label>

        <label htmlFor="contact">
          Email or WhatsApp
          <input
            id="contact"
            name="contact"
            type="text"
            value={form.contact}
            onChange={updateField}
            required
          />
        </label>

        <label htmlFor="collaborationType">
          Collaboration type
          <select
            id="collaborationType"
            name="collaborationType"
            value={form.collaborationType}
            onChange={updateField}
          >
            <option value="Sponsorship">
              Sponsorship
            </option>

            <option value="Brand activation">
              Brand activation
            </option>

            <option value="Venue collaboration">
              Venue collaboration
            </option>

            <option value="Creative collaboration">
              Creative collaboration
            </option>

            <option value="Media partnership">
              Media partnership
            </option>

            <option value="Community partnership">
              Community partnership
            </option>

            <option value="Wedding, birthday, or private event">
              Wedding, birthday, or private event
            </option>

            <option value="Other">
              Other
            </option>
          </select>
        </label>

        <label htmlFor="message">
          What are you thinking?
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={updateField}
            required
            rows={6}
          />
        </label>

        <div className="contact-actions">
          <button
            type="button"
            className="button acid"
            onClick={sendToWhatsApp}
          >
            SEND TO WHATSAPP
          </button>

          <button
            type="button"
            className="button"
            onClick={sendToEmail}
          >
            SEND TO GMAIL
          </button>
        </div>
      </form>
    </div>
  );
}
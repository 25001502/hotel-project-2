import { useState } from "react";

function createMailto(config, form) {
  const subject = `Booking enquiry for ${config.hotelName}`;
  const body = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Phone: ${form.phone || "Not provided"}`,
    "",
    form.message,
  ].join("\n");

  return `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact({ config }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "Hi Maison Verde Hotel, I would like to discuss a stay.",
  });
  const [status, setStatus] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setStatus("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("Add your name, email, and message before sending.");
      return;
    }

    window.location.href = createMailto(config, form);
    setStatus("Your email app should open with the enquiry prepared.");
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">Reservations</p>
          <h2>Tell us when you would like to arrive</h2>
          <p>
            Send a booking enquiry, call the reservations desk, or message the team on WhatsApp.
            The template uses static-friendly contact flows that work on hosting without a backend.
          </p>
          <div className="contact-list">
            <a href={`tel:${config.phone.replace(/\s/g, "")}`}>{config.phone}</a>
            <a href={`mailto:${config.email}`}>{config.email}</a>
            <span>{config.address}</span>
          </div>
          <div className="contact-actions">
            <a className="button button-dark" href={`https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappMessage)}`}>
              WhatsApp reservations
            </a>
            <a className="button button-outline" href={`mailto:${config.email}`}>
              Email the hotel
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            <span>Name</span>
            <input name="name" value={form.name} onChange={updateField} autoComplete="name" />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" />
          </label>
          <label>
            <span>Phone</span>
            <input name="phone" value={form.phone} onChange={updateField} autoComplete="tel" />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" value={form.message} onChange={updateField} rows="5" />
          </label>
          <button className="button button-primary" type="submit">
            Prepare enquiry
          </button>
          {status ? <p className="form-status" role="status">{status}</p> : null}
        </form>
      </div>
    </section>
  );
}

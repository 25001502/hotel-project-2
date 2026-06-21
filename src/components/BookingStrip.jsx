import { useState } from "react";

function toWhatsAppUrl(config, form) {
  const message = [
    config.whatsappMessage,
    `Check-in: ${form.checkIn || "Not selected"}`,
    `Check-out: ${form.checkOut || "Not selected"}`,
    `Guests: ${form.guests}`,
    `Room type: ${form.roomType}`,
  ].join("\n");

  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function BookingStrip({ config }) {
  const [form, setForm] = useState({
    checkIn: "",
    checkOut: "",
    guests: config.bookingOptions.guests[1],
    roomType: config.bookingOptions.roomTypes[0],
  });
  const [error, setError] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.checkIn || !form.checkOut) {
      setError("Choose your check-in and check-out dates.");
      return;
    }

    if (form.checkOut <= form.checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }

    window.open(toWhatsAppUrl(config, form), "_blank", "noopener,noreferrer");
  }

  return (
    <section className="booking-section" id="booking" aria-label="Booking enquiry">
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          <span>Check-in</span>
          <input type="date" name="checkIn" value={form.checkIn} onChange={updateField} />
        </label>
        <label>
          <span>Check-out</span>
          <input type="date" name="checkOut" value={form.checkOut} onChange={updateField} />
        </label>
        <label>
          <span>Guests</span>
          <select name="guests" value={form.guests} onChange={updateField}>
            {config.bookingOptions.guests.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label>
          <span>Room</span>
          <select name="roomType" value={form.roomType} onChange={updateField}>
            {config.bookingOptions.roomTypes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <button className="button button-dark" type="submit">
          Check availability
        </button>
        {error ? <p className="form-status" role="alert">{error}</p> : null}
      </form>
    </section>
  );
}

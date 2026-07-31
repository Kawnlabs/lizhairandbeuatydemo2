"use client";

import { useState, useEffect } from "react";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import { site } from "@/lib/site";

/* Service names match Liz's public Google Maps listing and storefront. */
const treatments = [
  { id: "braids", name: "Box Braids / Twists", price: "Quote", duration: "By consultation" },
  { id: "cornrows", name: "Cornrows / Canerows", price: "Quote", duration: "By consultation" },
  { id: "french-curls", name: "French Curl Braids", price: "Quote", duration: "By consultation" },
  { id: "weave", name: "Weave-on / Tracks", price: "Quote", duration: "By consultation" },
  { id: "wigs", name: "Customised Wig Styling", price: "Quote", duration: "By consultation" },
  { id: "kids", name: "Kids' Plaits / Twists", price: "Quote", duration: "By consultation" },
];

const timeSlots = ["09:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"service" | "datetime" | "details" | "success">("service");
  const [selectedService, setSelectedService] = useState(treatments[0]);
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [selectedTime, setSelectedTime] = useState(timeSlots[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    window.addEventListener("open-booking-modal", handleOpen);
    return () => window.removeEventListener("open-booking-modal", handleOpen);
  }, []);

  // Same lock as the drawer, so the page can't scroll under the modal.
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") resetModal();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = "LZ-" + Math.floor(1000 + Math.random() * 9000);
    setBookingRef(ref);
    setStep("success");
  };

  const resetModal = () => {
    setOpen(false);
    setStep("service");
  };

  if (!open) return null;

  return (
    <div
      className="book-modal-backdrop"
      onClick={resetModal}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "rgba(36, 16, 25, 0.75)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        display: "grid",
        placeItems: "center",
        padding: "16px",
      }}
    >
      <div
        className="book-modal"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "540px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "var(--card)",
          color: "var(--ink)",
          borderRadius: "var(--r3)",
          border: "1px solid var(--line-2)",
          boxShadow: "var(--sh3)",
          position: "relative",
          animation: "modalFadeIn 0.3s cubic-bezier(0.33,0.72,0.28,1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid var(--line)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "var(--blush)",
          }}
        >
          <div>
            <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--coral)" }}>
              {site.name} · Appointment Request
            </span>
            <h3 style={{ margin: 0, fontSize: "1.25rem", fontFamily: "var(--font-display)" }}>
              {step === "success" ? "Send Your Request" : "Request an appointment"}
            </h3>
          </div>
          <button
            onClick={resetModal}
            aria-label="Close modal"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              border: "1px solid var(--line)",
              background: "var(--card)",
              color: "var(--ink)",
              fontSize: "1.2rem",
              display: "grid",
              placeItems: "center",
            }}
          >
            ✕
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: "24px" }}>
          {step === "service" && (
            <div>
              <p style={{ fontSize: "0.92rem", color: "var(--ink-2)", marginBottom: "16px" }}>
                Select a style with Liz at 81 Amhurst Road:
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {treatments.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedService(t)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "14px 18px",
                      borderRadius: "var(--r1)",
                      border: selectedService.id === t.id ? "2px solid var(--coral)" : "1px solid var(--line)",
                      background: selectedService.id === t.id ? "var(--blush)" : "var(--card)",
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.98rem" }}>{t.name}</div>
                      <div style={{ fontSize: "0.82rem", color: "var(--ink-2)" }}>Duration: {t.duration}</div>
                    </div>
                    <span style={{ fontWeight: 800, color: "var(--coral)", fontSize: "1.05rem" }}>{t.price}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setStep("datetime")}
                className="btn"
                style={{ width: "100%", marginTop: "20px", justifyContent: "center" }}
              >
                Continue to Date & Time →
              </button>
            </div>
          )}

          {step === "datetime" && (
            <div>
              <div style={{ marginBottom: "16px" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--ink-2)" }}>Selected Service:</span>
                <div style={{ fontWeight: 800, color: "var(--coral)" }}>{selectedService.name} ({selectedService.price})</div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, marginBottom: "6px" }}>
                  Select Date:
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px 14px",
                    borderRadius: "var(--r1)",
                    border: "1px solid var(--line-2)",
                    background: "var(--sand)",
                    color: "var(--ink)",
                    fontFamily: "inherit",
                    fontSize: "16px",
                  }}
                />
              </div>

              <div style={{ marginBottom: "20px" }}>
                <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, marginBottom: "8px" }}>
                  Available Time Slots:
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      style={{
                        padding: "8px 14px",
                        borderRadius: "var(--pill)",
                        border: selectedTime === time ? "2px solid var(--coral)" : "1px solid var(--line-2)",
                        background: selectedTime === time ? "var(--coral)" : "var(--card)",
                        color: selectedTime === time ? "#fff" : "var(--ink)",
                        fontWeight: 700,
                        fontSize: "0.88rem",
                      }}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => setStep("service")}
                  className="btn-quiet"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep("details")}
                  className="btn"
                  style={{ flex: 2, justifyContent: "center" }}
                >
                  Next Step →
                </button>
              </div>
            </div>
          )}

          {step === "details" && (
            <form onSubmit={handleBook}>
              <div style={{ marginBottom: "16px", padding: "12px 16px", background: "var(--blush)", borderRadius: "var(--r1)" }}>
                <div style={{ fontSize: "0.82rem", color: "var(--ink-2)" }}>Booking Details:</div>
                <div style={{ fontWeight: 700 }}>{selectedService.name}</div>
                <div style={{ fontSize: "0.88rem", color: "var(--coral)", fontWeight: 700 }}>
                  {selectedDate} at {selectedTime}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "20px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "4px" }}>
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "var(--r1)",
                      border: "1px solid var(--line-2)",
                      background: "var(--sand)",
                      color: "var(--ink)",
                      fontSize: "16px",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "4px" }}>
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="07700 900000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "var(--r1)",
                      border: "1px solid var(--line-2)",
                      background: "var(--sand)",
                      color: "var(--ink)",
                      fontSize: "16px",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: "4px" }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "var(--r1)",
                      border: "1px solid var(--line-2)",
                      background: "var(--sand)",
                      color: "var(--ink)",
                      fontSize: "16px",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setStep("datetime")}
                  className="btn-quiet"
                  style={{ flex: 1, justifyContent: "center" }}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="btn"
                  style={{ flex: 2, justifyContent: "center" }}
                >
                  Prepare WhatsApp Request →
                </button>
              </div>
            </form>
          )}

          {step === "success" && (
            <div style={{ textAlign: "center", padding: "10px 0" }}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: "var(--coral)",
                  color: "#fff",
                  fontSize: "1.8rem",
                  display: "grid",
                  placeItems: "center",
                  margin: "0 auto 16px",
                }}
              >
                ✓
              </div>
              <h3 style={{ fontSize: "1.4rem", fontFamily: "var(--font-display)", marginBottom: "8px" }}>
                Your request is ready
              </h3>
              <p style={{ color: "var(--ink-2)", fontSize: "0.92rem", marginBottom: "20px" }}>
                Thank you, <b>{name}</b>. Send it to Liz on WhatsApp — your appointment is confirmed once she replies.
              </p>

              <div
                style={{
                  padding: "16px",
                  borderRadius: "var(--r2)",
                  background: "var(--sand)",
                  border: "1px solid var(--line)",
                  textAlign: "left",
                  marginBottom: "24px",
                }}
              >
                <div style={{ fontSize: "0.8rem", color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  Request ref: {bookingRef}
                </div>
                <div style={{ fontWeight: 800, fontSize: "1.05rem", color: "var(--ink)", marginTop: "4px" }}>
                  {selectedService.name}
                </div>
                <div style={{ color: "var(--coral)", fontWeight: 700, marginTop: "2px" }}>
                  {selectedDate} at {selectedTime}
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--ink-2)", marginTop: "8px" }}>
                  📍 {site.address.line1}, {site.address.line2}
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
                <a
                  href={`https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(`Hi Liz, my name is ${name}. I'd like to request ${selectedService.name} on ${selectedDate} at ${selectedTime}. My phone number is ${phone} and my email is ${email}. Request ref: ${bookingRef}.`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                  style={{ justifyContent: "center", flex: 1 }}
                >
                  WhatsApp Liz
                </a>
                <button onClick={resetModal} className="btn-quiet" style={{ flex: 1, justifyContent: "center" }}>
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

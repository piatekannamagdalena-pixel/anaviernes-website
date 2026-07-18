"use client";

import { FormEvent, useState } from "react";

const CONTACT_EMAIL = "anaviernesstudio@gmail.com";
const initialState = { name: "", email: "", service: "", room: "", message: "" };

export default function EnquiryForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(`Interior design enquiry from ${form.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Service: ${form.service || "Not selected"}`,
        `Room: ${form.room || "Not selected"}`,
        "",
        "Project details:",
        form.message,
      ].join("\n")
    );

    setStatus("Your email application is opening with the enquiry pre-filled.");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={submit} className="form-shell">
      <div className="form-grid">
        <label>
          Your name
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
        </label>
        <label>
          Email
          <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
        </label>
        <label>
          Which service interests you?
          <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
            <option value="">I’m not sure yet</option>
            <option>Home Clarity Call</option>
            <option>Room Refresh</option>
            <option>Interior Metamorphosis</option>
            <option>Metamorphosis Plus</option>
            <option>Shopping Consultation</option>
            <option>Layout Only</option>
          </select>
        </label>
        <label>
          Which space would you like to transform?
          <select value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })}>
            <option value="">Select a room</option>
            <option>Living room</option>
            <option>Bedroom</option>
            <option>Kitchen</option>
            <option>Dining room</option>
            <option>Home office</option>
            <option>Whole apartment</option>
            <option>Other</option>
          </select>
        </label>
      </div>
      <label className="full-field">
        Tell me about the space
        <textarea required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="What do you like? What isn’t working? How would you like the room to feel?" />
      </label>
      <button className="button" type="submit">Send my project</button>
      <p className="form-status" aria-live="polite">{status}</p>
    </form>
  );
}

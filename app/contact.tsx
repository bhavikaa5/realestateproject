"use client";
import { useState } from "react";
export default function Contact() {
  const [status, set] = useState("");
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        set("Sending…");
        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
          });
          if (response.status === 422) {
            set("Check your name, email, phone and message length.");
            return;
          }
          if (response.status !== 201) throw Error();
          form.reset();
          set("Thank you. Your enquiry has been saved.");
        } catch {
          set("Unable to save your enquiry. Please try again later.");
        }
      }}
      className="mx-auto grid max-w-4xl gap-6 rounded-2xl bg-white p-6 shadow-xl md:grid-cols-2 md:p-12"
    >
      <div className="grid gap-4">
        <label>
          Name
          <input
            required
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            placeholder="Enter your name"
          />
        </label>
        <label>
          Phone
          <input
            required
            name="phone"
            type="tel"
            autoComplete="tel"
            pattern="[+]?[0-9]{7,15}"
            placeholder="Enter your Number"
          />
        </label>
        <label>
          Email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="Enter your email"
          />
        </label>
      </div>
      <label className="flex flex-col">
        Message
        <textarea
          name="message"
          required
          minLength={5}
          maxLength={2000}
          className="min-h-36 flex-1"
          placeholder="Enter your Message."
        />
      </label>
      <div className="text-center md:col-span-2">
        <button disabled={status === "Sending…"} className="cta">
          Get started
        </button>
        <p role="status" className="mt-3">
          {status}
        </p>
      </div>
    </form>
  );
}

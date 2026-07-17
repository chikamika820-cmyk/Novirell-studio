"use client";

import { useState, type FormEvent } from "react";
import { treatments } from "@/lib/services";
import { site } from "@/lib/site";

const fieldClasses =
  "w-full rounded-xl border border-line bg-card px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-wine";

/**
 * The site has no backend by design: submitting composes an email in the
 * visitor's mail client with the booking request pre-filled.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [treatment, setTreatment] = useState(treatments[0].name);
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Terminanfrage — ${treatment}`;
    const body = [
      `Name: ${name}`,
      `Behandlung: ${treatment}`,
      `Wunschtermin: ${preferredDate || "flexibel"}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-muted">
            Dein Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClasses}
            placeholder="Mia Beispiel"
          />
        </div>
        <div>
          <label htmlFor="preferred-date" className="mb-2 block text-sm text-muted">
            Wunschtermin
          </label>
          <input
            id="preferred-date"
            name="preferred-date"
            value={preferredDate}
            onChange={(event) => setPreferredDate(event.target.value)}
            className={fieldClasses}
            placeholder="z. B. Freitag nachmittags"
          />
        </div>
      </div>

      <div>
        <label htmlFor="treatment" className="mb-2 block text-sm text-muted">
          Behandlung
        </label>
        <select
          id="treatment"
          name="treatment"
          value={treatment}
          onChange={(event) => setTreatment(event.target.value)}
          className={fieldClasses}
        >
          {treatments.map((option) => (
            <option key={option.number} value={option.name}>
              {option.name} · {option.price}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-muted">
          Deine Nachricht
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={fieldClasses}
          placeholder="Erzähl uns kurz, welcher Look dir vorschwebt — oder stell deine Fragen."
        />
      </div>

      <button
        type="submit"
        className="rounded-full bg-wine px-8 py-3 font-medium text-cream transition-colors hover:bg-wine-deep"
      >
        Anfrage senden
      </button>
      <p className="text-sm text-muted">
        Beim Absenden öffnet sich dein E-Mail-Programm mit allen Angaben
        vorausgefüllt — es wird nichts gespeichert oder anderweitig versendet.
      </p>
    </form>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

const budgets = ["Under €10k", "€10k – €25k", "€25k – €50k", "€50k+"];

const fieldClasses =
  "w-full rounded-md border border-line bg-raised px-4 py-3 text-ivory placeholder:text-muted/70 transition-colors focus:border-brass";

/**
 * The site has no backend by design: submitting composes an email in the
 * visitor's mail client with the form contents pre-filled.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [budget, setBudget] = useState(budgets[1]);
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `Project inquiry — ${company || name}`;
    const body = [
      `Name: ${name}`,
      `Company: ${company}`,
      `Budget: ${budget}`,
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
            Your name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClasses}
            placeholder="Ada Lindgren"
          />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-sm text-muted">
            Company
          </label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            className={fieldClasses}
            placeholder="Lindgren & Co."
          />
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="mb-2 block text-sm text-muted">
          Budget
        </label>
        <select
          id="budget"
          name="budget"
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
          className={fieldClasses}
        >
          {budgets.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-muted">
          About the project
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={fieldClasses}
          placeholder="What are you building, and what should it achieve?"
        />
      </div>

      <button
        type="submit"
        className="rounded-full bg-ivory px-8 py-3 font-medium text-ink transition-colors hover:bg-brass"
      >
        Compose email
      </button>
      <p className="text-sm text-muted">
        Submitting opens your mail client with everything pre-filled — nothing
        is stored or sent anywhere else.
      </p>
    </form>
  );
}

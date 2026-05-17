"use client";

import { useState, FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import { joinClassOptions } from "@/content/classes";

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const selectedClass = String(formData.get("class") || "");
    const notes = String(formData.get("notes") || "").trim();

    const nextErrors: Record<string, string> = {};

    if (!name || name.length < 2)
      nextErrors.name = "Please enter your full name.";

    if (!email || !email.includes("@"))
      nextErrors.email = "Please enter a valid email.";

    if (!selectedClass)
      nextErrors.class = "Please select a preferred class.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    const { error } = await supabase.from("join_requests").insert([
      {
        name,
        email,
        phone,
        class: selectedClass,
        notes,
      },
    ]);

    setLoading(false);

    if (error) {
      alert("Something went wrong: " + error.message);
      return;
    }

    setSubmitted(true);
    form.reset();
  }

  return (
    <main className="flex-grow pt-24 pb-section-padding px-gutter">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-stack-lg">
          <h1 className="font-display-xl text-display-xl text-inverse-surface mb-4">
            Embark on Your Spiritual Journey
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Share your interest and we will reach out with next steps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-stack-md">
          <div className="lg:col-span-7">
            <div className="tonal-layer p-6 md:p-stack-lg rounded-xl">
              <h2 className="font-headline-md text-headline-md text-primary mb-stack-sm">
                Class Interest
              </h2>

              {submitted && (
                <div className="mb-6 p-4 rounded-xl bg-secondary-container/30 border border-secondary-container text-on-secondary-container text-sm">
                  Interest recorded — we will contact you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* NAME */}
                <div className="space-y-2">
                  <label htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    className="w-full p-4 border rounded-lg"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm">{errors.name}</p>
                  )}
                </div>

                {/* EMAIL */}
                <div className="space-y-2">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    className="w-full p-4 border rounded-lg"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm">{errors.email}</p>
                  )}
                </div>

                {/* PHONE */}
                <div className="space-y-2">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    name="phone"
                    className="w-full p-4 border rounded-lg"
                  />
                </div>

                {/* CLASS */}
                <div className="space-y-2">
                  <label htmlFor="class">Preferred Class</label>
                  <select id="class" name="class" className="w-full p-4 border rounded-lg">
                    <option value="">Select</option>
                    {joinClassOptions.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  {errors.class && (
                    <p className="text-red-500 text-sm">{errors.class}</p>
                  )}
                </div>

                {/* NOTES */}
                <div className="space-y-2">
                  <label htmlFor="notes">Notes</label>
                  <textarea
                    id="notes"
                    name="notes"
                    className="w-full p-4 border rounded-lg"
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-black text-white py-4 rounded-full"
                >
                  {loading ? "Submitting..." : "Send Interest"}
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT SIDE INFO (unchanged UI idea) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 border rounded-xl">
              <h3>What happens next</h3>
              <p>We will contact you within a few days.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
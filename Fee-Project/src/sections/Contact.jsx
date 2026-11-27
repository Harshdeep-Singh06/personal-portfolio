import { useState } from "react";
import {
  Mail,
  MapPin,
  ArrowUpRight,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  function handleChange(event) {
    console.log(formData);
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setStatus({
      type: "",
      message: "",
    });
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message =
        "Your message must contain at least 10 characters.";
    }

    return newErrors;
  }

  function handleSubmit(event) {

    event.preventDefault();

    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);

      setStatus({
        type: "error",
        message: "Please correct the errors below.",
      });

      return;
    }

    setErrors({});

    setStatus({
      type: "success",
      message:
        "Form validated successfully! This demo does not send emails yet.",
    });

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-400/10";

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-80 w-80 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-violet-400">
            Get in touch
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let's start a{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              conversation.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
            Have a project idea, an opportunity, or just want
            to connect? Send me a message.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Contact Information */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-950 p-7 sm:p-9 lg:col-span-2">
            <h3 className="text-2xl font-bold text-white">
              Contact information
            </h3>

            <p className="mt-3 text-sm leading-7 text-zinc-400">
              I'm always happy to connect with people who
              enjoy technology, design, and building things.
            </p>

            {/* Email */}
            <a
              href="mailto:your.email@example.com"
              className="group mt-9 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-violet-400/30"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                <Mail size={22} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-zinc-500">Email</p>

                <p className="mt-1 break-all text-sm font-medium text-white">
                  Shekhar1389@gmail.com
                </p>
              </div>

              <ArrowUpRight
                size={17}
                className="ml-auto shrink-0 text-zinc-500 transition group-hover:text-violet-300"
              />
            </a>

            {/* Location */}
            <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300">
                <MapPin size={22} />
              </div>

              <div>
                <p className="text-xs text-zinc-500">Location</p>

                <p className="mt-1 text-sm font-medium text-white">
                  India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 border-t border-white/10 pt-7">
              <p className="text-sm font-medium text-zinc-300">
                Connect with me
              </p>

              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-sm font-bold text-zinc-400 transition hover:border-violet-400/40 hover:text-white"
                >
                  GH
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-sm font-bold text-zinc-400 transition hover:border-violet-400/40 hover:text-white"
                >
                  in
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-white/10 bg-zinc-900/40 p-6 sm:p-9 lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-zinc-300"
                  >
                    Your name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={
                      errors.name ? "name-error" : undefined
                    }
                    className={inputClass}
                  />

                  {errors.name && (
                    <p
                      id="name-error"
                      className="mt-2 text-xs text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-zinc-300"
                  >
                    Email address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "email-error" : undefined
                    }
                    className={inputClass}
                  />

                  {errors.email && (
                    <p
                      id="email-error"
                      className="mt-2 text-xs text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-6">
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                  className={inputClass}
                />

                {errors.subject && (
                  <p
                    id="subject-error"
                    className="mt-2 text-xs text-red-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-6">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-zinc-300"
                >
                  Your message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me a little about your idea..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  className={`${inputClass} resize-y`}
                />

                {errors.message && (
                  <p
                    id="message-error"
                    className="mt-2 text-xs text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Message */}
              {status.message && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    status.type === "success"
                      ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-300"
                      : "border-red-400/20 bg-red-400/5 text-red-300"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle size={19} className="shrink-0" />
                  ) : (
                    <AlertCircle size={19} className="shrink-0" />
                  )}

                  <p>{status.message}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300 sm:w-auto"
              >
                Validate & Send
                <Send size={17} />
              </button>

              <p className="mt-4 text-xs leading-6 text-zinc-500">
                This form validates your information in the browser.
                It does not send an email yet.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
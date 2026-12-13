"use client";

import { useCallback, useState } from "react";
import AeroButton from "./AeroButton";
import FormField from "./FormField";
import GlassCard from "./GlassCard";
import { site } from "@/data/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emptyForm = { name: "", email: "", message: "" };

// Checks the form and returns one error message for each invalid field
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email, like name@example.com.";
  }
  if (!values.message.trim()) errors.message = "Please write a message.";
  return errors;
}

// Contact form with controlled inputs, validation, and success / error messages
export default function ContactForm() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | success | error

  // One handler for all inputs: the input's name matches the key in `values`
  const handleChange = useCallback((event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus("idle");
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    const foundErrors = validate(values);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("success");

    // Open the visitor's email app with the message already filled in
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`);
    const body = encodeURIComponent(
      `${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setValues(emptyForm);
  }

  return (
    <GlassCard className="p-6">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <FormField
          id="name"
          label="Your name"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Juan Dela Cruz"
        />
        <FormField
          id="email"
          label="Your email"
          type="email"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="name@example.com"
        />
        <FormField
          id="message"
          label="Message"
          multiline
          value={values.message}
          onChange={handleChange}
          error={errors.message}
          placeholder="Write your message here..."
        />

        <AeroButton type="submit">Send message</AeroButton>

        <div aria-live="polite" className="min-h-6 text-sm font-semibold">
          {status === "success" && (
            <p className="text-emerald-800 dark:text-emerald-300">
              Thanks! Your email app should open with your message ready to send.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-700 dark:text-red-300">
              Please fix the highlighted fields and try again.
            </p>
          )}
        </div>
      </form>
    </GlassCard>
  );
}

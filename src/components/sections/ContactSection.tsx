/**
 * Contact Section Component
 * Displays contact form and methods
 */

"use client";

import { useState, FormEvent } from "react";
import { contactContent, formPlaceholders } from "@/lib/content/contact";
import type { ContactFormData } from "@/types";

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Failed to submit form:", error);
      setSubmitStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id='contact' className='py-20'>
      <div className='container mx-auto px-6'>
        <div className='max-w-2xl mx-auto'>
          {/* Header */}
          <div className='text-center mb-12'>
            <h2 className='text-4xl font-bold mb-6'>{contactContent.title}</h2>
            <p className='text-lg text-muted-foreground leading-relaxed'>
              {contactContent.description}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Name */}
            <div>
              <label htmlFor='name' className='block text-sm font-medium mb-2'>
                Name
              </label>
              <input
                type='text'
                id='name'
                name='name'
                placeholder={formPlaceholders.name}
                value={formData.name}
                onChange={handleChange}
                required
                className='w-full px-4 py-2 rounded-lg border border-primary/20 bg-background focus:outline-none focus:border-primary transition-colors'
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor='email' className='block text-sm font-medium mb-2'>
                Email
              </label>
              <input
                type='email'
                id='email'
                name='email'
                placeholder={formPlaceholders.email}
                value={formData.email}
                onChange={handleChange}
                required
                className='w-full px-4 py-2 rounded-lg border border-primary/20 bg-background focus:outline-none focus:border-primary transition-colors'
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor='message'
                className='block text-sm font-medium mb-2'>
                Message
              </label>
              <textarea
                id='message'
                name='message'
                placeholder={formPlaceholders.message}
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className='w-full px-4 py-2 rounded-lg border border-primary/20 bg-background focus:outline-none focus:border-primary transition-colors resize-none'
              />
            </div>

            {/* Submit Button */}
            <button
              type='submit'
              disabled={isLoading}
              className='w-full px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity'>
              {isLoading ? "Sending..." : "Send Message"}
            </button>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div className='p-4 bg-green-50 border border-green-200 rounded-lg text-green-700'>
                ✅ Message sent! I'll get back to you soon.
              </div>
            )}
            {submitStatus === "error" && (
              <div className='p-4 bg-red-50 border border-red-200 rounded-lg text-red-700'>
                ❌ Failed to send message. Please try again.
              </div>
            )}
          </form>

          {/* Contact Info */}
          <div className='mt-12 border-t border-primary/10 pt-12'>
            <h3 className='text-xl font-semibold mb-6'>
              Or reach out directly:
            </h3>
            <div className='space-y-4'>
              <a
                href={`mailto:${contactContent.email}`}
                className='flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors'>
                <span className='text-2xl'>📧</span>
                <span>{contactContent.email}</span>
              </a>
              <div className='flex items-center gap-4'>
                <span className='text-2xl'>🔗</span>
                <div className='flex gap-4'>
                  {contactContent.socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='text-primary hover:underline font-medium'>
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";
import { submitContactForm } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Yuvaraj Pattabi" },
      { name: "description", content: "Contact Yuvaraj Pattabi about senior software engineering, AI systems, platform architecture, and collaboration." },
      { property: "og:title", content: "Contact — Yuvaraj Pattabi" },
      { property: "og:description", content: "Start a conversation about software, AI infrastructure, or engineering leadership." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submissionError, setSubmissionError] = useState(false);
  const submit = useServerFn(submitContactForm);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: () => {
      setSubmitted(true);
      setSubmissionError(false);
      formRef.current?.reset();
    },
    onError: () => {
      setSubmitted(false);
      setSubmissionError(true);
    },
  });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(false);
    setSubmissionError(false);
    const values = new FormData(event.currentTarget);
    mutation.mutate({
      data: {
        name: String(values.get("name") ?? ""),
        email: String(values.get("email") ?? ""),
        subject: String(values.get("subject") ?? ""),
        message: String(values.get("message") ?? ""),
        website: String(values.get("website") ?? ""),
      },
    });
  };

  return (
    <main className="page-wrap page-content contact-page">
      <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Contact</span></div>
      <section className="page-intro contact-intro"><p className="eyebrow">CONTACT · START A CONVERSATION</p><h1>Have a system<br /><span>worth building?</span></h1><p>Tell me what you’re working on, what needs to change, or what role you’re hiring for.</p></section>
      <div className="contact-layout">
        <aside className="contact-aside"><div className="contact-aside-heading"><span className="eyebrow">DIRECT CONTACT</span><span className="contact-signal"><span className="status-dot" /> Open to conversations</span></div><a className="contact-channel" href="mailto:yuva.devlab@gmail.com"><span className="contact-channel-icon"><Mail size={18} /></span><span><small>EMAIL</small><strong>yuva.devlab@gmail.com</strong></span><ArrowUpRight size={16} /></a><a className="contact-channel" href="https://github.com/yuvadevlab" target="_blank" rel="noreferrer"><span className="contact-channel-icon"><Github size={18} /></span><span><small>GITHUB</small><strong>github.com/yuvadevlab</strong></span><ArrowUpRight size={16} /></a><div className="contact-channel contact-channel-unavailable"><span className="contact-channel-icon"><Linkedin size={18} /></span><span><small>LINKEDIN</small><strong>Profile link needed</strong></span></div><div className="availability-card"><span className="availability-mark">/</span><div><strong>Open to senior engineering roles</strong><p>Software engineering, full-stack platforms, AI systems, and infrastructure.</p></div></div><p className="contact-aside-note">Prefer a direct note? Email is open as an alternative to the form.</p></aside>

        <section className="contact-form-panel" aria-labelledby="contact-form-title"><div className="form-heading"><div><span className="eyebrow">SEND A NOTE</span><h2 id="contact-form-title">What’s on your mind?</h2></div><span className="form-mark"><Send size={17} /></span></div><form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row"><label className="form-field"><span>Name</span><input name="name" type="text" autoComplete="name" maxLength={100} placeholder="Your name" required /></label><label className="form-field"><span>Email</span><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required /></label></div>
          <label className="form-field"><span>Subject / role</span><input name="subject" type="text" maxLength={160} placeholder="Role, project, or question" required /></label>
          <label className="form-field"><span>Message</span><textarea name="message" rows={6} maxLength={8000} placeholder="A little context helps me give you a useful reply." required /></label>
          <label className="honeypot" aria-hidden="true">Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          <div className="form-submit-row"><p className="form-privacy-note">Your message is stored privately so it can be followed up.</p><button className="button button-primary form-submit" type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Sending…" : submitted ? "Send another" : "Send message"}<ArrowRight size={16} /></button></div>
          <p className={`form-feedback${submitted ? " feedback-success" : ""}`} role="status" aria-live="polite">{submitted ? "Message received. Thank you for reaching out." : submissionError ? "Your message could not be saved. Please try again, or email directly." : ""}</p>
        </form></section>
      </div>
      <div className="contact-back"><Link to="/projects" className="text-link">Explore projects <ArrowRight size={15} /></Link></div>
    </main>
  );
}
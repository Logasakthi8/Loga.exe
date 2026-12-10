import { useState } from "react";
import { useLocation } from "react-router-dom";
import { sendInquiry } from "../services/api.js";

export default function Contact() {
  const { state } = useLocation();
  const [f, setF] = useState({ name: "", email: "", category: "Web application", budget: "", description: state?.description || "" });
  const [status, setStatus] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setStatus("Sending…");
    try { await sendInquiry(f); setStatus("✓ Sent! I'll get back to you soon."); }
    catch (err) { setStatus("⚠ " + err.message); }
  }
  return (
    <section>
      <h2>Start a Project</h2>
      <form onSubmit={submit} className="form">
        <input placeholder="Your name" value={f.name} onChange={set("name")} required />
        <input type="email" placeholder="Email" value={f.email} onChange={set("email")} required />
        <select value={f.category} onChange={set("category")}>
          {[
  "Web application",
  "AI application",
  "Backend / API",
  "Dashboard",
  "Full Stack Mentorship",
  "AI/ML Mentorship",
  "Programming Training",
  "Other"
].map((c) => (
  <option key={c} value={c}>{c}</option>
))}
        </select>
        <input placeholder="Budget range (optional)" value={f.budget} onChange={set("budget")} />
        <textarea rows={6} placeholder="Describe your project" value={f.description} onChange={set("description")} required />
        <button className="btn">Send Inquiry</button>
        {status && <p>{status}</p>}
      </form>
    </section>
  );
}


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyze } from "../services/api.js";

const example =
  "I run a small clothing business. I want an e-commerce website where customers can browse products, place orders and track deliveries.";

export default function SimulationLab() {
  const [req, setReq] = useState(example);
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const nav = useNavigate();

  async function run() {
    if (!req.trim()) {
      setErr("Please describe your project first.");
      return;
    }

    setBusy(true);
    setErr("");
    setRes(null);

    try {
      const data = await analyze(req.trim());

      if (!data || typeof data !== "object") {
        throw new Error("Invalid response received from AI model.");
      }

      setRes(data);
    } catch (e) {
      setErr(e.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function discuss() {
    const summary = `
Project Description:
${req}

Project Type:
${res?.project_type || "Not specified"}

Understanding:
${res?.understanding || "Not specified"}

Objective:
${res?.objective || "Not specified"}

Candidate Fit:
${res?.candidate_fit || "Not specified"}

AI Generated Proposal:
${res?.response || "Not specified"}

Approach:
${(res?.approach || []).join("\n")}

Deliverables:
${(res?.deliverables || []).join("\n")}

Timeline:
${res?.timeline || "Not specified"}
`;

    nav("/contact", {
      state: { description: summary.trim() },
    });
  }

  return (
    <section className="simulation-lab">
      <div className="simulation-header">
        <span className="eyebrow">AI PROJECT ANALYZER</span>
        <h2>Simulation Lab</h2>
        <p className="muted">
          Describe any project, service or learning requirement.
          AI will understand your request and generate a relevant response.
        </p>
      </div>

      <div className="simulation-input card">
        <label htmlFor="project-description">
          Describe your requirement
        </label>

        <textarea
          id="project-description"
          rows={6}
          value={req}
          maxLength={10000}
          placeholder="Describe the client's project, problem, goals or requirements..."
          onChange={(e) => {
            setReq(e.target.value);
            setErr("");
          }}
        />

        <div className="input-footer">
          <span className="muted">
            {req.length}/10000 characters
          </span>

          <button
            className="btn"
            onClick={run}
            disabled={busy || !req.trim()}
          >
            {busy ? "Analyzing..." : "Launch Simulation"}
          </button>
        </div>
      </div>

      {busy && (
        <div className="card simulation-loading">
          <div className="loader" />
          <h3>Understanding your request...</h3>
          <p className="muted">
            Identifying the requirements and generating a suitable response.
          </p>
        </div>
      )}

      {err && (
        <div className="error" role="alert">
          {err}
        </div>
      )}

      {res && (
        <div className="simulation-results">

          <div className="result-heading">
            <span className="eyebrow">ANALYSIS COMPLETE</span>
            <h3>{res.title || "Your Project Analysis"}</h3>
            <p className="muted">
              Detected category: {res.project_type || "General"}
            </p>
          </div>

          <div className="card">
            <span className="step-label">01 / UNDERSTANDING</span>
            <h3>What the Client Needs</h3>
            <p>{res.understanding || "Not specified"}</p>

            {res.objective && (
              <p>
                <b>Objective:</b> {res.objective}
              </p>
            )}
          </div>

          {res.candidate_fit && (
            <div className="card">
              <span className="step-label">02 / CANDIDATE FIT</span>
              <h3>Why Loga?</h3>
              <p>{res.candidate_fit}</p>
            </div>
          )}

          {res.response && (
            <div className="card">
              <span className="step-label">03 / GENERATED RESPONSE</span>
              <h3>Personalized Proposal</h3>
              <p style={{ whiteSpace: "pre-wrap" }}>
                {res.response}
              </p>

              <button
                className="btn"
                onClick={() => navigator.clipboard.writeText(res.response)}
              >
                Copy Proposal
              </button>
            </div>
          )}

          {Array.isArray(res.sections) && res.sections.length > 0 && (
            <div className="dynamic-sections">
              {res.sections.map((section, index) => (
                <div className="card" key={`${section.title}-${index}`}>
                  <span className="step-label">
                    {String(index + 4).padStart(2, "0")} / DETAILS
                  </span>
                  <h3>{section.title}</h3>
                  <p style={{ whiteSpace: "pre-wrap" }}>
                    {section.content}
                  </p>
                </div>
              ))}
            </div>
          )}

          {Array.isArray(res.approach) && res.approach.length > 0 && (
            <div className="card">
              <span className="step-label">APPROACH</span>
              <h3>How I Would Approach It</h3>
              <ol>
                {res.approach.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>
          )}

          {Array.isArray(res.deliverables) && res.deliverables.length > 0 && (
            <div className="card">
              <span className="step-label">DELIVERABLES</span>
              <h3>Expected Outcomes</h3>
              <ul>
                {res.deliverables.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {res.timeline && (
            <div className="card">
              <span className="step-label">TIMELINE</span>
              <h3>Suggested Timeline</h3>
              <p>{res.timeline}</p>
            </div>
          )}

          {Array.isArray(res.clarifying_questions) &&
            res.clarifying_questions.length > 0 && (
              <div className="card">
                <span className="step-label">CLARIFICATION</span>
                <h3>Questions to Discuss</h3>
                <ul>
                  {res.clarifying_questions.map((question, i) => (
                    <li key={i}>{question}</li>
                  ))}
                </ul>
              </div>
            )}

          <div className="result-footer">
            <p className="muted">
              AI-generated suggestions are preliminary. Review the proposal
              before sharing it with a client.
            </p>

            <button className="btn" onClick={discuss}>
              Discuss This Project →
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

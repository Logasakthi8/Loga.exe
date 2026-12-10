
import { useState, useRef, useEffect } from "react";
import { chat } from "../services/api.js";

const suggestions = [
  "Tell me about your full-stack development skills",
  "What projects have you worked on?",
  "Tell me about your teaching experience",
  "How can you help with AI/ML projects?",
];

const welcomeMessage = {
  role: "ai",
  text: "Hi! I'm Loga's AI Twin. 👋\n\nI can help you understand Loga's technical skills, projects, teaching experience and development capabilities.\n\nYou can also describe your project requirements to explore how Loga could help.",
  time: new Date(),
};

export default function AITwin() {
  const [msgs, setMsgs] = useState([welcomeMessage]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const end = useRef(null);
  const inputRef = useRef(null);
  const busyRef = useRef(false);

  useEffect(() => {
    end.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [msgs, busy]);

  async function send(text) {
    const q = (text ?? input).trim();

    if (!q || busyRef.current) return;

    if (q.length > 500) return;

    busyRef.current = true;
    setBusy(true);
    setInput("");

    const userMessage = {
      role: "user",
      text: q,
      time: new Date(),
    };

    setMsgs((previous) => [
      ...previous,
      userMessage,
    ]);

    try {
      const result = await chat(q);

      if (!result || typeof result.answer !== "string") {
        throw new Error(
          "The AI assistant returned an invalid response."
        );
      }

      setMsgs((previous) => [
        ...previous,
        {
          role: "ai",
          text: result.answer,
          sources: Array.isArray(result.sources)
            ? result.sources
            : [],
          time: new Date(),
        },
      ]);

    } catch (error) {
      console.error("AI Twin Error:", error);

      setMsgs((previous) => [
        ...previous,
        {
          role: "ai",
          text:
            "I couldn't connect to the AI assistant right now.\n\nPlease try again in a moment. If the issue continues, you can contact Loga directly.",
          time: new Date(),
          error: true,
        },
      ]);

    } finally {
      busyRef.current = false;
      setBusy(false);

      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }

  function clearChat() {
    if (busyRef.current) return;

    setMsgs([
      {
        ...welcomeMessage,
        time: new Date(),
      },
    ]);

    setInput("");
    setCopiedIndex(null);
  }

  async function copyMessage(text, index) {
    try {
      await navigator.clipboard.writeText(text);

      setCopiedIndex(index);

      setTimeout(() => {
        setCopiedIndex((current) =>
          current === index ? null : current
        );
      }, 1800);

    } catch (error) {
      console.error("Unable to copy response:", error);
    }
  }

  function formatTime(date) {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function handleInputChange(e) {
    setInput(e.target.value);

    const textarea = e.target;

    textarea.style.height = "auto";

    textarea.style.height =
      Math.min(textarea.scrollHeight, 140) + "px";
  }

  function handleKeyDown(e) {
    if (
      e.key === "Enter" &&
      !e.shiftKey &&
      !e.nativeEvent.isComposing
    ) {
      e.preventDefault();
      send();
    }
  }

  return (
    <section className="ai-twin-page">

      {/* HEADER */}

      <div className="ai-header">
        <div>
          <div className="ai-title-row">
            <h2>AI Twin</h2>

            <span className="ai-status">
              <span className="status-dot"></span>
              AI Assistant
            </span>
          </div>

          <p className="muted">
            Get to know Loga through an AI-powered conversation.
          </p>
        </div>

        <button
          type="button"
          onClick={clearChat}
          disabled={busy}
          className="clear-chat"
        >
          Clear chat
        </button>
      </div>


      {/* CHAT WINDOW */}

      <div className="chat">

        {msgs.map((message, index) => (
          <div
            key={index}
            className={`bubble ${message.role} ${
              message.error ? "error-message" : ""
            }`}
          >

            {message.role === "ai" && (
              <div className="message-author">
                <span className="ai-avatar">L</span>
                <span>LOGA.EXE</span>
              </div>
            )}

            <div className="message-text">
              {message.text}
            </div>

            <div className="message-footer">

              <small>
                {formatTime(message.time)}
              </small>

              {message.role === "ai" && !message.error && (
                <button
                  type="button"
                  className="copy-message"
                  onClick={() =>
                    copyMessage(message.text, index)
                  }
                  title="Copy response"
                >
                  {copiedIndex === index
                    ? "Copied ✓"
                    : "Copy"}
                </button>
              )}

            </div>

            {message.sources?.length > 0 && (
              <div className="sources">
                <small>Based on:</small>

                <div className="source-tags">
                  {message.sources.map((source, sourceIndex) => (
                    <span key={sourceIndex}>
                      {source}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>
        ))}


        {/* TYPING INDICATOR */}

        {busy && (
          <div className="bubble ai typing">
            <div className="message-author">
              <span className="ai-avatar">L</span>
              <span>LOGA.EXE is thinking</span>
            </div>

            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}

        <div ref={end} />

      </div>


      {/* SUGGESTED QUESTIONS */}

      {!busy && msgs.length === 1 && (
        <div className="suggestions">

          <p className="muted">
            Explore Loga's experience:
          </p>

          <div className="chips">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => send(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>

        </div>
      )}


      {/* INPUT */}

      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >

        <textarea
          ref={inputRef}
          value={input}
          maxLength={500}
          rows={1}
          placeholder="Ask about skills, projects or experience..."
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          disabled={busy}
        />

        <button
          type="submit"
          className="btn"
          disabled={busy || !input.trim()}
        >
          {busy ? "Thinking..." : "Send"}
        </button>

      </form>


      {/* FOOTER */}

      <p className="chat-disclaimer muted">
        Responses are AI-generated using verified portfolio information.
      </p>

    </section>
  );
}

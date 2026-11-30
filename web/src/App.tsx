import { useState } from "react";

export default function App() {
  const [draft, setDraft] = useState("");

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand-mark">IA</div>
        <div>
          <strong>Independent AI</strong>
          <span className="muted">YOUR PRIVATE AI SPACE</span>
        </div>
        <button className="new-chat" onClick={() => setDraft("")}>＋ New chat</button>
        <div className="side-note">
          <span className="status-dot" />
          Application prototype
        </div>
        <p className="muted sidebar-foot">Your AI. Your control.</p>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <span>Workspace <span className="muted">/ New conversation</span></span>
          <span className="mode-pill">Foundation preview</span>
        </header>
        <div className="conversation">
          <div className="welcome-icon">✳</div>
          <p className="eyebrow">WELCOME TO INDEPENDENT AI</p>
          <h1>Think freely.<br /><span>Stay in control.</span></h1>
          <p className="intro">A personal AI workspace being built around privacy, independence and flexible online and offline access.</p>
          <div className="notice">
            <strong>The AI engine is not connected yet.</strong>
            <p>This preview establishes the interface. Messages are not sent, stored or processed by an AI model yet.</p>
          </div>
        </div>
        <form className="composer" onSubmit={(event) => event.preventDefault()}>
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask Independent AI anything…"
            rows={2}
            aria-label="Message draft"
          />
          <div className="composer-bottom">
            <span className="muted">Preview mode · Nothing is transmitted</span>
            <button type="button" className="send-button" onClick={() => setDraft("")} disabled={!draft.trim()}>Clear draft</button>
          </div>
        </form>
        <footer>Independent AI · Early development build</footer>
      </section>
    </main>
  );
}

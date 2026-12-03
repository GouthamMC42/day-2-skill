import React, { useEffect, useState } from "react";

export const Mod06_StudentWorkspace: React.FC = () => {
  const [notes, setNotes] = useState("");
  const [saveStatus, setSaveStatus] = useState("Not saved yet");

  // Load saved notes when the component starts
  useEffect(() => {
    const savedNotes = localStorage.getItem("exam-notes");

    if (savedNotes) {
      setNotes(savedNotes);
      setSaveStatus("✅ Previous notes restored");
    }
  }, []);

  // Auto-save whenever notes change
  useEffect(() => {
    if (notes === "") {
      return;
    }

    setSaveStatus("💾 Saving...");

    const timer = setTimeout(() => {
      localStorage.setItem("exam-notes", notes);
      setSaveStatus("✅ Automatically saved");
    }, 500);

    // Cleanup previous timeout
    return () => {
      clearTimeout(timer);
    };
  }, [notes]);

  const clearNotes = () => {
    setNotes("");
    localStorage.removeItem("exam-notes");
    setSaveStatus("🗑️ Notes cleared");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#0f172a",
          color: "white",
          padding: "25px",
          borderRadius: "14px",
        }}
      >
        <h2 style={{ margin: 0, color: "#38bdf8" }}>
          📝 EXAM PREPARATION SCRATCHPAD
        </h2>

        <p style={{ marginBottom: 0, color: "#cbd5e1" }}>
          Your notes are automatically saved in the browser.
        </p>
      </div>

      {/* Save Status */}
      <div
        style={{
          background: "#eff6ff",
          border: "1px solid #bfdbfe",
          borderRadius: "10px",
          padding: "15px",
          fontWeight: "bold",
        }}
      >
        {saveStatus}
      </div>

      {/* Text Area */}
      <div>
        <label
          style={{
            display: "block",
            fontWeight: "bold",
            marginBottom: "8px",
          }}
        >
          📚 Write Your Exam Notes
        </label>

        <textarea
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Type your exam notes here..."
          rows={12}
          style={{
            width: "100%",
            boxSizing: "border-box",
            padding: "15px",
            border: "1px solid #cbd5e1",
            borderRadius: "10px",
            fontSize: "16px",
            resize: "vertical",
            outline: "none",
          }}
        />
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={clearNotes}
          style={{
            padding: "11px 20px",
            border: "none",
            borderRadius: "8px",
            background: "#dc2626",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🗑️ Clear Notes
        </button>
      </div>

      {/* Explanation */}
      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #cbd5e1",
          borderRadius: "10px",
          padding: "18px",
        }}
      >
        <h3>💡 Concepts Used</h3>

        <ul>
          <li>
            <strong>useState</strong> stores the notes.
          </li>

          <li>
            <strong>useEffect</strong> detects changes in the notes.
          </li>

          <li>
            <strong>localStorage</strong> stores the notes in the browser.
          </li>

          <li>
            <strong>setTimeout</strong> waits briefly before saving.
          </li>

          <li>
            <strong>clearTimeout</strong> cleans up the previous timer.
          </li>

          <li>
            When the page is opened again, the saved notes are restored.
          </li>
        </ul>
      </div>
    </div>
  );
}; 
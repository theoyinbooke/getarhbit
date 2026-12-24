"use client";

import { useState } from "react";

export default function Coach() {
  const [answer, setAnswer] = useState<string>();

  return (
    <div className="chat">
      <p className="chat-you">Move my walk to 7</p>
      <div className="chat-coach" aria-live="polite">
        <span>{answer ?? "Morning walk at 7:00?"}</span>
        {!answer && (
          <div>
            <button type="button" className="pill" onClick={() => setAnswer("Done. See you at 7.")}>
              Yes
            </button>
            <button type="button" className="pill quiet" onClick={() => setAnswer("Left as it was.")}>
              No
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

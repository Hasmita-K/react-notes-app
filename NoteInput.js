import React, { useState } from "react";

function NoteInput({ addNote }) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    addNote(input);
    setInput("");
  };

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter note"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default NoteInput;
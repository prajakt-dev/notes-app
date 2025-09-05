import { useEffect, useState } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  // Fetch notes
  useEffect(() => {
    fetch("http://localhost:5000/notes")
      .then(res => res.json())
      .then(data => setNotes(data));
  }, []);

  // Add note
  const addNote = async () => {
    const res = await fetch("http://localhost:5000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    const newNote = await res.json();
    setNotes([...notes, newNote]);
    setText("");
  };

  // Delete note
  const deleteNote = async (id) => {
    await fetch(`http://localhost:5000/notes/${id}`, { method: "DELETE" });
    setNotes(notes.filter(n => n._id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Notes App 📝</h1>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Type a note..." />
      <button onClick={addNote}>Add</button>

      <ul>
        {notes.map(n => (
          <li key={n._id}>
            {n.text} <button onClick={() => deleteNote(n._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

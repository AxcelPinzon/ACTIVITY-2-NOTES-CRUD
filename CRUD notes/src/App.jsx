import { useEffect, useState } from "react";

export default function App() {
  const [noteInput, setNoteInput] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load notes
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
    setIsLoaded(true);
  }, []);

  // Save notes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("notes", JSON.stringify(notes));
    }
  }, [notes, isLoaded]);

  const addNote = () => {
    if (!noteInput.trim()) return;
    setNotes([...notes, { id: Date.now(), text: noteInput }]);
    setNoteInput("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditingText(note.text);
  };

  const saveEdit = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, text: editingText } : note
      )
    );
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-sky-100 to-purple-100 flex justify-center p-10">
      <div className="relative w-full max-w-3xl">

        {/* Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-300 to-purple-300 rounded-3xl blur opacity-30"></div>

        {/* Card */}
        <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8">

          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-extrabold text-indigo-700">
                Notes App
              </h1>
              <p className="text-slate-500">
                CRUD with localStorage
              </p>
            </div>

            <div className="bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold">
              {notes.length} Notes
            </div>
          </div>

          {/* CREATE NOTE */}
          <div className="border-2 border-dashed border-indigo-200 rounded-2xl p-6 bg-indigo-50 mb-8">
            <h4 className="text-xs tracking-widest text-indigo-600 mb-4">
              CREATE NOTE
            </h4>

            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Write something cool ✨"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                className="flex-1 px-5 py-3 rounded-2xl border border-indigo-200 focus:outline-none focus:ring-4 focus:ring-indigo-200 bg-white"
              />
              <button
                onClick={addNote}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold hover:scale-105 transition-transform shadow-md"
              >
                Add
              </button>
            </div>
          </div>

          {/* NOTES */}
          <div className="border-2 border-dashed border-indigo-200 rounded-2xl p-6 bg-indigo-50">
            <h4 className="text-xs tracking-widest text-indigo-600 mb-4">
              NOTES
            </h4>

            {notes.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-indigo-400">
                <div className="text-4xl mb-2">📝</div>
                <p>No notes yet. Start writing!</p>
              </div>
            ) : (
              <ul className="space-y-4">
                {notes.map((note) => (
                  <li
                    key={note.id}
                    className="flex justify-between items-center bg-white p-4 rounded-2xl shadow hover:shadow-lg transition"
                  >
                    {editingId === note.id ? (
                      <div className="flex gap-3 w-full">
                        <input
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          className="flex-1 px-4 py-2 rounded-xl border border-indigo-200 focus:ring-2 focus:ring-indigo-200"
                        />
                        <button
                          onClick={() => saveEdit(note.id)}
                          className="px-4 py-2 rounded-xl bg-emerald-400 text-white hover:bg-emerald-500"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-3">
                          <span className="h-3 w-3 rounded-full bg-indigo-400"></span>
                          <span className="text-slate-700">
                            {note.text}
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => startEdit(note)}
                            className="px-3 py-1.5 rounded-xl bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteNote(note.id)}
                            className="px-3 py-1.5 rounded-xl bg-rose-100 text-rose-700 hover:bg-rose-200"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";

export default function Home() {

  const [darkMode, setDarkMode] = useState(false);

  const [notes, setNotes] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("notes");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [deadline, setDeadline] = useState("");
  const [tags, setTags] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [filterTag, setFilterTag] = useState("");
  const [search, setSearch] = useState("");
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {

    if (!title) return;

    const newNote = {
      id: Date.now(),
      title,
      detail,
      deadline,
      createdAt: new Date().toLocaleString(),
      tags: tags.split(",").map(t => t.trim()).filter(t => t !== "")
    };

    setNotes(prev => [...prev, newNote]);

    setTitle("");
    setDetail("");
    setDeadline("");
    setTags("");
  };

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setDetail(note.detail);
    setDeadline(note.deadline);
    setTags(note.tags.join(","));
  };

  const saveEdit = () => {

    setNotes(prev =>
      prev.map(n =>
        n.id === editingId
          ? {
              ...n,
              title,
              detail,
              deadline,
              tags: tags.split(",").map(t => t.trim()).filter(t => t !== "")
            }
          : n
      )
    );

    setEditingId(null);
    setTitle("");
    setDetail("");
    setDeadline("");
    setTags("");
  };

  const allTags = [...new Set(notes.flatMap(n => n.tags))];

  const filteredNotes = notes
    .filter(n => filterTag ? n.tags.includes(filterTag) : true)
    .filter(n =>
      n.title.toLowerCase().includes(search.toLowerCase())
    );

  return (

    <div className={darkMode ? "container dark" : "container"}>

      <h1>📝 Note App</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <br /><br />

      <input
        placeholder="ค้นหา..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p suppressHydrationWarning>จำนวนโน้ต: {notes.length}</p>

      <hr />

      <h2>{editingId ? "แก้ไขโน้ต" : "เพิ่มโน้ต"}</h2>

      <input
        placeholder="ชื่อเรื่อง"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />

      <textarea
        placeholder="รายละเอียด"
        value={detail}
        onChange={(e) => setDetail(e.target.value)}
      />

      <br />

      <input
        type="datetime-local"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <br />

      <input
        placeholder="แท็ก เช่น งาน,เรียน"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <br /><br />

      {editingId ? (
        <button onClick={saveEdit}>อัปเดต</button>
      ) : (
        <button onClick={addNote}>เพิ่ม</button>
      )}

      <hr />

      <h3>กรอง Tag</h3>

      <button onClick={() => setFilterTag("")}>
        ทั้งหมด
      </button>

      {allTags.map(tag => (
        <button key={tag} onClick={() => setFilterTag(tag)}>
          {tag}
        </button>
      ))}

      <hr />

      {selectedNote && (

        <div>

          <h2>{selectedNote.title}</h2>

          <p>{selectedNote.detail}</p>

          <p>สร้างเมื่อ: {selectedNote.createdAt}</p>

          <p>กำหนดส่ง: {selectedNote.deadline}</p>

          <button onClick={() => setSelectedNote(null)}>
            ปิด
          </button>

        </div>

      )}

      {filteredNotes.map(note => (

        <div key={note.id} style={{border:"1px solid gray", padding:"10px", margin:"10px"}}>

          <h3>{note.title}</h3>

          <p>{note.detail}</p>

          <p>Deadline: {note.deadline}</p>

          <div>

            {note.tags.map(tag => (
              <span key={tag}>#{tag} </span>
            ))}

          </div>

          <br />

          <button onClick={() => setSelectedNote(note)}>
            ดู
          </button>

          <button onClick={() => startEdit(note)}>
            แก้ไข
          </button>

          <button onClick={() => deleteNote(note.id)}>
            ลบ
          </button>

        </div>

      ))}

    </div>
  );
}
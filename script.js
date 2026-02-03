async function addNote() {
  const input = document.getElementById("noteInput");
  const note = input.value;

  await fetch("http://localhost:3000/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: note })
  });

  input.value = "";
  loadNotes();
}

async function loadNotes() {
  const response = await fetch("http://localhost:3000/notes");
  const notes = await response.json();

  const list = document.getElementById("notesList");
  list.innerHTML = "";

  notes.forEach(n => {
    const li = document.createElement("li");
    li.textContent = n.text;
    list.appendChild(li);
  });
}

loadNotes();
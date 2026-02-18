let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editingId = null;

function saveToStorage(){
  localStorage.setItem("notes", JSON.stringify(notes));
}

function saveNote(){
  let title = document.getElementById("f-title").value.trim();
  let body = document.getElementById("f-body").value.trim();

  if(title === "" && body === ""){
    alert("Write something first!");
    return;
  }

  if(editingId === null){
    notes.unshift({
      id: Date.now(),
      title: title,
      body: body,
      date: new Date().toLocaleString()
    });
  } else {
    notes = notes.map(note => {
      if(note.id === editingId){
        note.title = title;
        note.body = body;
      }
      return note;
    });
    editingId = null;
  }

  saveToStorage();
  clearForm();
  renderNotes();
}

function editNote(id){
  let note = notes.find(n => n.id === id);
  document.getElementById("f-title").value = note.title;
  document.getElementById("f-body").value = note.body;
  editingId = id;
  window.scrollTo(0,0);
}

function deleteNote(id){
  notes = notes.filter(n => n.id !== id);
  saveToStorage();
  renderNotes();
}

function clearForm(){
  document.getElementById("f-title").value = "";
  document.getElementById("f-body").value = "";
}

function renderNotes(){
  let grid = document.getElementById("notes-grid");
  let search = document.getElementById("search-input").value.toLowerCase();

  let filtered = notes.filter(note =>
    note.title.toLowerCase().includes(search) ||
    note.body.toLowerCase().includes(search)
  );

  if(filtered.length === 0){
    grid.innerHTML = "<p>No notes found</p>";
    return;
  }

  grid.innerHTML = filtered.map(note => `
    <div class="note">
      <h3>${note.title}</h3>
      <p>${note.body}</p>
      <small>${note.date}</small><br>
      <button onclick="editNote(${note.id})">Edit</button>
      <button onclick="deleteNote(${note.id})">Delete</button>
    </div>
  `).join("");
}

renderNotes();

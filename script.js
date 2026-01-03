let notesTitle = ["Erste Notiz", "zweite Notiz"];
let notes = ["einkaufen gehen", "rasen mähen"];

let notesTrashTitel = [];
let notesTrash = [];

function renderNotes() {
  getAllData();

  let contentRef = document.getElementById("content");
  contentRef.innerHTML = "";
  for (let i = 0; i < notes.length; i++) {
    contentRef.innerHTML += getNoteTemplate(i);
  }
  renderTrashNotes();
  countDeletedNotes();
}

function getNoteTemplate(noteIndex) {
  return `<div class="one-note">
                <h2>${notesTitle[noteIndex]}</h2>
                <p>${notes[noteIndex]}</p>
                <button onclick="deleteNote(${noteIndex})">Löschen</button>
            </div>`;
}

function handleNoteSubmit(event) {
  event.preventDefault();
  let noteInputRef = document.getElementById("note_input");
  let noteTitleInpitRef = document.getElementById("title-input");
  let noteInput = noteInputRef.value.trim();
  let noteTitle = noteTitleInpitRef.value.trim();
  let error = document.getElementById("error");

  if (noteInput && noteTitle !== "") {
    notes.push(noteInput);
    notesTitle.push(noteTitle);
    sortNotes();
    saveData();
    renderNotes();
    closeNewNoteContainer();
    noteInputRef.value = "";
    noteTitleInpitRef.value = "";
    error.classList.add("d-none");
  } else {
    error.textContent = "Fehler: Es wurde kein Text eingegeben oder Titel eingegeben";
    error.classList.remove("d-none");
  }
}

function sortNotes() {
  let combined = [];
  for (let i = 0; i < notesTitle.length; i++) {
    combined.push({ title: notesTitle[i], note: notes[i] });
  }
  combined.sort((a, b) => {
    if (a.title && b.title !== "") {
      return a.title[0].toLowerCase().localeCompare(b.title[0].toLowerCase());
    }
    return 0;
  });
  notesTitle = combined.map((item) => item.title);
  notes = combined.map((item) => item.note);
}

function deleteNote(indexNote) {
  addTrash(indexNote);
  notes.splice(indexNote, 1);
  notesTitle.splice(indexNote, 1);
  sortNotes();
  saveData();
  renderNotes();
}

function addTrash(indexNote) {
  notesTrash.push(notes[indexNote]);
  notesTrashTitel.push(notesTitle[indexNote]);
}

function renderTrashNotes() {
  let trashNoteRef = document.getElementById("trashNotes");
  trashNoteRef.innerHTML = "";
  for (let i = 0; i < notesTrash.length; i++) {
    trashNoteRef.innerHTML += getTrashNoteTemplate(i);
  }
}

function getTrashNoteTemplate(noteIndex) {
  return `<div class="one-note">
                <h2>${notesTrashTitel[noteIndex]}</h2>
                <p>${notesTrash[noteIndex]}</p>
                    <button onclick="deleteNoteTrash(${noteIndex})">Löschen</button>
                    <button onclick="restorNote(${noteIndex})">Wiederherstellen</button>
            </div>`;
}

function deleteNoteTrash(indexNote) {
  notesTrash.splice(indexNote, 1);
  notesTrashTitel.splice(indexNote, 1);
  countDeletedNotes();
  saveData();
  renderTrashNotes();
}

function restorNote(noteIndex) {
  notes.push(notesTrash[noteIndex]);
  notesTitle.push(notesTrashTitel[noteIndex]);
  notesTrash.splice(noteIndex, 1);
  notesTrashTitel.splice(noteIndex, 1);
  sortNotes();
  saveData();
  renderNotes();
  renderTrashNotes();
}

let newNote = document.getElementById("add-new-note");
newNote.addEventListener("click", (e) => {
  openNewNoteContainer();
});

let removeNewNote = document.getElementById("removeNewNote");
removeNewNote.addEventListener("click", (e) => {
  closeNewNoteContainer();
});

let modalOverlay = document.getElementById("modal-overlay");
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) {
    closeNewNoteContainer();
  }
});

let newNoteModal = document.getElementById("new-note");
newNoteModal.addEventListener("click", (e) => {
  e.stopPropagation();
});

function closeNewNoteContainer() {
  let contentNewNote = document.getElementById("new-note");
  let overlay = document.getElementById("modal-overlay");
  contentNewNote.classList.add("d-none");
  overlay.classList.add("d-none");
}

function openNewNoteContainer() {
  let contentNewNote = document.getElementById("new-note");
  let overlay = document.getElementById("modal-overlay");
  contentNewNote.classList.remove("d-none");
  overlay.classList.remove("d-none");
}

function showNotes() {
  let notes = document.getElementById("main-container");
  notes.classList.remove("d-none");
  let deletedNotes = document.getElementById("deleted-Notes");
  deletedNotes.classList.add("d-none");
  let showBtnDeletedNotes = document.getElementById("btn-deletet-Notes");
  showBtnDeletedNotes.classList.remove("d-none");
  let showBtnNotes = document.getElementById("btn-notes");
  showBtnNotes.classList.add("d-none");
}

function showDeletedNotes() {
  let notes = document.getElementById("main-container");
  notes.classList.add("d-none");
  let deletedNotes = document.getElementById("deleted-Notes");
  deletedNotes.classList.remove("d-none");
  let showBtnNotes = document.getElementById("btn-notes");
  showBtnNotes.classList.remove("d-none");
  let showBtnDeletedNotes = document.getElementById("btn-deletet-Notes");
  showBtnDeletedNotes.classList.add("d-none");
}

function countDeletedNotes() {
  let deletedNotes = document.getElementById("btn-deletet-Notes");
  if (notesTrash.length > 0) {
    deletedNotes.innerHTML = `<span class="countTrashItems">${notesTrash.length}</span> gelöschte Notizen`;
  } else {
    deletedNotes.innerHTML = "gelöschte Notizen";
  }
}

function saveData() {
  localStorage.setItem("notes Title", JSON.stringify(notesTitle));
  localStorage.setItem("notes", JSON.stringify(notes));
  localStorage.setItem("notesTrashTitel", JSON.stringify(notesTrashTitel));
  localStorage.setItem("notesTrash", JSON.stringify(notesTrash));
}

function getDataFromLocalStorage(key, targetArray) {
  let storedData = localStorage.getItem(key);
  if (storedData !== null) {
    try {
      let parsedArray = JSON.parse(storedData);
      targetArray.length = 0;
      targetArray.push(...parsedArray);
    } catch (error) {
      console.error(`Fehler beim Laden von ${key}:`, error);
    }
  }
}

function getAllData() {
  getDataFromLocalStorage("notes Title", notesTitle);
  getDataFromLocalStorage("notes", notes);
  getDataFromLocalStorage("notesTrashTitel", notesTrashTitel);
  getDataFromLocalStorage("notesTrash", notesTrash);
}

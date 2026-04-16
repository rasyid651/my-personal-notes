import React from 'react';
import { showFormattedDate } from '../utils';

// TODO [Skilled] pecah tombol aksi menjadi komponen terpisah
function NoteActionButton({ variant, onClick, children, dataTestId }) {
  return (
    <button
      className={`note-item__${variant}-button`}
      type="button"
      onClick={onClick}
      data-testid={dataTestId}
    >
      {children}
    </button>
  );
}

function NoteItem({ note, onDelete, onArchive, keyword }) {
  // Fungsi helper untuk [Advanced] menyorot kata kunci pencarian
  const highlightText = (text, highlight) => {
    if (!highlight) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return parts.map((part, index) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <mark key={index}>{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="note-item" data-testid="note-item" data-note-id={note?.id}>
      <div className="note-item__content" data-testid="note-item-content">
        
        {/* TODO [Basic] & [Advanced] tampilkan judul catatan dan sorot pencarian */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {highlightText(note.title, keyword)}
        </h3>
        
        {/* TODO [Basic] gunakan util showFormattedDate */}
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note.createdAt)}
        </p>
        
        {/* TODO [Basic] & [Advanced] tampilkan isi catatan dan sorot pencarian */}
        <p className="note-item__body" data-testid="note-item-body">
          {highlightText(note.body, keyword)}
        </p>
      </div>
      
      <div className="note-item__action" data-testid="note-item-action">
        {/* Menggunakan NoteActionButton yang sudah diekstrak */}
        <NoteActionButton
          variant="delete"
          onClick={() => onDelete(note.id)}
          dataTestId="note-item-delete-button"
        >
          Delete
        </NoteActionButton>

        {/* TODO [Advanced] implementasikan tombol arsip */}
        <NoteActionButton
          variant="archive"
          onClick={() => onArchive(note.id)}
          dataTestId="note-item-archive-button"
        >
          {note.archived ? "Pindahkan" : "Arsipkan"}
        </NoteActionButton>
      </div>
    </div>
  );
}

export default NoteItem;
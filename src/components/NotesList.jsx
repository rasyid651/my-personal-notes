import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, keyword, dataTestId = 'notes-list' }) {
  // TODO [Basic] validasi notes agar tidak kosong.
  const hasNotes = notes && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        {/* TODO [Basic] tampilkan pesan kosong yang informatif ketika tidak ada catatan. */}
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan.
        </p>
      </div>
    );
  }

  // TODO [Advanced] kelompokkan catatan per bulan-tahun
  const groupedNotes = notes.reduce((acc, note) => {
    // Ambil tanggal pembuatan catatan
    const date = new Date(note.createdAt);
    
    // Format menjadi "Bulan Tahun" (Contoh: "Januari 2024")
    const monthYear = date.toLocaleDateString('id-ID', { 
      month: 'long', 
      year: 'numeric' 
    });
    
    // Kelompokkan ke dalam object
    if (!acc[monthYear]) {
      acc[monthYear] = [];
    }
    acc[monthYear].push(note);
    
    return acc;
  }, {});

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {/* TODO [Advanced] render tiap grup dalam <section className="notes-group"> */}
      {Object.entries(groupedNotes).map(([monthYear, groupNotes]) => (
        <section key={monthYear} className="notes-group">
          {/* Judul Grup: Bulan & Tahun */}
          <h3 className="notes-group__title">{monthYear}</h3>
          
          <div className="notes-group__items">
            {/* TODO [Basic] gunakan array.map untuk merender NoteItem untuk setiap catatan. */}
            {/* TODO [Skilled] ekstrak tombol aksi -> Sudah diimplementasikan di NoteItem.jsx */}
            {groupNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                keyword={keyword} // Lempar keyword untuk highlight pencarian
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default NotesList;
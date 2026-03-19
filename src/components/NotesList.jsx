import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onArchive, searchKeyword, dataTestId = 'notes-list' }) {
  const hasNotes = notes && notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  // Group notes by month-year
  const groupedNotes = notes.reduce((groups, note) => {
    const date = new Date(note.createdAt);
    const monthYear = `${date.getMonth() + 1}-${date.getFullYear()}`;
    if (!groups[monthYear]) {
      groups[monthYear] = [];
    }
    groups[monthYear].push(note);
    return groups;
  }, {});

  // Sort groups by date descending
  const sortedGroups = Object.keys(groupedNotes).sort((a, b) => {
    const [monthA, yearA] = a.split('-').map(Number);
    const [monthB, yearB] = b.split('-').map(Number);
    if (yearA !== yearB) return yearB - yearA;
    return monthB - monthA;
  });

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {sortedGroups.map((monthYear) => {
        const [month, year] = monthYear.split('-');
        const monthNames = [
          'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
          'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];
        const header = `${monthNames[parseInt(month) - 1]} ${year}`;
        const groupNotes = groupedNotes[monthYear];
        return (
          <section key={monthYear} className="notes-group" data-testid={`${monthYear}-group`}>
            <h3>{header}</h3>
            <span data-testid={`${monthYear}-group-count`}>{groupNotes.length} catatan</span>
            {groupNotes.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={onDelete}
                onArchive={onArchive}
                searchKeyword={searchKeyword}
              />
            ))}
          </section>
        );
      })}
    </div>
  );
}

export default NotesList;

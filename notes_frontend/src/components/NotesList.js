import React from 'react';
import { Link } from 'react-router-dom';
import { useNotes } from '../context/NotesContext';

// PUBLIC_INTERFACE
export default function NotesList() {
  /** Shows the list of notes and loading/error states. */
  const { notes, loading, error } = useNotes();

  if (loading) return <p>Loading notes…</p>;
  if (error) return <p role="alert">Failed to load notes: {error.message}</p>;
  if (!notes.length) {
    return (
      <div>
        <p>No notes yet.</p>
        <Link to="/new">Create your first note</Link>
      </div>
    );
  }

  return (
    <ul style={styles.list} aria-label="notes-list">
      {notes.map((n) => (
        <li key={n.id} style={styles.item}>
          <Link to={`/notes/${encodeURIComponent(n.id)}`} style={styles.link} aria-label={`Open note ${n.title || 'Untitled'}`}>
            <div style={styles.title}>{n.title || 'Untitled'}</div>
            <div style={styles.preview}>
              {(n.content || '').slice(0, 120)}
              {n.content && n.content.length > 120 ? '…' : ''}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const styles = {
  list: { listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 },
  item: {
    border: '1px solid var(--border-color)',
    borderRadius: 10,
    background: 'var(--bg-secondary)',
  },
  link: {
    display: 'block',
    padding: 16,
    color: 'var(--text-primary)',
    textDecoration: 'none',
  },
  title: { fontWeight: 700, marginBottom: 6 },
  preview: { color: 'var(--text-secondary)' },
};

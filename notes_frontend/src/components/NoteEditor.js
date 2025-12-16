import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useNotes } from '../context/NotesContext';
import { NotesAPI } from '../api/client';

// PUBLIC_INTERFACE
export default function NoteEditor() {
  /** Create/Edit note screen based on presence of id param. */
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const { create, update, remove } = useNotes();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(!isNew);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function fetchNote() {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const data = await NotesAPI.get(id);
        if (!active) return;
        setTitle(data?.title || '');
        setContent(data?.content || '');
      } catch (e) {
        if (!active) return;
        setError(e);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchNote();
    return () => {
      active = false;
    };
  }, [id, isNew]);

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (isNew) {
        const created = await create({ title, content });
        navigate(`/notes/${encodeURIComponent(created.id)}`);
      } else {
        await update(id, { title, content });
        navigate('/');
      }
    } catch (e) {
      setError(e);
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!id) return;
    try {
      await remove(id);
      navigate('/');
    } catch (e) {
      setError(e);
    }
  }

  if (loading) return <p>Loading…</p>;
  return (
    <form onSubmit={onSubmit} style={styles.form} aria-label={isNew ? 'create-note-form' : 'edit-note-form'}>
      <div style={styles.row}>
        <label htmlFor="note-title" style={styles.label}>Title</label>
        <input
          id="note-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title"
          style={styles.input}
          aria-required="true"
        />
      </div>
      <div style={styles.row}>
        <label htmlFor="note-content" style={styles.label}>Content</label>
        <textarea
          id="note-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note..."
          rows={10}
          style={styles.textarea}
        />
      </div>
      {error && <p role="alert" style={{ color: 'var(--error, #EF4444)' }}>{error.message}</p>}
      <div style={styles.actions}>
        <button type="submit" disabled={saving} style={styles.primaryBtn}>
          {saving ? 'Saving…' : 'Save'}
        </button>
        {!isNew && (
          <button type="button" onClick={onDelete} style={styles.dangerBtn}>
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

const styles = {
  form: {
    display: 'grid',
    gap: 12,
    background: 'var(--bg-secondary)',
    border: '1px solid var(--border-color)',
    borderRadius: 10,
    padding: 16,
  },
  row: { display: 'grid', gap: 6 },
  label: { fontWeight: 600 },
  input: {
    padding: 10,
    borderRadius: 8,
    border: '1px solid var(--border-color)',
    background: 'var(--bg-primary)',
    color: 'var(--text-primary)',
  },
  textarea: {
    padding: 10,
    borderRadius: 8,
    border: '1px solid var(--border-color)',
    background: 'var(--bg-primary)',
    color: 'var(--text-primary)',
    resize: 'vertical',
  },
  actions: { display: 'flex', gap: 8 },
  primaryBtn: {
    background: 'var(--button-bg)',
    color: 'var(--button-text)',
    border: 'none',
    borderRadius: 8,
    padding: '10px 14px',
    fontWeight: 700,
    cursor: 'pointer',
  },
  dangerBtn: {
    background: '#EF4444',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '10px 14px',
    fontWeight: 700,
    cursor: 'pointer',
  },
};

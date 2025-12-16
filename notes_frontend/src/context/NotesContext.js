import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { NotesAPI } from '../api/client';

// Types
/**
 * @typedef Note
 * @property {string} id
 * @property {string} title
 * @property {string} content
 * @property {string} [createdAt]
 * @property {string} [updatedAt]
 */

const NotesContext = createContext(undefined);

// PUBLIC_INTERFACE
export function useNotes() {
  /** Access the Notes context with state and CRUD actions. */
  const ctx = useContext(NotesContext);
  if (!ctx) {
    throw new Error('useNotes must be used within NotesProvider');
  }
  return ctx;
}

// PUBLIC_INTERFACE
export function NotesProvider({ children }) {
  /** Provides global notes state and actions via context. */
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await NotesAPI.list();
      setNotes(Array.isArray(data) ? data : []);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async (payload) => {
    const created = await NotesAPI.create(payload);
    setNotes((prev) => [created, ...prev]);
    return created;
  }, []);

  const update = useCallback(async (id, payload) => {
    const updated = await NotesAPI.update(id, payload);
    setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
    return updated;
  }, []);

  const remove = useCallback(async (id) => {
    await NotesAPI.remove(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({ notes, loading, error, refresh, create, update, remove }),
    [notes, loading, error, refresh, create, update, remove]
  );

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>;
}

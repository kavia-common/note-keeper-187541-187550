import { renderHook } from '@testing-library/react';
import { NotesProvider, useNotes } from './NotesContext';

test('NotesProvider provides default values', () => {
  const wrapper = ({ children }) => <NotesProvider>{children}</NotesProvider>;
  const { result } = renderHook(() => useNotes(), { wrapper });
  expect(result.current).toHaveProperty('notes');
  expect(result.current).toHaveProperty('create');
  expect(result.current).toHaveProperty('update');
  expect(result.current).toHaveProperty('remove');
});

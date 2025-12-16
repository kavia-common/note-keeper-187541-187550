import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Layout from './components/Layout';
import NotesList from './components/NotesList';
import NoteEditor from './components/NoteEditor';
import Healthcheck from './Healthcheck';
import { NotesProvider } from './context/NotesContext';

// PUBLIC_INTERFACE
function App() {
  /** Root application that sets up routing and context providers. */
  const healthPath = process.env.REACT_APP_HEALTHCHECK_PATH || '/healthz';
  return (
    <BrowserRouter>
      <NotesProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<NotesList />} />
            <Route path="/new" element={<NoteEditor />} />
            <Route path="/notes/:id" element={<NoteEditor />} />
            <Route path={healthPath} element={<Healthcheck />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </NotesProvider>
    </BrowserRouter>
  );
}

export default App;

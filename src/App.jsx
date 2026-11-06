import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import CalendarView from './pages/CalendarView.jsx';
import AgendaList from './pages/AgendaList.jsx';
import ListsView from './pages/ListsView.jsx';
import CategoriesManager from './pages/CategoriesManager.jsx';
import NotesView from './pages/NotesView.jsx';
import NoteDetail from './pages/NoteDetail.jsx';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<CalendarView />} />
          <Route path="list" element={<AgendaList />} />
          <Route path="notes" element={<NotesView />} />
          <Route path="notes/new" element={<NoteDetail />} />
          <Route path="notes/:id" element={<NoteDetail />} />
          <Route path="checklists" element={<ListsView />} />
          <Route path="settings" element={<CategoriesManager />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import SeriesList from './pages/SeriesList';
import SeriesForm from './pages/SeriesForm';
import SeriesDetail from './pages/SeriesDetail';
import NotFound from './pages/NotFound';
import './styles/theme.css';

export default function App() {
  return (
      <>
        <Navbar />
        <main className="page">
          <Routes>
            <Route path="/" element={<SeriesList />} />
            <Route path="/series/new" element={<SeriesForm />} />
            <Route path="/series/:id" element={<SeriesDetail />} />
            <Route path="/series/:id/edit" element={<SeriesForm />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </>
  );
}
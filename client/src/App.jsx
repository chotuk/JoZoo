import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import MapPage from './pages/MapPage';
import AnimalsPage from './pages/AnimalsPage';
import AnimalProfile from './pages/AnimalProfile';
import TodayPage from './pages/TodayPage';
import ScanPage from './pages/ScanPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<Layout />}>
        <Route path="map" element={<MapPage />} />
        <Route path="animals" element={<AnimalsPage />} />
        <Route path="animals/:id" element={<AnimalProfile />} />
        <Route path="today" element={<TodayPage />} />
        <Route path="scan" element={<ScanPage />} />
      </Route>
    </Routes>
  );
}

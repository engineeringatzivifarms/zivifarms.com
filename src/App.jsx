import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import GlowLayer from './components/GlowLayer';
import Home from './pages/Home';
import Legal from './pages/Legal';
import Careers from './components/careers';

export default function App() {
  return (
    <BrowserRouter>
      <GlowLayer />
      <Navbar />
      <Routes>
        <Route path="/"      element={<Home />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/careers" element={<Careers />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

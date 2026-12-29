import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout'
import Agenda from './pages/Agenda'
import { BeritaDaftar, BeritaDetail } from './pages/Berita'
import Beranda from './pages/Beranda'
import { Kelola, Masuk } from './pages/Kelola'
import Kontak from './pages/Kontak'
import { LayananDaftar, LayananDetail } from './pages/Layanan'
import NotFound from './pages/NotFound'
import Profil from './pages/Profil'
import './style.css'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Beranda />} />
        <Route path="profil" element={<Profil />} />
        <Route path="layanan" element={<LayananDaftar />} />
        <Route path="layanan/:slug" element={<LayananDetail />} />
        <Route path="berita" element={<BeritaDaftar />} />
        <Route path="berita/:slug" element={<BeritaDetail />} />
        <Route path="agenda" element={<Agenda />} />
        <Route path="kontak" element={<Kontak />} />
        <Route path="masuk" element={<Masuk />} />
        <Route path="kelola" element={<Kelola />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>,
)

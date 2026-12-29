import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useApi } from './api'

const MENU = [['/', 'Beranda'], ['/profil', 'Profil'], ['/layanan', 'Program'], ['/berita', 'Berita'], ['/agenda', 'Agenda'], ['/kontak', 'Kontak']]
const LOGO = 'https://commons.wikimedia.org/wiki/Special:FilePath/Muhammadiyah.svg'

export default function Layout() {
  const [buka, setBuka] = useState(false)
  const { pathname } = useLocation()
  const profil = useApi('profil/').data
  const tautan = useApi('tautan/').data
  useEffect(() => { setBuka(false); window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <header>
        <div className="wadah bar">
          <Link to="/" className="merek">
            <img src={LOGO} alt="Logo Muhammadiyah" width="40" height="40" />
            <span>{profil?.nama_singkat || 'MIM PK Kartasura'}</span>
          </Link>
          <button className="menu-tombol" aria-expanded={buka} onClick={() => setBuka(!buka)}>Menu</button>
          <nav className={buka ? 'buka' : ''}>
            {MENU.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
          </nav>
        </div>
      </header>
      <main><Outlet context={profil} /></main>
      <footer>
        <div className="wadah kolom">
          <div>
            <h3>{profil?.nama}</h3>
            <p>{profil?.alamat}</p>
            <p>{profil?.telepon}</p>
          </div>
          <div>
            <h3>Tautan terkait</h3>
            <ul>{tautan?.map((t) => <li key={t.id}><a href={t.url} target="_blank" rel="noreferrer">{t.nama}</a></li>)}</ul>
            <p><Link to="/masuk">Masuk pengurus</Link></p>
          </div>
        </div>
        <div className="wadah kecil">
          <p>Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework, bukan website resmi MIM PK Kartasura.</p>
          <p>Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via Wikimedia Commons, lisensi CC BY-SA 4.0. Sumber data: mimpk-kartasura.sch.id.</p>
        </div>
      </footer>
    </>
  )
}

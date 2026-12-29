import { Link } from 'react-router-dom'
import { useMeta } from '../ui'

export default function NotFound() {
  useMeta('Halaman tidak ditemukan')
  return (
    <section className="wadah status">
      <h1>404</h1>
      <p>Halaman yang Anda cari tidak ditemukan.</p>
      <Link className="tombol" to="/">Kembali ke beranda</Link>
    </section>
  )
}

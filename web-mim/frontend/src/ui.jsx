import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import NotFound from './pages/NotFound'

export function useMeta(judul, deskripsi) {
  useEffect(() => {
    document.title = judul ? `${judul} | MIM PK Kartasura` : 'MI Muhammadiyah PK Kartasura'
    document.querySelector('meta[name="description"]')
      ?.setAttribute('content', deskripsi || 'Website MI Muhammadiyah PK Kartasura')
  }, [judul, deskripsi])
}

export function Muat({ state, children }) {
  if (state.loading) return <p className="status" role="status">Memuat…</p>
  if (state.error?.status === 404) return <NotFound />
  if (state.error) return <p className="status galat" role="alert">Data tidak dapat dimuat. Coba beberapa saat lagi.</p>
  return children(state.data)
}

export const tanggal = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' })

export const Kosong = ({ children = 'Belum tersedia.' }) => <p className="redup">{children}</p>

export const KartuLayanan = ({ l }) => (
  <article className="kartu">
    {l.gambar && <img src={l.gambar} alt="" />}
    <h3><Link to={`/layanan/${l.slug}`}>{l.nama}</Link></h3>
    <p>{l.ringkasan}</p>
  </article>
)

export const KartuBerita = ({ b }) => (
  <article className="kartu">
    {b.sampul && <img src={b.sampul} alt="" />}
    <small>{tanggal(b.tanggal_terbit)}</small>
    <h3><Link to={`/berita/${b.slug}`}>{b.judul}</Link></h3>
    <p>{b.ringkasan}</p>
  </article>
)

export const ItemAgenda = ({ a }) => (
  <li>
    <strong>{a.nama}</strong>
    <span>{tanggal(a.waktu_mulai)} · {a.tempat}</span>
    {a.keterangan && <p>{a.keterangan}</p>}
  </li>
)

import { Link, useParams } from 'react-router-dom'
import { useApi } from '../api'
import { KartuLayanan, Muat, useMeta } from '../ui'

export function LayananDaftar() {
  const layanan = useApi('layanan/')
  useMeta('Program', 'Program kelas dan ekstrakurikuler MIM PK Kartasura')
  return (
    <section className="wadah">
      <h1>Program dan ekstrakurikuler</h1>
      <Muat state={layanan}>{(d) => <div className="grid">{d.map((l) => <KartuLayanan key={l.id} l={l} />)}</div>}</Muat>
    </section>
  )
}

export function LayananDetail() {
  const { slug } = useParams()
  const layanan = useApi(`layanan/${encodeURIComponent(slug)}/`)
  useMeta(layanan.data?.nama, layanan.data?.ringkasan)
  return (
    <Muat state={layanan}>{(l) => (
      <article className="wadah">
        <Link to="/layanan">← Semua program</Link>
        <h1>{l.nama}</h1>
        {l.gambar && <img className="lebar" src={l.gambar} alt="" />}
        <p className="isi">{l.deskripsi}</p>
      </article>
    )}</Muat>
  )
}

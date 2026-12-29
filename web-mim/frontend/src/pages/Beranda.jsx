import { Link } from 'react-router-dom'
import { useApi } from '../api'
import { ItemAgenda, KartuBerita, KartuLayanan, Kosong, Muat, useMeta } from '../ui'

export default function Beranda() {
  const profil = useApi('profil/')
  const layanan = useApi('layanan/')
  const berita = useApi('berita/')
  const agenda = useApi('agenda/?waktu=akan-datang')
  useMeta('', profil.data?.tentang)
  return (
    <>
      <Muat state={profil}>{(p) => (
        <section className="hero" style={p.hero ? { backgroundImage: `linear-gradient(#0b3d2acc,#0b3d2acc),url(${p.hero})` } : undefined}>
          <div className="wadah">
            <h1>{p.nama}</h1>
            <p className="tagline">{p.tagline}</p>
            <Link className="tombol terang" to="/profil">Kenali madrasah</Link>
            <dl className="angka">
              {[1, 2, 3].map((i) => p[`angka${i}_label`] && (
                <div key={i}><dt>{p[`angka${i}_label`]}</dt><dd>{p[`angka${i}_nilai`]}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      )}</Muat>
      <section className="wadah">
        <h2>Program</h2>
        <Muat state={layanan}>{(d) => <div className="grid">{d.slice(0, 3).map((l) => <KartuLayanan key={l.id} l={l} />)}</div>}</Muat>
        <p><Link to="/layanan">Semua program</Link></p>
        <h2>Berita terbaru</h2>
        <Muat state={berita}>{(d) => d.results.length
          ? <div className="grid">{d.results.slice(0, 3).map((b) => <KartuBerita key={b.id} b={b} />)}</div>
          : <Kosong />}</Muat>
        <p><Link to="/berita">Semua berita</Link></p>
        <h2>Agenda mendatang</h2>
        <Muat state={agenda}>{(d) => d.length
          ? <ul className="agenda">{d.slice(0, 3).map((a) => <ItemAgenda key={a.id} a={a} />)}</ul>
          : <Kosong>Belum ada agenda mendatang yang dipublikasikan.</Kosong>}</Muat>
      </section>
    </>
  )
}

import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useApi } from '../api'
import { KartuBerita, Kosong, Muat, tanggal, useMeta } from '../ui'

export function BeritaDaftar() {
  const [params, setParams] = useSearchParams()
  const page = Number(params.get('page')) || 1
  const q = params.get('q') || ''
  const berita = useApi(`berita/?page=${page}&search=${encodeURIComponent(q)}`)
  useMeta('Berita', 'Berita terbaru MIM PK Kartasura')

  const ubah = (p, kata) => setParams({ ...(p > 1 && { page: p }), ...(kata && { q: kata }) })
  const cari = (e) => { e.preventDefault(); ubah(1, new FormData(e.target).get('q').trim()) }

  return (
    <section className="wadah">
      <h1>Berita</h1>
      <form className="cari" onSubmit={cari} key={q}>
        <input name="q" type="search" defaultValue={q} placeholder="Cari berita" aria-label="Cari berita" />
        <button className="tombol">Cari</button>
      </form>
      <Muat state={berita}>{(d) => (
        <>
          {d.results.length
            ? <div className="grid">{d.results.map((b) => <KartuBerita key={b.id} b={b} />)}</div>
            : <Kosong>Tidak ada berita yang cocok.</Kosong>}
          <div className="halaman">
            <button className="tombol" disabled={!d.previous} onClick={() => ubah(page - 1, q)}>Sebelumnya</button>
            <span>Halaman {page} dari {Math.max(1, Math.ceil(d.count / 6))}</span>
            <button className="tombol" disabled={!d.next} onClick={() => ubah(page + 1, q)}>Berikutnya</button>
          </div>
        </>
      )}</Muat>
    </section>
  )
}

export function BeritaDetail() {
  const { slug } = useParams()
  const berita = useApi(`berita/${encodeURIComponent(slug)}/`)
  const lain = useApi('berita/')
  useMeta(berita.data?.judul, berita.data?.ringkasan)
  return (
    <Muat state={berita}>{(b) => (
      <article className="wadah">
        <Link to="/berita">← Semua berita</Link>
        <h1>{b.judul}</h1>
        <small>{tanggal(b.tanggal_terbit)}</small>
        {b.sampul && <img className="lebar" src={b.sampul} alt="" />}
        <p className="isi">{b.isi}</p>
        <h2>Berita lainnya</h2>
        <div className="grid">
          {lain.data?.results.filter((x) => x.slug !== slug).slice(0, 3).map((x) => <KartuBerita key={x.id} b={x} />)}
        </div>
      </article>
    )}</Muat>
  )
}

import { useApi } from '../api'
import { Muat, useMeta } from '../ui'

const paragraf = (teks) => teks ? teks.split('\n').map((t, i) => <p key={i}>{t}</p>) : <p className="redup">Belum tersedia.</p>

export default function Profil() {
  const profil = useApi('profil/')
  const pengurus = useApi('pengurus/')
  useMeta('Profil', profil.data?.tentang)
  return (
    <section className="wadah">
      <h1>Profil</h1>
      <Muat state={profil}>{(p) => (
        <>
          <h2>Tentang</h2>{paragraf(p.tentang)}
          <h2>Sejarah</h2>{paragraf(p.sejarah)}
          <h2>Visi</h2>{paragraf(p.visi)}
          <h2>Misi</h2>
          <ol>{p.misi.split('\n').filter(Boolean).map((m) => <li key={m}>{m}</li>)}</ol>
        </>
      )}</Muat>
      <h2>Pimpinan</h2>
      <Muat state={pengurus}>{(d) => (
        <div className="grid">
          {d.map((o) => (
            <article className="kartu" key={o.id}>
              {o.foto ? <img src={o.foto} alt={o.nama} /> : <div className="foto-kosong" aria-hidden="true">{o.nama[0]}</div>}
              <h3>{o.nama}</h3>
              <p>{o.jabatan}<br /><small>{o.periode}</small></p>
            </article>
          ))}
        </div>
      )}</Muat>
    </section>
  )
}

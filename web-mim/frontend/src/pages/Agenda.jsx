import { useApi } from '../api'
import { ItemAgenda, Kosong, Muat, useMeta } from '../ui'

function Daftar({ waktu, judul }) {
  const agenda = useApi(`agenda/?waktu=${waktu}`)
  return (
    <>
      <h2>{judul}</h2>
      <Muat state={agenda}>{(d) => d.length
        ? <ul className="agenda">{d.map((a) => <ItemAgenda key={a.id} a={a} />)}</ul>
        : <Kosong />}</Muat>
    </>
  )
}

export default function Agenda() {
  useMeta('Agenda', 'Agenda kegiatan MIM PK Kartasura')
  return (
    <section className="wadah">
      <h1>Agenda</h1>
      <Daftar waktu="akan-datang" judul="Akan datang" />
      <Daftar waktu="selesai" judul="Sudah terlaksana" />
    </section>
  )
}

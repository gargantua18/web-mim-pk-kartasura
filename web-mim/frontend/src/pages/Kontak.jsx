import { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { api } from '../api'
import { useMeta } from '../ui'

export default function Kontak() {
  const profil = useOutletContext()
  const [galat, setGalat] = useState({})
  const [status, setStatus] = useState('')
  const [kirim, setKirim] = useState(false)
  useMeta('Kontak', 'Alamat dan formulir kontak MIM PK Kartasura')

  async function submit(e) {
    e.preventDefault()
    const form = e.target
    setGalat({}); setStatus(''); setKirim(true)
    try {
      await api('pesan/', { method: 'POST', body: Object.fromEntries(new FormData(form)) })
      form.reset()
      setStatus('Pesan berhasil dikirim.')
    } catch (err) {
      if (err.status === 400) setGalat(err.data)
      else if (err.status === 429) setStatus('Terlalu banyak pesan. Coba lagi nanti.')
      else setStatus('Pesan gagal dikirim. Coba beberapa saat lagi.')
    } finally {
      setKirim(false)
    }
  }

  const bidang = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <label>{label}
        <Tag name={name} aria-invalid={!!galat[name]} {...props} />
        {galat[name] && <span className="galat">{galat[name].join(' ')}</span>}
      </label>
    )
  }

  return (
    <section className="wadah">
      <h1>Kontak</h1>
      <p>{profil?.alamat}<br />{profil?.telepon}<br />{profil?.jam_layanan}</p>
      <p><a href="https://www.google.com/maps/search/?api=1&query=MI+Muhammadiyah+PK+Kartasura" target="_blank" rel="noreferrer">Buka di peta</a></p>
      <form className="formulir" onSubmit={submit} noValidate>
        {bidang('nama', 'Nama')}
        {bidang('email', 'Email', { type: 'email' })}
        {bidang('subjek', 'Subjek')}
        {bidang('pesan', 'Pesan (minimal 20 karakter)', { rows: 5 })}
        <button className="tombol" disabled={kirim}>{kirim ? 'Mengirim…' : 'Kirim pesan'}</button>
        <p role="status">{status}</p>
      </form>
    </section>
  )
}

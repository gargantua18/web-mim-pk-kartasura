import { useCallback, useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { api, token } from '../api'
import { tanggal, useMeta } from '../ui'

export function Masuk() {
  const [galat, setGalat] = useState('')
  const navigate = useNavigate()
  useMeta('Masuk')
  if (token.get('access')) return <Navigate to="/kelola" replace />

  async function submit(e) {
    e.preventDefault()
    setGalat('')
    try {
      token.set(await api('auth/token/', { method: 'POST', body: Object.fromEntries(new FormData(e.target)) }))
      navigate('/kelola')
    } catch (err) {
      setGalat(err.status === 401 ? 'Nama pengguna atau kata sandi salah.' : 'Tidak dapat menghubungi server.')
    }
  }

  return (
    <section className="wadah">
      <h1>Masuk pengurus</h1>
      <form className="formulir" onSubmit={submit}>
        <label>Nama pengguna<input name="username" required autoComplete="username" /></label>
        <label>Kata sandi<input name="password" type="password" required autoComplete="current-password" /></label>
        <button className="tombol">Masuk</button>
        <p className="galat" role="alert">{galat}</p>
      </form>
    </section>
  )
}

// datetime-local memakai waktu lokal tanpa zona
const keInput = (iso) => {
  const d = iso ? new Date(iso) : new Date()
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

function FormBerita({ awal, selesai, batal }) {
  const [galat, setGalat] = useState({})
  async function submit(e) {
    e.preventDefault()
    const data = new FormData(e.target)
    if (!data.get('sampul')?.size) data.delete('sampul')
    data.set('tanggal_terbit', new Date(data.get('tanggal_terbit')).toISOString())
    try {
      await api(awal.id ? `kelola/berita/${awal.id}/` : 'kelola/berita/', {
        method: awal.id ? 'PATCH' : 'POST', body: data, auth: true,
      })
      selesai()
    } catch (err) {
      setGalat(err.data || { detail: ['Gagal menyimpan.'] })
    }
  }
  const salah = (n) => galat[n] && <span className="galat">{[].concat(galat[n]).join(' ')}</span>
  return (
    <form className="formulir" onSubmit={submit}>
      <h3>{awal.id ? 'Ubah berita' : 'Tambah berita'}</h3>
      <label>Judul<input name="judul" defaultValue={awal.judul} required />{salah('judul')}</label>
      <label>Ringkasan<input name="ringkasan" defaultValue={awal.ringkasan} required maxLength="300" />{salah('ringkasan')}</label>
      <label>Isi<textarea name="isi" rows="8" defaultValue={awal.isi} required />{salah('isi')}</label>
      <label>Sampul (maks. 4 MB)<input name="sampul" type="file" accept="image/*" />{salah('sampul')}</label>
      <label>Tanggal terbit<input name="tanggal_terbit" type="datetime-local" defaultValue={keInput(awal.tanggal_terbit)} required /></label>
      <label>Status
        <select name="status" defaultValue={awal.status || 'draf'}><option value="draf">Draf</option><option value="terbit">Terbit</option></select>
      </label>
      {salah('detail')}
      <div className="aksi"><button className="tombol">Simpan</button><button type="button" onClick={batal}>Batal</button></div>
    </form>
  )
}

export function Kelola() {
  const navigate = useNavigate()
  const [data, setData] = useState()
  const [galat, setGalat] = useState('')
  const [edit, setEdit] = useState(null)
  useMeta('Kelola')

  const keluar = useCallback(() => { token.clear(); navigate('/masuk') }, [navigate])
  const tangani = useCallback((err) => {
    if (err.status === 401) keluar()
    else setGalat(err.status === 403 ? 'Akun ini bukan akun staf.' : 'Terjadi kesalahan. Coba lagi.')
  }, [keluar])
  const muat = useCallback(async () => {
    try {
      const berita = await api('kelola/berita/', { auth: true })
      const pesan = await api('kelola/pesan/', { auth: true })
      setData({ berita, pesan })
    } catch (err) { tangani(err) }
  }, [tangani])
  const punyaToken = !!token.get('access')
  useEffect(() => { if (punyaToken) muat() }, [muat, punyaToken])

  if (!punyaToken) return <Navigate to="/masuk" replace />
  const aksi = (path, method) => api(path, { method, auth: true }).then(muat).catch(tangani)

  return (
    <section className="wadah">
      <div className="bar"><h1>Kelola website</h1><button className="tombol" onClick={keluar}>Keluar</button></div>
      {galat && <p className="galat" role="alert">{galat}</p>}
      {!data ? !galat && <p>Memuat…</p> : (
        <>
          <h2>Berita</h2>
          {edit
            ? <FormBerita key={edit.id || 'baru'} awal={edit} batal={() => setEdit(null)} selesai={() => { setEdit(null); muat() }} />
            : <button className="tombol" onClick={() => setEdit({})}>Tambah berita</button>}
          <div className="gulir">
            <table>
              <thead><tr><th>Judul</th><th>Status</th><th>Tanggal</th><th>Aksi</th></tr></thead>
              <tbody>
                {data.berita.map((b) => (
                  <tr key={b.id}>
                    <td>{b.judul}</td><td>{b.status}</td><td>{tanggal(b.tanggal_terbit)}</td>
                    <td className="aksi">
                      <button onClick={() => setEdit(b)}>Ubah</button>
                      <button onClick={() => window.confirm(`Hapus "${b.judul}"?`) && aksi(`kelola/berita/${b.id}/`, 'DELETE')}>Hapus</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2>Pesan masuk ({data.pesan.filter((p) => !p.sudah_dibaca).length} belum dibaca)</h2>
          <ul className="agenda">
            {data.pesan.map((p) => (
              <li key={p.id} className={p.sudah_dibaca ? '' : 'baru'}>
                <strong>{p.sudah_dibaca ? '' : '● '}{p.subjek}</strong>
                <span>{p.nama} · {p.email} · {tanggal(p.waktu_kirim)}</span>
                <p>{p.pesan}</p>
                {!p.sudah_dibaca && <button onClick={() => aksi(`kelola/pesan/${p.id}/dibaca/`, 'POST')}>Tandai sudah dibaca</button>}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}

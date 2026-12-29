import { useEffect, useState } from 'react'

const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export class ApiError extends Error {
  constructor(status, data) {
    super(data?.detail || `Permintaan gagal (${status})`)
    this.status = status
    this.data = data
  }
}

// Token disimpan di sessionStorage: hilang saat tab ditutup.
export const token = {
  get: (k) => sessionStorage.getItem(k),
  set: ({ access, refresh }) => {
    if (access) sessionStorage.setItem('access', access)
    if (refresh) sessionStorage.setItem('refresh', refresh)
  },
  clear: () => sessionStorage.clear(),
}

export async function api(path, { method = 'GET', body, auth = false, retry = true } = {}) {
  const headers = {}
  const isForm = body instanceof FormData
  if (body && !isForm) headers['Content-Type'] = 'application/json'
  if (auth && token.get('access')) headers.Authorization = `Bearer ${token.get('access')}`
  const res = await fetch(`${BASE}/api/${path}`, {
    method,
    headers,
    body: body && !isForm ? JSON.stringify(body) : body,
  })
  if (res.status === 401 && auth && retry && token.get('refresh')) {
    try {
      token.set(await api('auth/token/refresh/', { method: 'POST', body: { refresh: token.get('refresh') } }))
      return api(path, { method, body, auth, retry: false })
    } catch {
      token.clear()
    }
  }
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, data)
  return data
}

export function useApi(path) {
  const [state, setState] = useState({ path, loading: true })
  useEffect(() => {
    let aktif = true
    setState({ path, loading: true })
    api(path)
      .then((data) => aktif && setState({ path, data }))
      .catch((error) => aktif && setState({ path, error }))
    return () => { aktif = false }
  }, [path])
  return state.path === path ? state : { loading: true }
}

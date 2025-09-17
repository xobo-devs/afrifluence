// src/components/dashboard/views/AdminInfluencerList.tsx
'use client'

import { useEffect, useState } from 'react'
import { Plus, Search, Edit3, Trash2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Types basiques (adapte selon ton schéma)
interface Influencer {
  id: string
  username: string
  displayName: string
  verified: boolean
  country: string
  createdAt: string
  instagramFollowers: number
  tiktokFollowers: number
  youtubeSubscribers: number
}

interface InfluencerFormData {
  username: string
  displayName: string
  country: string
  verified?: boolean
}

export default function AdminInfluencerList() {
  const [influencers, setInfluencers] = useState<Influencer[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<Influencer | null>(null)
  const [form, setForm] = useState<InfluencerFormData>({
    username: '',
    displayName: '',
    country: ''
  })
  const [search, setSearch] = useState('')
  const [submitLoading, setSubmitLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)

  // Charger la liste au chargement
  useEffect(() => {
    fetchInfluencers()
  }, [])

  async function fetchInfluencers() {
    setLoading(true)
    try {
      const res = await fetch('/api/influencers')
      const data = await res.json()
      setInfluencers(data.data || [])
    } catch (e) {
      setError('Erreur de chargement')
    }
    setLoading(false)
  }

  // CRUD Handlers
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitLoading(true)
    try {
      if (editing) {
        // EDIT
        await fetch(`/api/influencers/${editing.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        })
      } else {
        // CREATE
        await fetch('/api/influencers', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form)
        })
      }
      setShowForm(false)
      setEditing(null)
      setForm({ username: '', displayName: '', country: '' })
      await fetchInfluencers()
    } catch {
      setError("Erreur lors de l'opération")
    }
    setSubmitLoading(false)
  }

  function openEdit(influencer: Influencer) {
    setEditing(influencer)
    setForm({
      username: influencer.username,
      displayName: influencer.displayName,
      country: influencer.country
    })
    setShowForm(true)
  }

  async function handleDelete(id: string) {
    if (!confirm('Confirmer la suppression ?')) return
    setLoading(true)
    await fetch(`/api/influencers/${id}`, { method: 'DELETE' })
    await fetchInfluencers()
  }

  // Filtrage simple sur username/displayName/country
  const filtered = influencers.filter(
    i =>
      i.username.toLowerCase().includes(search.toLowerCase()) ||
      i.displayName.toLowerCase().includes(search.toLowerCase()) ||
      i.country.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Liste des influenceurs</h2>
        <Button onClick={() => { setShowForm(true); setEditing(null); setForm({ username:'', displayName:'', country:'' }) } } className="bg-blue-600 text-white flex items-center">
          <Plus className="h-4 w-4 mr-2" /> Ajouter
        </Button>
      </div>

      <div className="flex items-center space-x-3 mb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white"
            placeholder="Recherche..."
          />
        </div>
      </div>

      {/* Table de données */}
      <div className="overflow-x-auto rounded-lg border border-slate-700/50 bg-slate-800/30 shadow">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-slate-800 border-b border-slate-700">
              <th className="px-4 py-2 text-left text-slate-300">Handle</th>
              <th className="px-4 py-2 text-left text-slate-300">Nom public</th>
              <th className="px-4 py-2 text-left text-slate-300">Pays</th>
              <th className="px-4 py-2 text-left text-slate-300">Insta</th>
              <th className="px-4 py-2 text-left text-slate-300">TikTok</th>
              <th className="px-4 py-2 text-left text-slate-300">YouTube</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="py-10 text-center">
                  <Loader2 className="animate-spin inline h-5 w-5 text-blue-400" />
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-10 text-center text-slate-400">Aucun influenceur trouvé</td>
              </tr>
            ) : (
              filtered.map((i) => (
                <tr key={i.id} className="border-b border-slate-800 hover:bg-slate-800/40">
                  <td className="px-4 py-3 font-mono text-blue-400">@{i.username}</td>
                  <td className="px-4 py-3">{i.displayName}</td>
                  <td className="px-4 py-3">{i.country}</td>
                  <td className="px-4 py-3">{i.instagramFollowers.toLocaleString()}</td>
                  <td className="px-4 py-3">{i.tiktokFollowers.toLocaleString()}</td>
                  <td className="px-4 py-3">{i.youtubeSubscribers.toLocaleString()}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <Button size="icon" variant="ghost" onClick={() => openEdit(i)}><Edit3 className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => handleDelete(i.id)}><Trash2 className="h-4 w-4 text-red-400" /></Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Formulaire : création/édition */}
      {showForm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-slate-900 p-8 rounded-xl shadow-lg w-full max-w-md space-y-5 border border-slate-600">
            <h3 className="text-lg text-white font-bold mb-4">
              {editing ? 'Éditer' : 'Ajouter'} un influenceur
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 text-slate-300">Handle *</label>
                <input required disabled={!!editing}
                  value={form.username}
                  onChange={e=>setForm(f=>({...f,username:e.target.value}))}
                  className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="block mb-1 text-slate-300">Nom d'affichage *</label>
                <input required
                  value={form.displayName}
                  onChange={e=>setForm(f=>({...f,displayName:e.target.value}))}
                  className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="block mb-1 text-slate-300">Pays *</label>
                <input required
                  value={form.country}
                  onChange={e=>setForm(f=>({...f,country:e.target.value}))}
                  className="w-full px-3 py-2 rounded bg-slate-800 border border-slate-600 text-white"
                />
              </div>
              <div>
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={!!form.verified}
                    onChange={e=>setForm(f=>({...f,verified:e.target.checked}))}
                  /> <span className="text-slate-300">Vérifié</span>
                </label>
              </div>
              <div className="flex gap-2 mt-6">
                <Button disabled={submitLoading} type="submit" className="bg-blue-600 text-white w-full">
                  {submitLoading ? <Loader2 className="animate-spin h-4 w-4 mr-2 inline" /> : null}
                  {editing ? "Mettre à jour" : "Créer"}
                </Button>
                <Button type="button" variant="ghost" className="w-full" onClick={()=>setShowForm(false)}>Annuler</Button>
              </div>
            </form>
            {error && <div className="text-red-400 mt-2 text-sm text-center">{error}</div>}
          </div>
        </div>
      )}
    </div>
  )
}

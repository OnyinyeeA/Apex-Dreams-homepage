import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient.js'

const emptyForm = {
  name: '', tagline: '', description: '', image_url: '',
  abv: '', volume: '', status: 'draft', display_order: 0,
}

export default function ProductsTab() {
  const [products, setProducts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    const { data, error: loadError } = await supabase
      .from('products')
      .select('*')
      .order('display_order', { ascending: true })
    if (!loadError) setProducts(data ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const payload = { ...form, display_order: Number(form.display_order) || 0 }
    const { error: saveError } = editingId
      ? await supabase.from('products').update(payload).eq('id', editingId)
      : await supabase.from('products').insert(payload)
    setSaving(false)
    if (saveError) { setError(saveError.message); return }
    setForm(emptyForm)
    setEditingId(null)
    load()
  }

  const handleEdit = (p) => {
    setEditingId(p.id)
    setForm({
      name: p.name ?? '', tagline: p.tagline ?? '', description: p.description ?? '',
      image_url: p.image_url ?? '', abv: p.abv ?? '', volume: p.volume ?? '',
      status: p.status ?? 'draft', display_order: p.display_order ?? 0,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancel = () => { setEditingId(null); setForm(emptyForm) }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return
    const { error: deleteError } = await supabase.from('products').delete().eq('id', id)
    if (!deleteError) load()
  }

  return (
    <div className="admin-panel">
      <form className="admin-form" onSubmit={handleSubmit}>
        <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
        <div className="admin-form-grid">
          <div className="field">
            <label htmlFor="p-name">Name *</label>
            <input id="p-name" name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="p-tagline">Tagline</label>
            <input id="p-tagline" name="tagline" value={form.tagline} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="p-abv">ABV</label>
            <input id="p-abv" name="abv" value={form.abv} onChange={handleChange} placeholder="e.g. 30%" />
          </div>
          <div className="field">
            <label htmlFor="p-volume">Volume</label>
            <input id="p-volume" name="volume" value={form.volume} onChange={handleChange} placeholder="e.g. 200ml" />
          </div>
          <div className="field">
            <label htmlFor="p-image">Image URL</label>
            <input id="p-image" name="image_url" value={form.image_url} onChange={handleChange} placeholder="/images/your-photo.jpeg" />
          </div>
          <div className="field">
            <label htmlFor="p-order">Display Order</label>
            <input id="p-order" name="display_order" type="number" value={form.display_order} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="p-status">Status</label>
            <select id="p-status" name="status" value={form.status} onChange={handleChange}>
              <option value="draft">Draft — hidden from the site</option>
              <option value="coming_soon">Coming Soon page</option>
              <option value="published">Published — Our Bitters page</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="p-description">Description</label>
          <textarea id="p-description" name="description" rows="3" value={form.description} onChange={handleChange} />
        </div>
        {error && <p style={{ color: '#e0a15c' }}>{error}</p>}
        <div className="btn-row">
          <button className="btn btn-gold" type="submit" disabled={saving}>
            {saving ? 'Saving…' : editingId ? 'Update Product' : 'Add Product'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-outline" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </form>

      <h3 style={{ marginTop: '2.5rem' }}>All Products</h3>
      {loading ? (
        <p>Loading…</p>
      ) : products.length === 0 ? (
        <p>No products yet — add your first one above.</p>
      ) : (
        <div className="admin-table">
          {products.map((p) => (
            <div className="admin-row" key={p.id}>
              <div>
                <strong>{p.name}</strong>
                <span className={`status-pill status-${p.status}`}>{p.status.replace('_', ' ')}</span>
              </div>
              <div className="btn-row">
                <button className="btn btn-outline" onClick={() => handleEdit(p)}>Edit</button>
                <button className="btn btn-outline" onClick={() => handleDelete(p.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

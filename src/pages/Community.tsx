import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import CatImage from '../components/CatImage'
import { breeds } from '../data/breeds'
import { useWhisker } from '../context/WhiskerContext'

function resizeImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Could not read file'))
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const maxDim = 900
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        if (!ctx) return resolve(String(reader.result))
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.82))
      }
      img.onerror = () => reject(new Error('Invalid image'))
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

export default function Community() {
  const {
    posts,
    addPost,
    deletePost,
    toggleLikePost,
    addComment,
    refreshPosts,
    cloudMode,
    syncingPosts,
    user,
  } = useWhisker()

  const [caption, setCaption] = useState('')
  const [breedTag, setBreedTag] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [uploadedPreview, setUploadedPreview] = useState('')
  const [filterTag, setFilterTag] = useState('All')
  const [sortBy, setSortBy] = useState<'newest' | 'liked'>('newest')
  const [posting, setPosting] = useState(false)
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({})

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const dataUrl = await resizeImageFile(file)
      setUploadedPreview(dataUrl)
      setImageUrl('')
    } catch {
      setUploadedPreview('')
    }
  }

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault()
    if (!caption.trim()) return
    setPosting(true)
    await addPost(caption, breedTag, uploadedPreview || imageUrl)
    setPosting(false)
    setCaption('')
    setBreedTag('')
    setImageUrl('')
    setUploadedPreview('')
  }

  const tags = ['All', ...Array.from(new Set(posts.map((p) => p.breedTag)))]

  const visiblePosts = posts
    .filter((p) => filterTag === 'All' || p.breedTag === filterTag)
    .slice()
    .sort((a, b) => (sortBy === 'liked' ? b.likes - a.likes : 0))

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <div className="card-meta-row">
          <span className="eyebrow">WHISKER COMMUNITY</span>
          <span className="sync-badge">
            {cloudMode === 'supabase' ? '● Live Cloud Sync' : '○ Local Storage Mode'}
          </span>
        </div>
        <h1>
          Share your <em>cat moments</em>
        </h1>
        <p className="lead">
          Upload a cat snapshot or paste a photo link, tag their breed, and swap notes with fellow
          readers.
          {user
            ? ` Posting as ${user.name} (${user.handle}).`
            : ' Sign in on the Profile page to customise your handle.'}
        </p>
      </div>

      <form className="editorial-card composer-form" onSubmit={handleCreate}>
        <span className="eyebrow">NEW COMMUNITY POST</span>
        <div className="composer-grid">
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption about your cat..."
            required
          />
          <input
            type="text"
            list="whisker-breed-tags"
            value={breedTag}
            onChange={(e) => setBreedTag(e.target.value)}
            placeholder="Breed tag (e.g. Maine Coon, Rescue Tabby)"
          />
          <datalist id="whisker-breed-tags">
            {breeds.map((b) => (
              <option key={b.id} value={b.name} />
            ))}
            <option value="Rescue Tabby" />
            <option value="Domestic Shorthair" />
          </datalist>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => {
              setImageUrl(e.target.value)
              setUploadedPreview('')
            }}
            placeholder="Photo URL (or upload a file below)"
          />
        </div>

        <div className="composer-actions">
          <label className="upload-pill">
            <span>📷 Upload photo</span>
            <input type="file" accept="image/*" onChange={handleFileChange} />
          </label>
          {uploadedPreview && (
            <span className="muted-small">
              Photo ready ✓{' '}
              <button
                type="button"
                className="link-btn"
                onClick={() => setUploadedPreview('')}
              >
                Remove
              </button>
            </span>
          )}
          <button type="submit" className="button button-dark" disabled={posting}>
            {posting ? 'Publishing...' : 'Publish photo post'}
          </button>
        </div>
      </form>

      <div className="results-bar" style={{ marginTop: 28 }}>
        <div className="preset-chips">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              className={filterTag === t ? 'picker-chip active' : 'picker-chip'}
              onClick={() => setFilterTag(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="results-actions">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'newest' | 'liked')}
            aria-label="Sort community posts"
            className="compact-select"
          >
            <option value="newest">Newest first</option>
            <option value="liked">Most liked</option>
          </select>
          {cloudMode === 'supabase' && (
            <button
              type="button"
              className="mini-btn"
              onClick={() => void refreshPosts()}
              disabled={syncingPosts}
            >
              {syncingPosts ? 'Syncing...' : '↻ Refresh'}
            </button>
          )}
        </div>
      </div>

      <div className="community-grid">
        {visiblePosts.map((post) => {
          const canDelete =
            post.id.startsWith('post-17') || (user && post.handle === user.handle)
          return (
            <article key={post.id} className="community-card">
              <CatImage src={post.image} fallbackSrc={post.fallbackImage} alt={post.caption} />
              <div className="community-body">
                <div className="card-meta-row">
                  <div>
                    <strong>{post.author}</strong>{' '}
                    <span className="muted-small">
                      {post.handle} · {post.createdAt}
                    </span>
                  </div>
                  <span className="pill">{post.breedTag}</span>
                </div>
                <p>{post.caption}</p>
                <div className="card-footer-actions" style={{ marginBottom: 10 }}>
                  <button
                    type="button"
                    className={post.liked ? 'mini-btn active' : 'mini-btn'}
                    onClick={() => toggleLikePost(post.id)}
                  >
                    {post.liked ? '♥' : '♡'} {post.likes} likes
                  </button>
                  {canDelete && (
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => deletePost(post.id)}
                    >
                      Delete
                    </button>
                  )}
                </div>

                <div className="comments-list">
                  {post.comments.map((c) => (
                    <p key={c.id} className="comment-row">
                      <strong>{c.author}:</strong> {c.text}{' '}
                      <span className="muted-small">· {c.time}</span>
                    </p>
                  ))}
                  <form
                    className="comment-form"
                    onSubmit={(e) => {
                      e.preventDefault()
                      void addComment(post.id, commentDrafts[post.id] || '')
                      setCommentDrafts((curr) => ({ ...curr, [post.id]: '' }))
                    }}
                  >
                    <input
                      type="text"
                      value={commentDrafts[post.id] || ''}
                      onChange={(e) =>
                        setCommentDrafts((curr) => ({ ...curr, [post.id]: e.target.value }))
                      }
                      placeholder="Add a warm comment..."
                    />
                    <button type="submit" className="mini-btn">
                      Post
                    </button>
                  </form>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}

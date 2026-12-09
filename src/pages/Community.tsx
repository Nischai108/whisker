import { useState } from 'react'
import type { FormEvent } from 'react'
import { useWhisker } from '../context/WhiskerContext'

export default function Community() {
  const { posts, addPost, toggleLikePost, addComment, user } = useWhisker()
  const [caption, setCaption] = useState('')
  const [breedTag, setBreedTag] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({})

  const handleCreate = (e: FormEvent) => {
    e.preventDefault()
    if (!caption.trim()) return
    addPost(caption, breedTag, imageUrl)
    setCaption('')
    setBreedTag('')
    setImageUrl('')
  }

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">WHISKER COMMUNITY</span>
        <h1>Share your <em>cat moments</em></h1>
        <p className="lead">
          Post a favourite cat photo, tag their breed, and swap notes with fellow readers.
          {user ? ` Posting as ${user.name} (${user.handle}).` : ' Sign in on the Profile page to customise your handle.'}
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
            value={breedTag}
            onChange={(e) => setBreedTag(e.target.value)}
            placeholder="Breed tag (e.g. Maine Coon, Rescue Tabby)"
          />
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Photo URL (optional — defaults to a sample portrait)"
          />
        </div>
        <button type="submit" className="button button-dark">Publish photo post</button>
      </form>

      <div className="community-grid">
        {posts.map((post) => (
          <article key={post.id} className="community-card">
            <img src={post.image} alt={post.caption} loading="lazy" />
            <div className="community-body">
              <div className="card-meta-row">
                <div>
                  <strong>{post.author}</strong>{' '}
                  <span className="muted-small">{post.handle} · {post.createdAt}</span>
                </div>
                <span className="pill">{post.breedTag}</span>
              </div>
              <p>{post.caption}</p>
              <button
                type="button"
                className={post.liked ? 'mini-btn active' : 'mini-btn'}
                onClick={() => toggleLikePost(post.id)}
              >
                {post.liked ? '♥' : '♡'} {post.likes} likes
              </button>

              <div className="comments-list">
                {post.comments.map((c) => (
                  <p key={c.id} className="comment-row">
                    <strong>{c.author}:</strong> {c.text}
                  </p>
                ))}
                <form
                  className="comment-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    addComment(post.id, commentDrafts[post.id] || '')
                    setCommentDrafts((curr) => ({ ...curr, [post.id]: '' }))
                  }}
                >
                  <input
                    type="text"
                    value={commentDrafts[post.id] || ''}
                    onChange={(e) => setCommentDrafts((curr) => ({ ...curr, [post.id]: e.target.value }))}
                    placeholder="Add a warm comment..."
                  />
                  <button type="submit" className="mini-btn">Post</button>
                </form>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

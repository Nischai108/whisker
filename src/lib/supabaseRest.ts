export interface CloudPostRow {
  id: string
  author: string
  handle: string
  breed_tag: string
  caption: string
  image_url: string
  likes: number
  created_at: string
}

export interface CloudCommentRow {
  id: string
  post_id: string
  author: string
  body: string
  created_at: string
}

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/$/, '')
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

function headers(extra?: Record<string, string>) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  }
}

export async function fetchCloudFeed(): Promise<{
  posts: CloudPostRow[]
  comments: CloudCommentRow[]
} | null> {
  if (!isSupabaseConfigured) return null
  try {
    const [postsRes, commentsRes] = await Promise.all([
      fetch(`${SUPABASE_URL}/rest/v1/whisker_posts?select=*&order=created_at.desc&limit=50`, {
        headers: headers(),
      }),
      fetch(`${SUPABASE_URL}/rest/v1/whisker_comments?select=*&order=created_at.asc&limit=200`, {
        headers: headers(),
      }),
    ])
    if (!postsRes.ok || !commentsRes.ok) return null
    const posts = (await postsRes.json()) as CloudPostRow[]
    const comments = (await commentsRes.json()) as CloudCommentRow[]
    return { posts, comments }
  } catch {
    return null
  }
}

export async function createCloudPost(row: {
  id: string
  author: string
  handle: string
  breed_tag: string
  caption: string
  image_url: string
}): Promise<boolean> {
  if (!isSupabaseConfigured) return false
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/whisker_posts`, {
      method: 'POST',
      headers: headers({ Prefer: 'return=minimal' }),
      body: JSON.stringify({ ...row, likes: 1 }),
    })
    return res.ok
  } catch {
    return false
  }
}

export async function updateCloudPostLikes(id: string, likes: number): Promise<boolean> {
  if (!isSupabaseConfigured) return false
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/whisker_posts?id=eq.${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        headers: headers({ Prefer: 'return=minimal' }),
        body: JSON.stringify({ likes }),
      }
    )
    return res.ok
  } catch {
    return false
  }
}

export async function createCloudComment(row: {
  id: string
  post_id: string
  author: string
  body: string
}): Promise<boolean> {
  if (!isSupabaseConfigured) return false
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/whisker_comments`, {
      method: 'POST',
      headers: headers({ Prefer: 'return=minimal' }),
      body: JSON.stringify(row),
    })
    return res.ok
  } catch {
    return false
  }
}

export async function subscribeNewsletterCloud(email: string): Promise<'cloud' | 'local'> {
  const normalized = email.trim().toLowerCase()
  if (isSupabaseConfigured) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/whisker_newsletter`, {
        method: 'POST',
        headers: headers({ Prefer: 'return=minimal' }),
        body: JSON.stringify({ email: normalized }),
      })
      if (res.ok || res.status === 409) return 'cloud'
    } catch {
      // fall back to local storage
    }
  }
  try {
    const prev = JSON.parse(localStorage.getItem('whisker-newsletter-emails') || '[]') as string[]
    if (!prev.includes(normalized)) {
      localStorage.setItem('whisker-newsletter-emails', JSON.stringify([...prev, normalized]))
    }
  } catch {
    // ignore storage quota errors
  }
  return 'local'
}

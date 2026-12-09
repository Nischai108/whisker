import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { initialCommunityPosts } from '../data/editorial'
import type { CommunityComment, CommunityPost } from '../data/editorial'
import { supabase } from '../lib/supabase'

export type UserProfile = {
  name: string
  handle: string
  bio: string
  catName: string
  joinedAt: string
}

type DbPostRow = {
  id: string
  author: string
  handle: string
  breed_tag: string
  image: string
  caption: string
  likes: number
  comments: CommunityComment[] | null
  created_at: string
}

type WhiskerContextValue = {
  savedBreeds: string[]
  toggleSavedBreed: (id: string) => void
  savedArticles: string[]
  toggleSavedArticle: (id: string) => void
  recentlyViewed: string[]
  markViewedBreed: (id: string) => void
  compareIds: string[]
  toggleCompare: (id: string) => void
  clearCompare: () => void
  darkMode: boolean
  toggleDarkMode: () => void
  user: UserProfile | null
  loginUser: (profile: Omit<UserProfile, 'joinedAt'>) => void
  logoutUser: () => void
  posts: CommunityPost[]
  addPost: (caption: string, breedTag: string, imageUrl: string) => Promise<void>
  toggleLikePost: (postId: string) => Promise<void>
  addComment: (postId: string, text: string) => Promise<void>
  badges: string[]
  unlockBadge: (badge: string) => void
}

const WhiskerContext = createContext<WhiskerContextValue | null>(null)

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function WhiskerProvider({ children }: { children: ReactNode }) {
  const [savedBreeds, setSavedBreeds] = useState<string[]>(() =>
    readStorage('whisker-favourites', []),
  )
  const [savedArticles, setSavedArticles] = useState<string[]>(() =>
    readStorage('whisker-saved-articles', []),
  )
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage('whisker-recent-breeds', []),
  )
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorage('whisker-compare', ['maine-coon', 'ragdoll']),
  )
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    readStorage('whisker-dark-mode', false),
  )
  const [user, setUser] = useState<UserProfile | null>(() =>
    readStorage('whisker-user', null),
  )
  const [likedPostIds, setLikedPostIds] = useState<string[]>(() =>
    readStorage('whisker-liked-posts', []),
  )
  const [posts, setPosts] = useState<CommunityPost[]>(() =>
    readStorage('whisker-community-posts', initialCommunityPosts),
  )
  const [badges, setBadges] = useState<string[]>(() =>
    readStorage('whisker-badges', []),
  )

  useEffect(() => {
    localStorage.setItem('whisker-favourites', JSON.stringify(savedBreeds))
  }, [savedBreeds])

  useEffect(() => {
    localStorage.setItem('whisker-saved-articles', JSON.stringify(savedArticles))
  }, [savedArticles])

  useEffect(() => {
    localStorage.setItem('whisker-recent-breeds', JSON.stringify(recentlyViewed))
  }, [recentlyViewed])

  useEffect(() => {
    localStorage.setItem('whisker-compare', JSON.stringify(compareIds))
  }, [compareIds])

  useEffect(() => {
    localStorage.setItem('whisker-dark-mode', JSON.stringify(darkMode))
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('whisker-user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    localStorage.setItem('whisker-liked-posts', JSON.stringify(likedPostIds))
  }, [likedPostIds])

  useEffect(() => {
    if (!supabase) {
      localStorage.setItem('whisker-community-posts', JSON.stringify(posts))
    }
  }, [posts])

  useEffect(() => {
    localStorage.setItem('whisker-badges', JSON.stringify(badges))
  }, [badges])

  useEffect(() => {
    const client = supabase
    if (!client) return
    let active = true

    const fetchPosts = async () => {
      const { data, error } = await client
        .from('community_posts')
        .select('*')
        .order('created_at', { ascending: false })

      if (!active || error || !data) return

      const mapped: CommunityPost[] = (data as DbPostRow[]).map((row) => ({
        id: row.id,
        author: row.author,
        handle: row.handle,
        breedTag: row.breed_tag,
        image: row.image,
        caption: row.caption,
        createdAt: new Date(row.created_at).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
        }),
        likes: row.likes,
        liked: likedPostIds.includes(row.id),
        comments: Array.isArray(row.comments) ? row.comments : [],
      }))

      setPosts(mapped.length > 0 ? mapped : initialCommunityPosts)
    }

    fetchPosts()
    return () => {
      active = false
    }
  }, [])

  const toggleSavedBreed = (id: string) =>
    setSavedBreeds((curr) => (curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id]))

  const toggleSavedArticle = (id: string) =>
    setSavedArticles((curr) => (curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id]))

  const markViewedBreed = (id: string) =>
    setRecentlyViewed((curr) => [id, ...curr.filter((x) => x !== id)].slice(0, 6))

  const toggleCompare = (id: string) =>
    setCompareIds((curr) => {
      if (curr.includes(id)) return curr.filter((x) => x !== id)
      if (curr.length >= 3) return [...curr.slice(1), id]
      return [...curr, id]
    })

  const clearCompare = () => setCompareIds([])
  const toggleDarkMode = () => setDarkMode((v) => !v)

  const loginUser = (profile: Omit<UserProfile, 'joinedAt'>) => {
    setUser({
      ...profile,
      joinedAt: new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }),
    })
  }

  const logoutUser = () => setUser(null)

  const addPost = async (caption: string, breedTag: string, imageUrl: string) => {
    const author = user?.name || 'Guest Cat Lover'
    const handle = user?.handle || '@whisker_guest'
    const finalBreed = breedTag.trim() || 'Domestic Cat'
    const finalImage =
      imageUrl.trim() || 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1000'
    const cleanCaption = caption.trim()

    const client = supabase
    if (client) {
      const { data, error } = await client
        .from('community_posts')
        .insert({
          author,
          handle,
          breed_tag: finalBreed,
          image: finalImage,
          caption: cleanCaption,
          likes: 1,
          comments: [],
        })
        .select()
        .single()

      if (!error && data) {
        const row = data as DbPostRow
        setLikedPostIds((curr) => [...curr, row.id])
        const inserted: CommunityPost = {
          id: row.id,
          author: row.author,
          handle: row.handle,
          breedTag: row.breed_tag,
          image: row.image,
          caption: row.caption,
          createdAt: 'Just now',
          likes: row.likes,
          liked: true,
          comments: [],
        }
        setPosts((curr) => [inserted, ...curr.filter((p) => !p.id.startsWith('post-'))])
        return
      }
    }

    const localPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author,
      handle,
      breedTag: finalBreed,
      image: finalImage,
      caption: cleanCaption,
      createdAt: 'Just now',
      likes: 1,
      liked: true,
      comments: [],
    }
    setPosts((curr) => [localPost, ...curr])
  }

  const toggleLikePost = async (postId: string) => {
    const target = posts.find((p) => p.id === postId)
    if (!target) return

    const nextLiked = !target.liked
    const nextLikes = nextLiked ? target.likes + 1 : Math.max(0, target.likes - 1)

    setPosts((curr) =>
      curr.map((p) => (p.id === postId ? { ...p, liked: nextLiked, likes: nextLikes } : p)),
    )
    setLikedPostIds((curr) =>
      nextLiked ? [...new Set([...curr, postId])] : curr.filter((id) => id !== postId),
    )

    const client = supabase
    if (client && !postId.startsWith('post-')) {
      await client.from('community_posts').update({ likes: nextLikes }).eq('id', postId)
    }
  }

  const addComment = async (postId: string, text: string) => {
    const clean = text.trim()
    if (!clean) return
    const target = posts.find((p) => p.id === postId)
    if (!target) return

    const author = user?.name || 'Whisker Reader'
    const nextComments: CommunityComment[] = [
      ...target.comments,
      { id: `c-${Date.now()}`, author, text: clean, time: 'Just now' },
    ]

    setPosts((curr) =>
      curr.map((p) => (p.id === postId ? { ...p, comments: nextComments } : p)),
    )

    const client = supabase
    if (client && !postId.startsWith('post-')) {
      await client
        .from('community_posts')
        .update({ comments: nextComments })
        .eq('id', postId)
    }
  }

  const unlockBadge = (badge: string) =>
    setBadges((curr) => (curr.includes(badge) ? curr : [...curr, badge]))

  return (
    <WhiskerContext.Provider
      value={{
        savedBreeds,
        toggleSavedBreed,
        savedArticles,
        toggleSavedArticle,
        recentlyViewed,
        markViewedBreed,
        compareIds,
        toggleCompare,
        clearCompare,
        darkMode,
        toggleDarkMode,
        user,
        loginUser,
        logoutUser,
        posts,
        addPost,
        toggleLikePost,
        addComment,
        badges,
        unlockBadge,
      }}
    >
      {children}
    </WhiskerContext.Provider>
  )
}

export function useWhisker() {
  const ctx = useContext(WhiskerContext)
  if (!ctx) throw new Error('useWhisker must be used inside WhiskerProvider')
  return ctx
}
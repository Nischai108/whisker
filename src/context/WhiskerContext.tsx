import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { initialCommunityPosts } from '../data/editorial'
import type { CommunityPost } from '../data/editorial'
import {
  createCloudComment,
  createCloudPost,
  fetchCloudFeed,
  isSupabaseConfigured,
  updateCloudPostLikes,
} from '../lib/supabaseRest'

export interface UserProfile {
  name: string
  handle: string
  catName: string
  bio: string
  joinedAt: string
}

export interface ArcadeScores {
  pawPopBest: number
  breedQuizBest: number
  memoryBestMoves: number | null
  triviaBest: number
}

interface WhiskerContextType {
  theme: 'light' | 'dark'
  toggleTheme: () => void
  savedBreeds: string[]
  toggleSavedBreed: (id: string) => void
  savedArticles: string[]
  toggleSavedArticle: (id: string) => void
  compareIds: string[]
  toggleCompare: (id: string) => void
  setComparePreset: (ids: string[]) => void
  clearCompare: () => void
  recentlyViewed: string[]
  markViewedBreed: (id: string) => void
  user: UserProfile | null
  loginUser: (profile: Omit<UserProfile, 'joinedAt'>) => void
  logoutUser: () => void
  posts: CommunityPost[]
  addPost: (caption: string, breedTag: string, imageUrl: string) => Promise<void>
  deletePost: (postId: string) => void
  toggleLikePost: (postId: string) => void
  addComment: (postId: string, text: string) => Promise<void>
  refreshPosts: () => Promise<void>
  cloudMode: 'supabase' | 'local'
  syncingPosts: boolean
  badges: string[]
  unlockBadge: (badge: string) => void
  arcadeScores: ArcadeScores
  recordArcadeScore: (patch: Partial<ArcadeScores>) => void
  toast: string | null
  showToast: (message: string) => void
}

const WhiskerContext = createContext<WhiskerContextType | null>(null)

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function formatRelativeTime(iso: string): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000))
  if (diffSec < 60) return 'Just now'
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`
  return `${Math.floor(diffSec / 86400)}d ago`
}

export function WhiskerProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    localStorage.getItem('whisker-theme') === 'dark' ? 'dark' : 'light'
  )
  const [savedBreeds, setSavedBreeds] = useState<string[]>(() =>
    readJSON('whisker-saved-breeds', ['maine-coon', 'ragdoll'])
  )
  const [savedArticles, setSavedArticles] = useState<string[]>(() =>
    readJSON('whisker-saved-articles', ['art-slow-blink'])
  )
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readJSON('whisker-compare', ['maine-coon', 'british-shorthair'])
  )
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readJSON('whisker-recent', [])
  )
  const [user, setUser] = useState<UserProfile | null>(() => readJSON('whisker-user', null))
  const [posts, setPosts] = useState<CommunityPost[]>(() =>
    readJSON('whisker-posts-v2', initialCommunityPosts)
  )
  const [badges, setBadges] = useState<string[]>(() => readJSON('whisker-badges', []))
  const [arcadeScores, setArcadeScores] = useState<ArcadeScores>(() =>
    readJSON('whisker-arcade-scores', {
      pawPopBest: 0,
      breedQuizBest: 0,
      memoryBestMoves: null,
      triviaBest: 0,
    })
  )
  const [syncingPosts, setSyncingPosts] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(t)
  }, [toast])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('whisker-theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('whisker-saved-breeds', JSON.stringify(savedBreeds))
  }, [savedBreeds])

  useEffect(() => {
    localStorage.setItem('whisker-saved-articles', JSON.stringify(savedArticles))
  }, [savedArticles])

  useEffect(() => {
    localStorage.setItem('whisker-compare', JSON.stringify(compareIds))
  }, [compareIds])

  useEffect(() => {
    localStorage.setItem('whisker-recent', JSON.stringify(recentlyViewed))
  }, [recentlyViewed])

  useEffect(() => {
    localStorage.setItem('whisker-user', JSON.stringify(user))
  }, [user])

  useEffect(() => {
    try {
      localStorage.setItem('whisker-posts-v2', JSON.stringify(posts))
    } catch {
      // Ignore storage quota if user uploads very large images
    }
  }, [posts])

  useEffect(() => {
    localStorage.setItem('whisker-badges', JSON.stringify(badges))
  }, [badges])

  useEffect(() => {
    localStorage.setItem('whisker-arcade-scores', JSON.stringify(arcadeScores))
  }, [arcadeScores])

  const refreshPosts = useCallback(async () => {
    if (!isSupabaseConfigured) return
    setSyncingPosts(true)
    const feed = await fetchCloudFeed()
    if (feed && feed.posts.length > 0) {
      const commentsByPost = new Map<string, CommunityPost['comments']>()
      for (const c of feed.comments) {
        const list = commentsByPost.get(c.post_id) || []
        list.push({
          id: c.id,
          author: c.author,
          text: c.body,
          time: formatRelativeTime(c.created_at),
        })
        commentsByPost.set(c.post_id, list)
      }
      setPosts(
        feed.posts.map((p) => ({
          id: p.id,
          author: p.author,
          handle: p.handle,
          breedTag: p.breed_tag,
          caption: p.caption,
          image: p.image_url,
          fallbackImage:
            'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85',
          likes: p.likes,
          createdAt: formatRelativeTime(p.created_at),
          comments: commentsByPost.get(p.id) || [],
        }))
      )
    }
    setSyncingPosts(false)
  }, [])

  useEffect(() => {
    if (isSupabaseConfigured) {
      void refreshPosts()
    }
  }, [refreshPosts])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  const toggleSavedBreed = (id: string) =>
    setSavedBreeds((curr) => {
      const exists = curr.includes(id)
      showToast(exists ? 'Removed from saved breeds' : 'Saved breed to favourites ♥')
      return exists ? curr.filter((x) => x !== id) : [...curr, id]
    })

  const toggleSavedArticle = (id: string) =>
    setSavedArticles((curr) => {
      const exists = curr.includes(id)
      showToast(exists ? 'Removed saved story' : 'Saved story to your reading list ♥')
      return exists ? curr.filter((x) => x !== id) : [...curr, id]
    })

  const toggleCompare = (id: string) =>
    setCompareIds((curr) => {
      if (curr.includes(id)) return curr.filter((x) => x !== id)
      if (curr.length >= 3) {
        showToast('Updated comparison tray (max 3 breeds)')
        return [...curr.slice(1), id]
      }
      showToast('Added to Compare')
      return [...curr, id]
    })

  const setComparePreset = (ids: string[]) => {
    setCompareIds(ids.slice(0, 3))
    showToast('Loaded comparison pairing')
  }

  const clearCompare = () => setCompareIds([])

  const markViewedBreed = useCallback((id: string) => {
    setRecentlyViewed((curr) => [id, ...curr.filter((x) => x !== id)].slice(0, 6))
  }, [])

  const loginUser = (profile: Omit<UserProfile, 'joinedAt'>) => {
    setUser({
      ...profile,
      joinedAt: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    })
    showToast(`Welcome, ${profile.name}!`)
  }

  const logoutUser = () => {
    setUser(null)
    showToast('Signed out of local profile')
  }

  const addPost = async (caption: string, breedTag: string, imageUrl: string) => {
    const newId = `post-${Date.now()}`
    const author = user?.name || 'Guest Cat Lover'
    const handle = user?.handle || '@guestcat'
    const tag = breedTag.trim() || 'Domestic Cat'
    const finalImg =
      imageUrl.trim() ||
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85'

    const newPost: CommunityPost = {
      id: newId,
      author,
      handle,
      breedTag: tag,
      caption: caption.trim(),
      image: finalImg,
      fallbackImage:
        'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=85',
      likes: 1,
      liked: true,
      createdAt: 'Just now',
      comments: [],
    }
    setPosts((curr) => [newPost, ...curr])
    if (isSupabaseConfigured) {
      await createCloudPost({
        id: newId,
        author,
        handle,
        breed_tag: tag,
        caption: caption.trim(),
        image_url: finalImg,
      })
    }
    showToast('Published your cat moment 🐾')
  }

  const deletePost = (postId: string) => {
    setPosts((curr) => curr.filter((p) => p.id !== postId))
    showToast('Removed post')
  }

  const toggleLikePost = (postId: string) => {
    setPosts((curr) =>
      curr.map((p) => {
        if (p.id !== postId) return p
        const nextLikes = p.liked ? Math.max(0, p.likes - 1) : p.likes + 1
        if (isSupabaseConfigured) {
          void updateCloudPostLikes(postId, nextLikes)
        }
        return { ...p, liked: !p.liked, likes: nextLikes }
      })
    )
  }

  const addComment = async (postId: string, text: string) => {
    const cleaned = text.trim()
    if (!cleaned) return
    const cid = `c-${Date.now()}`
    const author = user?.name || 'Guest'
    setPosts((curr) =>
      curr.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [...p.comments, { id: cid, author, text: cleaned, time: 'Just now' }],
            }
          : p
      )
    )
    if (isSupabaseConfigured) {
      await createCloudComment({ id: cid, post_id: postId, author, body: cleaned })
    }
  }

  const unlockBadge = (badge: string) =>
    setBadges((curr) => {
      if (curr.includes(badge)) return curr
      showToast(`Unlocked badge: ${badge} ★`)
      return [...curr, badge]
    })

  const recordArcadeScore = (patch: Partial<ArcadeScores>) => {
    setArcadeScores((curr) => ({
      pawPopBest: Math.max(curr.pawPopBest, patch.pawPopBest ?? 0),
      breedQuizBest: Math.max(curr.breedQuizBest, patch.breedQuizBest ?? 0),
      memoryBestMoves:
        patch.memoryBestMoves != null
          ? curr.memoryBestMoves == null
            ? patch.memoryBestMoves
            : Math.min(curr.memoryBestMoves, patch.memoryBestMoves)
          : curr.memoryBestMoves,
      triviaBest: Math.max(curr.triviaBest, patch.triviaBest ?? 0),
    }))
  }

  return (
    <WhiskerContext.Provider
      value={{
        theme,
        toggleTheme,
        savedBreeds,
        toggleSavedBreed,
        savedArticles,
        toggleSavedArticle,
        compareIds,
        toggleCompare,
        setComparePreset,
        clearCompare,
        recentlyViewed,
        markViewedBreed,
        user,
        loginUser,
        logoutUser,
        posts,
        addPost,
        deletePost,
        toggleLikePost,
        addComment,
        refreshPosts,
        cloudMode: isSupabaseConfigured ? 'supabase' : 'local',
        syncingPosts,
        badges,
        unlockBadge,
        arcadeScores,
        recordArcadeScore,
        toast,
        showToast,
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

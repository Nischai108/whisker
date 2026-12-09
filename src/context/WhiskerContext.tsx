import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { initialCommunityPosts } from '../data/editorial'
import type { CommunityPost } from '../data/editorial'

export type UserProfile = {
  name: string
  handle: string
  bio: string
  catName: string
  joinedAt: string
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
  addPost: (caption: string, breedTag: string, imageUrl: string) => void
  toggleLikePost: (postId: string) => void
  addComment: (postId: string, text: string) => void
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
    localStorage.setItem('whisker-community-posts', JSON.stringify(posts))
  }, [posts])

  useEffect(() => {
    localStorage.setItem('whisker-badges', JSON.stringify(badges))
  }, [badges])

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

  const addPost = (caption: string, breedTag: string, imageUrl: string) => {
    const author = user?.name || 'Guest Cat Lover'
    const handle = user?.handle || '@whisker_guest'
    const next: CommunityPost = {
      id: `post-${Date.now()}`,
      author,
      handle,
      breedTag: breedTag || 'Domestic Cat',
      image:
        imageUrl.trim() ||
        'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1000',
      caption: caption.trim(),
      createdAt: 'Just now',
      likes: 1,
      liked: true,
      comments: [],
    }
    setPosts((curr) => [next, ...curr])
  }

  const toggleLikePost = (postId: string) =>
    setPosts((curr) =>
      curr.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? Math.max(0, p.likes - 1) : p.likes + 1 }
          : p,
      ),
    )

  const addComment = (postId: string, text: string) => {
    const clean = text.trim()
    if (!clean) return
    const author = user?.name || 'Whisker Reader'
    setPosts((curr) =>
      curr.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: `c-${Date.now()}`, author, text: clean, time: 'Just now' },
              ],
            }
          : p,
      ),
    )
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

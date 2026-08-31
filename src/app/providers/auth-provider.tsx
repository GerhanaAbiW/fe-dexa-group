import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { login as loginRequest } from '../../features/auth/api/login'
import { register as registerRequest } from '../../features/auth/api/register'
import type { AuthSession, AuthUser, LoginPayload, RegisterPayload } from '../../features/auth/types/auth.types'
import { AuthContext, type AuthContextValue } from './auth-context'

const SESSION_KEY = 'dexa_auth_session'
const TOKEN_KEY = 'dexa_access_token'

const getStoredSession = (): AuthSession | null => {
  try {
    const stored = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY)
    return stored ? JSON.parse(stored) as AuthSession : null
  } catch {
    return null
  }
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<AuthSession | null>(getStoredSession)

  const saveSession = useCallback((nextSession: AuthSession, persist: boolean) => {
    setSession(nextSession)
    const storage = persist ? localStorage : sessionStorage
    const otherStorage = persist ? sessionStorage : localStorage
    otherStorage.removeItem(SESSION_KEY)
    otherStorage.removeItem(TOKEN_KEY)
    storage.setItem(SESSION_KEY, JSON.stringify(nextSession))
    storage.setItem(TOKEN_KEY, nextSession.accessToken)
  }, [])

  const login = useCallback(async (payload: LoginPayload) => {
    const nextSession = await loginRequest(payload)
    saveSession(nextSession, payload.rememberMe)
  }, [saveSession])

  const register = useCallback(async (payload: RegisterPayload) => {
    const nextSession = await registerRequest(payload)
    saveSession(nextSession, true)
  }, [saveSession])

  const logout = useCallback(() => {
    setSession(null)
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(TOKEN_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(TOKEN_KEY)
  }, [])

  const updateUser = useCallback((user: AuthUser) => {
    setSession((current) => {
      if (!current) return current
      const nextSession = { ...current, user }
      if (localStorage.getItem(SESSION_KEY)) localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
      if (sessionStorage.getItem(SESSION_KEY)) sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
      return nextSession
    })
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user: session?.user ?? null,
    isAuthenticated: Boolean(session),
    login,
    register,
    logout,
    updateUser,
  }), [login, logout, register, session, updateUser])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

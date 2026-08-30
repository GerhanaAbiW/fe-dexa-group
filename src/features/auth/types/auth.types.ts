export type UserRole = 'employee' | 'admin'

export interface AuthUser {
  id: string
  name: string
  email: string
  position: string
  phone: string
  role: UserRole
  avatarUrl?: string
}

export interface LoginPayload {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterPayload {
  name: string
  email: string
  position: string
  phoneNumber: string
  password: string
  confirmPassword: string
}

export interface AuthSession {
  accessToken: string
  user: AuthUser
}

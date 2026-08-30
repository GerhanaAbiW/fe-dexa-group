import { authControllerExecute } from '../../../services/generated/attendance/auth/auth'
import type { LoginDto } from '../../../services/generated/attendance/models'
import type { AuthSession, LoginPayload } from '../types/auth.types'

export const login = async (payload: LoginPayload): Promise<AuthSession> => {
  const response = await authControllerExecute({
    email: payload.email,
    password: payload.password,
  } satisfies LoginDto)

  return {
    accessToken: response.accessToken,
    user: {
      id: response.employee.id,
      name: response.employee.name,
      email: response.employee.email,
      position: response.employee.position,
      phone: response.employee.phoneNumber ?? '-',
      role: 'employee',
      ...(response.employee.photoUrl ? { avatarUrl: response.employee.photoUrl } : {}),
    },
  }
}

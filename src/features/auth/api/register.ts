import { employeesControllerCreate } from '../../../services/generated/monitoring/employees/employees'
import type { AuthSession, RegisterPayload } from '../types/auth.types'
import { login } from './login'

export const register = async (payload: RegisterPayload): Promise<AuthSession> => {
  await employeesControllerCreate({
    name: payload.name,
    email: payload.email,
    position: payload.position,
    initialPassword: payload.password,
    ...(payload.phoneNumber.trim() ? { phoneNumber: payload.phoneNumber.trim() } : {}),
  })

  return login({ email: payload.email, password: payload.password, rememberMe: true })
}

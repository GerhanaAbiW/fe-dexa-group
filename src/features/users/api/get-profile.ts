import { profileControllerFind } from '../../../services/generated/attendance/profile/profile'
import type { EmployeeResponseDto } from '../../../services/generated/attendance/models'
import type { EmployeeProfile } from '../types/user.types'

export const mapEmployeeProfile = (profile: EmployeeResponseDto): EmployeeProfile => ({
    id: profile.id,
    name: profile.name,
    email: profile.email,
    position: profile.position,
    phone: profile.phoneNumber ?? '-',
    employeeId: profile.id,
    ...(profile.photoUrl ? { avatarUrl: profile.photoUrl } : {}),
})

export const getProfile = async (): Promise<EmployeeProfile> =>
  mapEmployeeProfile(await profileControllerFind())

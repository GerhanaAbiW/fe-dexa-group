import { AuthShell } from '../components/auth-shell'
import { RegisterForm } from '../components/register-form'

export const RegisterPage = () => (
  <AuthShell eyebrow="Akun baru" title="Daftar Employee Portal" description="Lengkapi data dasar Anda untuk membuat akun karyawan." checkMonitoring>
    <RegisterForm />
  </AuthShell>
)

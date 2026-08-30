import { AuthShell } from '../components/auth-shell'
import { LoginForm } from '../components/login-form'

export const LoginPage = () => (
  <AuthShell eyebrow="Selamat datang kembali" title="Masuk ke akun Anda" description="Gunakan email perusahaan untuk melanjutkan ke Employee Portal.">
    <LoginForm />
  </AuthShell>
)

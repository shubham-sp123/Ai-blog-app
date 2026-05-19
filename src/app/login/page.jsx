import AuthLayout from '../../components/AuthLayout'
import Login from '../../components/Login'

export default function LoginPage() {
  return (
    <AuthLayout authentication={false}>
      <Login />
    </AuthLayout>
  )
}

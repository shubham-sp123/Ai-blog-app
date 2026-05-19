import AuthLayout from '../../components/AuthLayout'
import Signup from '../../components/Signup'

export default function SignupPage() {
  return (
    <AuthLayout authentication={false}>
      <Signup />
    </AuthLayout>
  )
}

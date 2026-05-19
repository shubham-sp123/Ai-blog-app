import EditPost from '../../../views/EditPost'
import AuthLayout from '../../../components/AuthLayout'

export default function EditPostPage() {
  return (
    <AuthLayout authentication>
      <EditPost />
    </AuthLayout>
  )
}

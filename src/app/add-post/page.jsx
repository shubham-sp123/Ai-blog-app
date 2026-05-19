import AddPost from '../../views/AddPost'
import AuthLayout from '../../components/AuthLayout'

export default function AddPostPage() {
  return (
    <AuthLayout authentication>
      <AddPost />
    </AuthLayout>
  )
}

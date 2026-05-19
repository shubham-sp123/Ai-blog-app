import AllPosts from '../../views/AllPost'
import AuthLayout from '../../components/AuthLayout'

export default function AllPostsPage() {
  return (
    <AuthLayout authentication>
      <AllPosts />
    </AuthLayout>
  )
}

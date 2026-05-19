export function publicPost(post) {
  if (!post) return null

  return {
    $id: post.slug,
    title: post.title,
    content: post.content,
    featuredImage: post.featured_image,
    status: post.status,
    userId: post.user_id,
    createdAt: post.created_at,
    updatedAt: post.updated_at,
  }
}

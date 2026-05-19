import React from 'react'
import Link from 'next/link'
import postService from '../services/posts'

function PostCard({ $id, title, featuredImage }) {
    return (
        <Link href={`/post/${$id}`}>
            <div className="
                overflow-hidden rounded-2xl
                border border-white/80
                bg-white/85
                shadow-lg shadow-slate-200/70
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-300/70
            ">
                <div className="aspect-video w-full overflow-hidden bg-slate-100">
                    <img
                        src={postService.getFileDownload(featuredImage)}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                </div>

                <div className="p-4">
                    <h2 className="
                        text-lg font-bold text-slate-950
                        line-clamp-2
                    ">
                        {title}
                    </h2>
                </div>
            </div>
        </Link>
    )
}

export default PostCard

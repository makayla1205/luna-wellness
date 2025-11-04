
import React from 'react';
import { getPost } from '../actions';
import Postform from '../../../components/PostForm';
import EditPostForm from '../../../components/EditPostForm';

export default async function EditPost({params}: {params: {slug: string};}) {
    const { slug } = await params;
    const post = await getPost(slug)
    
    return (
       <div>
        <h1 className="text-2xl">Edit Post: {post?.title}</h1>
        <EditPostForm post={post!} />
       </div>
    )
} 
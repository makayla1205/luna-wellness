'use client'
import { Button } from "@/components/ui/button";
import { deletePost } from "../blog/edit/actions";

const handleDelete = async (postId: string) => {
    await deletePost(postId)
}

export default function DeleteButton({postId}: {postId: string}) {
    return (
        <Button className="hover:bg-resada-green/90" onClick={ (e:any) => handleDelete(postId)}>Delete Post</Button>
    )
}
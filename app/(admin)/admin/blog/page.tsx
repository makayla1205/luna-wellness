
import Link from "next/link";
import { PrismaClient } from '@prisma/client';
import { Button } from "@/components/ui/button";
import DeleteButton from "../components/DeleteButton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Pencil, Trash } from "lucide-react";

const prisma = new PrismaClient();

async function getPosts() {
    const posts = await prisma.post.findMany({
    orderBy: [
        {
            createdAt: 'desc',
        },
    ],
    });
    return posts;
}

export default async function AdminBlog() {
    const posts = await getPosts();
    return (
        <div>
            <Link href="/admin/blog/create"><Button>Create New Post</Button></Link>
            <div className="text-black">
                <table className="table-auto w-full text-left mt-5">
                    <thead>
                        <tr className="border-b">
                        <th>Title</th>
                        <th>Status</th>
                        <th>Update</th>
                        <th>Delete</th>
                        </tr>
                    </thead>
                        <tbody>
                            {posts.map((post) => (
                                <tr key={post.id} className="border-b">
                                    <td>{post.title}</td>
                                    <td className="">{post.published === true ? "Published": "Not Published"}</td>
                                    <td className=""><Link href={`/admin/blog/edit/${post.slug}`}><Button className="bg-cyan-900 m-2"><Pencil/></Button></Link></td>
                                    <td className="">
                                        <AlertDialog>
                                            <AlertDialogTrigger><Button className="bg-red-900"><Trash/></Button></AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the post
                                                    and remove all data from the servers.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction><DeleteButton postId={post.id}/></AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                            </AlertDialog>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                </table>
            </div>
        </div>
    )
}
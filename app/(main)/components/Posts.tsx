'use client'
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardTitle } from '@/components/ui/card';
import { Post, PrismaClient } from '@prisma/client';
import Image from 'next/image';
import Link from 'next/link';
import { use } from 'react';

export default function Posts({posts}: {posts: Promise<{ id: string; title: string; slug: string; excerpt: string | null; content: string; coverUrl: string | null; published: boolean; publishedAt: Date | null; createdAt: Date; updatedAt: Date; }[]>}) {
    const allPosts = use(posts)
    console.log(allPosts)
    return (
        <div>
            <div className='flex justify-center'>
            <div className='grid lg:grid-cols-3 grid-cols-1 gap-5 p-10 w-3/4'>
                {allPosts.map((post) => (
                    <Card key={post.id} className='p-0'>
                        <Image src={post.coverUrl == null ? "" : post.coverUrl}  alt={`Cover image for ${post.title}`} width={800} height={300} className='rounded-t-lg'/>
                        <div className='p-5 pt-0'>
                            <CardTitle className=''>{post.title}</CardTitle>
                            <CardDescription className='mt-3 mb-3'>{post.excerpt}</CardDescription>
                            <Link href={`/blog/${post.slug}`}><Button>Read More</Button></Link>
                        </div>
                        
                    </Card>
                ))}
            </div>
        </div>
        </div>
    )
}
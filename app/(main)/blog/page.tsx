import { PrismaClient } from '@prisma/client';
import Posts from '../components/Posts';
import { Suspense } from 'react';
import PostsSkeleton from '../components/PostsSkeleton';

const prisma = new PrismaClient();

async function getPosts() {
    const posts = await prisma.post.findMany({
    orderBy: [
        {
            publishedAt: 'desc',
        },
    ],
    where: {
        published: true,
    },
    });
    return posts;
}

export default async function Blog() {
    const newposts = getPosts();
    return (
        <div>
          <div className="flex justify-center bg-rosy-brown">
            <div className="p-20 text-center w-7xl">
                <h1 className="text-cream text-6xl">The Lunar Journal</h1>
                <p className="text-cream mt-5">Welcome to The Lunar Journal, a calm space curated by Luna Wellness Co. — where wellness meets reflection. Each post offers mindful insights on nutrition, rest, and daily rituals that help you reconnect with your natural rhythm. Take a breath, slow down, and explore ways to nourish both body and soul.</p>
            </div>
        </div>
        <Suspense fallback = {<PostsSkeleton/>} >
            <Posts posts={newposts} />
        </Suspense>
        </div>
    )
}

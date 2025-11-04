import { PrismaClient } from '@prisma/client';
import Image from 'next/image';

const prisma = new PrismaClient();

async function getPost(slug: string) {
    const post = await prisma.post.findUnique({
    where: {
        slug: slug
    },
    });
    return post;
}

export default async function Blogpost({params}: {params: {slug: string};}) {
    const { slug } = await params;
    const post = await getPost(slug);
    return (
        <div className='flex flex-col items-center content-center text-black'>
            <div className='p-10'>
                 <h1 className='text-4xl text-center mt-10'>{post?.title}</h1>
                 <div>
                    <p className='text-center mt-5'>{post?.publishedAt?.toDateString()} - Sarah Bennett</p>
                </div>
                <div className='flex justify-center mt-10 mb-5'>
                   <Image src={post.coverUrl == null ? "" : post.coverUrl} alt={`Cover image for ${post?.title}`} priority width={4000} height={300} className='w-full lg:w-3/4'/> 
                </div>
                <div className='flex justify-center'>
                <div className='pt-5 prose max-w-none w-full lg:w-3/4' dangerouslySetInnerHTML={{ __html: post?.content! }}>
                </div>
                </div>
            </div>
        </div>
    )
}
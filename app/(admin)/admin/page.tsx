import { PrismaClient } from '@prisma/client';
import React from 'react';
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function Admin() {

const supabase = await createClient()
const { data, error } = await supabase.auth.getUser()
if (error || !data?.user) {
redirect('/login')
}

const prisma = new PrismaClient();
const postCount = await prisma.post.count({});


const publishedCount = await prisma.post.count({
    where: {
        published: true,
    },
    });
 
const draftCount = await prisma.post.count({
    where: {
        published: !true,
    },
    });

return (
    <div>
        <h1 className="text-2xl">Hello {data.user.email}</h1>
       
        <div className='grid lg:grid-cols-3 grid-cols-1 gap-5 mt-5'>
          <Card className=''>
                <CardHeader>
                    <CardTitle>Blog Posts</CardTitle>
                    <CardAction>{postCount}</CardAction>
                </CardHeader>
            </Card>  
            <Card>
                <CardHeader>
                    <CardTitle>Published</CardTitle>
                    <CardAction>{publishedCount}</CardAction>
                </CardHeader>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Drafts</CardTitle>
                    <CardAction>{draftCount}</CardAction>
                </CardHeader>
            </Card> 
            <Link href="/admin/blog"><Button>Manage Posts</Button></Link>   
        </div>
        
    </div>
)
}
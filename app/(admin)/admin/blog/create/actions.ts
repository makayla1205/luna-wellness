
"use server";
import { prisma } from '@/lib/prisma'; // Your Prisma client instance
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
//import { createClient } from '@/utils/supabase/server';

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);
//const supabase = createClient();

export async function createPost(prevState: any, formData: FormData) {
  console.log(formData)
  console.log(prevState)
  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string;
  const excerpt = formData.get('excerpt') as string;
  const content = formData.get('content') as string;
  let publishedb = formData.get('published') as string;
  const published = publishedb == 'true' ? true : false;
  const publishedAt = publishedb ? new Date() : null
  const coverUrl = await uploadImage(formData.get('coverurl'), slug)
  try {    
    const newPost = await prisma.post.create({
      data: {
        title,
        content,
        slug,
        excerpt,
        published,
        coverUrl,
        publishedAt,
      },
    });
    await linkImageToTable(coverUrl, newPost.id)

    revalidatePath('/admin/blog'); // Revalidate the page to show new data
    return {message:"Your post has been created successfully", type:"success"}
    
  } catch (error) {
    console.error('Error creating post:', error);
    return {message:`Error Creating Post: ${error}`, type:"error"}
  }
  return {message:"post created", type:"success"}
    //redirect(`/admin/blog/edit/${slug}`)
}

async function uploadImage(file: any, slug: string) {
  try {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${file.name}`;
    const filePath = `${slug}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('luna-wellness-blog-posts') // Replace with your bucket name
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false, // Set to true if you want to overwrite existing files
      });

    if (error) {
      throw error;
    }

    // Get the public URL of the uploaded image
    const { data: publicUrlData } = supabase.storage
      .from('luna-wellness-blog-posts')
      .getPublicUrl(filePath);

    return publicUrlData.publicUrl;

  } catch (error) {
    console.error('Error uploading image:', error);
    return null;
  }
}

async function linkImageToTable(imageUrl: string, id: string) {
  try {
    const { data, error } = await supabase
      .from('Post') // Replace with your table name
      .update({ coverUrl: imageUrl })
      .eq('id', id)

    if (error) {
      throw error;
    }

    console.log('Image URL linked to user successfully!');
  } catch (error) {
    console.error('Error linking image to table:', error);
  }
}
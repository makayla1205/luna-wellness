'use server'
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { createClient } from '@supabase/supabase-js';
import { Post } from "@prisma/client";

const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_ANON_KEY!);

export async function editPost(prevState: any, formData: FormData) {
        //const coverUrl = await uploadImage(formData.get('coverurl'))
        const id = formData.get('id') as string;
        const title = formData.get('title') as string;
        const slug = formData.get('slug') as string;
        const excerpt = formData.get('excerpt') as string;
        const content = formData.get('content') as string;
        let publishedb = formData.get('published') as string;
        const published = publishedb == 'true' ? true : false;

        const existing = await prisma.post.findUnique({
            where: { id },
        });
        
        if (!existing) return { ok: false, error: { id: ["Post not found"] } };

        if (formData.get('coverurl') !== null) {
            const coverUrl = await uploadImage(formData.get('coverurl'), slug)
            await deleteImage(existing)
            try {
                await prisma.post.update({
                    where: { id },
                    data: {
                        title,
                        content,
                        slug,
                        excerpt,
                        published,
                        coverUrl,
                    },
                });
                //await linkImageToTable(coverUrl, id)
                revalidatePath(`/admin/blog/edit/${slug}`); // Revalidate the page to show new data
                return { message: "Post Updated Successfully", type:"success" };
            } catch (error) {
                console.error('Error creating post:', error);
                return { message: `Error Updating Post: ${error}`, type: "error"};
            }
        } else {
            try {
                await prisma.post.update({
                    where: { id },
                    data: {
                        title,
                        content,
                        slug,
                        excerpt,
                        published,
                        //coverUrl,
                    },
                });
                //await linkImageToTable(coverUrl, id)
                revalidatePath(`/admin/blog/edit/${slug}`); // Revalidate the page to show new data
                return { message: "Post Updated Successfully", type:"success" };
            } catch (error) {
                console.error('Error creating post:', error);
                return { message: `Error Updating Post: ${error}`, type: "error"};
            }
        }
        
        
            
}

export async function getPost(slug: string) {
    const post = await prisma.post.findUnique({
    where: {
        slug: slug
    },
    });
    return post;
}

export async function deletePost(postId: string) {
    try {
        const deletedPost = await prisma.post.delete({
            where: {
                id: postId
            }
        });
        await deleteImage(deletedPost)
        revalidatePath("/admin/blog")
        console.log("Deleted Post:", deletedPost);
    } catch (error) {
        console.error('Error deleting post:', error);
    }
}

export async function deleteImage(post: Post) {
    try {
        const urlParts = post.coverUrl.split('/');
        const filePath = urlParts.slice(urlParts.indexOf('luna-wellness-blog-posts') + 1).join('/');
        console.log(filePath);
        const { data, error } = await supabase.storage
      .from('luna-wellness-blog-posts') // Replace with your bucket name
      .remove([filePath]);
      console.log("Deleted Image:", filePath);
    } catch(error) {
        console.error('Error deleting Image:', error);
    }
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
        upsert: true, // Set to true if you want to overwrite existing files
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
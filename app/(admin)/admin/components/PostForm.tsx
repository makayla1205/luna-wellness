'use client'
import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import TiptapEditor from './Tiptap';
import { editPost } from '../blog/edit/actions';
import Image from 'next/image';
import { Post } from '@prisma/client';

export default function Postform({postData}: {postData: Post}) {
    const post = postData;
    const { handleSubmit, control, register, formState: { errors }, reset, formState, formState: { isSubmitSuccessful },  } = useForm({
            defaultValues: {
                id: post?.id,
                title: post?.title,
                slug: post?.slug,
                excerpt: post?.excerpt,
                content: post?.content,
                published: post?.published,
                coverurl: post?.coverUrl
            }
    });
    
    const onSubmit = async (data) => {
      reset({
              id: data?.id,
              title: data?.title,
              slug: data?.slug,
              excerpt: data?.excerpt,
              content: data?.content,
              published: data?.published,
            },
            {
      });              
      // Handle form submission, e.g., send data to an API
      try {
          const formData = new FormData();
          formData.append("id", data.id )
          formData.append("title", data.title )
          formData.append("slug", data.slug )
          formData.append("excerpt", data.excerpt )
          formData.append("content", data.content )
          formData.append("published", data.published )
          formData.append('coverurl', data.coverurl[0]);
          const result = await editPost(formData);
          console.log("Form Submitted");
          
          } catch (error) {
              console.error('Error submitting form:', error);
          }
              
    };

    console.log(isSubmitSuccessful)

  useEffect(() => {
    if (formState.isSubmitSuccessful) {
      reset({
        id: post?.id,
        title: post?.title,
        slug: post?.slug,
        excerpt: post?.excerpt,
        content: post?.content,
        published: post?.published,
        coverurl: post?.coverUrl
      },
      {
       keepDefaultValues: true 
      })
    }
  }, [isSubmitSuccessful, reset])

    return (
        <form action={handleSubmit(onSubmit)} className='mt-3'>
                <input {...register('id', { required: true })} type="text" name="id" id="id" disabled hidden></input>
                <div className="grid gap-2 mt-3">
                <label className="text-sm font-medium">Title</label>
                <input {...register('title', { required: true })} type="text" name="title" id="title" className="bg-white rounded-xl border px-3 py-2" aria-invalid={errors.title ? "true" : "false"}/>
                </div>
        
                {errors.title?.type === "required" && (
                <p role="alert">Title is required</p>
                )}
        
                <div className="grid gap-2 mt-3">
                <label className="text-sm font-medium">Slug</label>
                <input {...register('slug', { required: true })} name="slug" id="slug" className="bg-white rounded-xl border px-3 py-2" placeholder="gentle-progress" aria-invalid={errors.slug ? "true" : "false"}/>
                <p className="text-xs text-muted-foreground">lowercase, numbers, hyphens</p>
                </div>
        
                {errors.slug?.type === "required" && (
                <p role="alert">Slug is required</p>
                )}
        
                 <div className="grid gap-2 mt-3">
                <label className="text-sm font-medium">Excerpt</label>
                <textarea {...register('excerpt', { required: true })} name="excerpt" id="excerpt" rows={2} className="bg-white rounded-xl border px-3 py-2" placeholder="Short summary…" aria-invalid={errors.excerpt ? "true" : "false"}/>
                </div>
        
                {errors.excerpt?.type === "required" && (
                <p role="alert">Excerpt is required</p>
                )}
        
                  <div className="grid gap-2 mt-3">
                    <label htmlFor="content">Content:</label>
                    <Controller
                      name="content"
                      control={control}
                      render={({ field }) => (
                        <TiptapEditor
                          initialValue={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />
                  </div>
                
                <div className="grid gap-2 mt-3">
                <label className="text-sm font-medium">Current Image</label>
                <Image src={post?.coverUrl} width={300} height={300} alt="cover image"/>
                </div>

                <div className="grid gap-2 mt-3">
                <label className="text-sm font-medium">Upload New Image</label>
                <input {...register('coverurl', { required: false })} type="file" name="coverurl" id="coverurl" className="bg-white rounded-xl border px-3 py-2" placeholder="Post Content…" aria-invalid={errors.image ? "true" : "false"}/>
                </div>
        
                {errors.coverurl?.type === "required" && (
                <p role="alert">Image is required</p>
                )}
        
                <div className="flex items-center gap-2 mt-3">
                <input {...register('published', { required: false })} id="published" name="published" type="checkbox" className="h-4 w-4" aria-invalid={errors.published ? "true" : "false"}/>
                <label htmlFor="published" className="text-sm">Publish</label>
                </div>
                
                <div className="grid gap-2 mt-3">
                  <button type="submit" className="rounded-xl bg-black px-5 py-2.5 text-white w-fit">Update</button>
                </div>
                </form>
    )
}
'use client'
import React, { useActionState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import TiptapEditor from '../../components/Tiptap';
import { createPost } from './actions';
import slugify from 'slugify'
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function NewPost() {
  const { handleSubmit, control, register, formState: { errors }, watch, setValue } = useForm({});
  const [message, formAction, isPending] = useActionState(createPost, null)
  const title = watch('title')
  useEffect(() => {
    if (title) {
      // Slugify the title and set it as the value for the 'slug' field
      setValue('slug', slugify(title, { lower: true, strict: true }));
    } else {
      // Clear the slug if the title is empty
      setValue('slug', '');
    }
  }, [title, setValue]);

  const onSubmit = async (data: any) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title )
      formData.append("slug", data.slug )
      formData.append("excerpt", data.excerpt )
      formData.append("content", data.content )
      formData.append("published", data.published )
      formData.append('coverurl', data.coverurl[0]);

      formAction(formData)
      
      //const result = await createPost(formData);
        //console.log(result);
    } catch (error) {
        console.error('Error submitting form:', error);
    }
  };

    return (
       <div>
        {!isPending && message?.message ? (
        <Alert variant={message?.type === "error"? "destructive" : "default"} className='bg-slate-300'>
          <AlertTitle>{message?.message}</AlertTitle>
        </Alert>
      ) : (
        <p></p>
      )}
        
        
        <h1 className="text-2xl mt-5">Create New Post</h1>


        <form onSubmit={handleSubmit(onSubmit)} className='mt-3'>
    
        <div className="grid gap-2 mt-3">
        <label className="text-md font-medium">Title</label>
        <input {...register('title', { required: true })} type="text" name="title" id="title" className="bg-white rounded-xl border px-3 py-2" placeholder="Gentle Progress" aria-invalid={errors.title ? "true" : "false"}/>
        </div>

        {errors.title?.type === "required" && (
        <p role="alert">Title is required</p>
        )}

        <div className="grid gap-2 mt-3">
        <label className="text-md font-medium">Slug</label>
        <input {...register('slug', { required: true })} name="slug" id="slug" className="bg-white rounded-xl border px-3 py-2" placeholder="gentle-progress" aria-invalid={errors.slug ? "true" : "false"}/>
        <p className="text-xs text-muted-foreground">lowercase, numbers, hyphens</p>
        </div>

        {errors.slug?.type === "required" && (
        <p role="alert">Slug is required</p>
        )}

         <div className="grid gap-2 mt-3">
        <label className="text-md font-medium">Excerpt</label>
        <textarea {...register('excerpt', { required: true })} name="excerpt" id="excerpt" rows={2} className="bg-white rounded-xl border px-3 py-2" placeholder="Short summary…" aria-invalid={errors.excerpt ? "true" : "false"}/>
        </div>

        {errors.excerpt?.type === "required" && (
        <p role="alert">Excerpt is required</p>
        )}

          <div className="grid gap-2 mt-3">
            <label htmlFor="content">Content</label>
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
        <label className="text-sm font-medium">Image</label>
        <input {...register('coverurl', { required: true })} type="file" name="coverurl" id="coverurl" className="bg-white rounded-xl border px-3 py-2" placeholder="Post Content…" aria-invalid={errors.image ? "true" : "false"}/>
        </div>

        {errors.image?.type === "required" && (
        <p role="alert">Image is required</p>
        )}

          <div className="flex items-center gap-2 mt-3">
        <input {...register('published', { required: false })} id="published" name="published" type="checkbox" className="h-4 w-4" aria-invalid={errors.published ? "true" : "false"}/>
        <label htmlFor="published" className="text-md">Publish</label>
        </div>

        <div className="grid gap-2 mt-3">
          <button type="submit" className="rounded-xl bg-black px-5 py-2.5 text-white w-fit">Submit</button>
        </div>
        </form>

       </div>
    )
}
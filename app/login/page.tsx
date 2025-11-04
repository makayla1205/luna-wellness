import { ArrowRightToLine } from 'lucide-react'
import { login, signup } from './actions'
import Link from 'next/link'

export default function LoginPage() {
  return (
    <div className='flex justify-center content-center min-h-screen items-center'>
      <form className='text-cream bg-resada-green w-fit p-10 h-fit rounded-md'>
        <h1 className='text-lg'>Login to Luna Wellness Co.</h1>
       <div className="grid gap-2 mt-3">
        <label className="text-md font-medium" htmlFor="email">Email:</label>
        <input id="email" name="email" type="email" required className='bg-cream w-fit rounded-sm text-lg text-black'/>
       </div>
       <div className="grid gap-2 mt-3">
        <label className="text-md font-medium" htmlFor="password">Password:</label>
      <input id="password" name="password" type="password" required  className='bg-cream w-fit rounded-sm text-lg text-black'/>
       </div>
      <div className="flex gap-3 mt-3">
        <button className="rounded-xl bg-black px-5 py-2.5 text-white w-fit" formAction={login}>Log in</button>
      </div>
      <div className='mt-3'>
        <Link href="/" className='flex gap-3'> 
          <p>Go to Site</p> 
        <ArrowRightToLine/>
       </Link>
       
      </div>
      
      </form>
    </div>
    
  )
}
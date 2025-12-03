'use client'
import { login } from '@/app/actions/auth' 
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className="bg-blue-600 text-white p-2 rounded disabled:bg-gray-400">
      {pending ? 'Logging in...' : 'Login'}
    </button>
  )
}

export default function LoginPage() {
const [state, formAction] = useActionState<{ error: string }, FormData>(
    async (state, formData) => {
        return await login(formData)
    },
    { error: '' }
) 

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form action={formAction} className="bg-white p-8 rounded shadow-md w-96">
        <h2 className="text-2xl font-bold mb-6 text-center">Login into Application</h2>
        
        {state.error && (
          <p className="p-2 mb-4 bg-red-100 text-red-700 rounded border border-red-300">
            {state.error}
          </p>
        )}
        
        <div className="mb-4">
          <label htmlFor="email" className="block mb-1">Email:</label>
          <input name="email" type="email" required className="w-full border p-2 rounded" />
        </div>
        <div className="mb-6">
          <label htmlFor="password" className="block mb-1">Password:</label>
          <input name="password" type="password" required className="w-full border p-2 rounded" />
        </div>
        
        <SubmitButton />
      </form>
    </div>
  )
}
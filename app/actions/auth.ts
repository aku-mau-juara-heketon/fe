'use server'
 
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
 
export async function login(formData: FormData) {
  const email = formData.get('email')
  const password = formData.get('password')

  const res = await fetch(`${process.env.API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
 
  const data = await res.json()
 
  if (!res.ok || data.error) {
    return { error: data.message || 'Login gagal, cek kredensial Anda.' }
  }
 
  const accessToken = data.accessToken
 
  ;(await cookies()).set('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', 
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, 
    path: '/',
  })
 
  redirect('/dashboard')
}
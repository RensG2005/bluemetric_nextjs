import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import AdminClient from './AdminClient'

export const metadata = { title: 'Admin — Upload Post' }

function checkAuth(cookie: string | null): boolean {
  if (!cookie) return false
  const match = cookie.match(/(?:^|;\s*)admin_auth=([^;]+)/)
  if (!match) return false
  return match[1] === process.env.ADMIN_PASSWORD
}

export default async function AdminPage() {
  const hdrs = await headers()
  const cookie = hdrs.get('cookie')
  const authenticated = checkAuth(cookie)
  return <AdminClient authenticated={authenticated} />
}

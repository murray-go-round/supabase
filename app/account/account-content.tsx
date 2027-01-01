import { connection } from 'next/server'
import AccountForm from './account-form'
import { createClient } from '@/lib/supabase/server'

export default async function AccountContent() {
  await connection()

  const supabase = await createClient()

  const { data: claimsData } = await supabase.auth.getClaims()

  return <AccountForm claims={claimsData?.claims ?? null} />
}
import { Suspense } from 'react'
import AccountContent from './account-content'

export default function Account() {
  return (
    <Suspense fallback={<p>Loading account...</p>}>
      <AccountContent />
    </Suspense>
  )
}
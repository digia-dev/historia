import type { ReactNode } from 'react'

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Dashboard navigation will be added in Task 012 */}
      <main className="pt-16">{children}</main>
    </>
  )
}

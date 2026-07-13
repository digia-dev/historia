import type { ReactNode } from 'react'

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Header will be added in Task 005 */}
      <main>{children}</main>
      {/* Footer will be added in Task 006 */}
    </>
  )
}

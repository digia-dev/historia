import type { ReactNode } from 'react'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <section className="flex min-h-dvh items-center justify-center bg-bg-secondary px-4">
      <div className="w-full max-w-md">{children}</div>
    </section>
  )
}

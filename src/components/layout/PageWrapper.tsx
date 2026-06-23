import { ReactNode } from 'react'

interface PageWrapperProps {
  children: ReactNode
  className?: string
  noPadding?: boolean
}

export function PageWrapper({ children, className = '', noPadding = false }: PageWrapperProps) {
  return (
    <main
      className={`page-scroll scroll-smooth-ios
                  ${noPadding ? '' : 'px-4 py-4 space-y-4'}
                  ${className}`}
    >
      {children}
    </main>
  )
}

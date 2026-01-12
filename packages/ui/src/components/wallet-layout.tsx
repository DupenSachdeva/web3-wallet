import { ReactNode } from "react"

interface WalletLayoutProps {
  children: ReactNode
}

export function WalletLayout({ children }: WalletLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto">
          {children}
        </div>
      </div>
    </div>
  )
}

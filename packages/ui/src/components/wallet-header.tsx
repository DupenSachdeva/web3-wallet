import { Wallet } from "lucide-react"

interface WalletHeaderProps {
  title?: string
  description?: string
}

export function WalletHeader({ 
  title = "Web3 Wallet", 
  description = "Connect and manage your Web3 wallet" 
}: WalletHeaderProps) {
  return (
    <div className="text-center mb-12">
      <div className="flex justify-center mb-4">
        <Wallet className="h-16 w-16 text-primary" />
      </div>
      <h1 className="text-4xl font-bold mb-2">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}

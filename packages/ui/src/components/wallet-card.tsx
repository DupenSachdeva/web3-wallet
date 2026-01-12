import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./card"
import { Button } from "../../../../apps/web-wallet/src/components/ui/button"

interface WalletCardProps {
  connected: boolean
  address: string | null
  onConnect: () => void
  onDisconnect: () => void
}

export function WalletCard({ 
  connected, 
  address, 
  onConnect, 
  onDisconnect 
}: WalletCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet Status</CardTitle>
        <CardDescription>
          {connected 
            ? 'Your wallet is connected' 
            : 'Connect your wallet to get started'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {connected && address ? (
          <>
            <div className="p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Address</p>
              <p className="font-mono text-sm">{address}</p>
            </div>
            <Button 
              onClick={onDisconnect} 
              variant="destructive" 
              className="w-full"
            >
              Disconnect Wallet
            </Button>
          </>
        ) : (
          <Button 
            onClick={onConnect} 
            className="w-full"
            size="lg"
          >
            Connect Wallet
          </Button>
        )}
      </CardContent>
    </Card>
  )
}

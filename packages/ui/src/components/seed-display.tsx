import { useState } from 'react'
import { WalletLayout } from './wallet-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../apps/web-wallet/src/components/ui/card'
import { Button } from "../../../../apps/web-wallet/src/components/ui/button"
import { Eye, EyeOff, Copy, Check } from 'lucide-react'

interface SeedDisplayProps {
  seed: string
  onContinue: () => void
}

export function SeedDisplay({ seed, onContinue }: SeedDisplayProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(seed)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const seedWords = seed.split(' ')

  return (
    <WalletLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Your Recovery Seed</CardTitle>
            <CardDescription>
              Write down these 12 words in order and keep them safe. Never share them with anyone.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/50 p-6 rounded-lg border-2 border-dashed">
              {isVisible ? (
                <div className="grid grid-cols-3 gap-3">
                  {seedWords.map((word, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-background rounded"
                    >
                      <span className="text-xs text-muted-foreground w-6">
                        {index + 1}.
                      </span>
                      <span className="font-mono text-sm">{word}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  {seedWords.map((_, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 p-2 bg-background rounded"
                    >
                      <span className="text-xs text-muted-foreground w-6">
                        {index + 1}.
                      </span>
                      <span className="font-mono text-sm">••••••</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-2 justify-center">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsVisible(!isVisible)}
                className="flex items-center gap-2"
              >
                {isVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {isVisible ? 'Hide' : 'Show'} Seed
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleCopy}
                className="flex items-center gap-2"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
              <p className="text-sm text-yellow-600 dark:text-yellow-400">
                <strong>Warning:</strong> If you lose this seed, you will lose access to your wallet forever. 
                Store it in a safe place.
              </p>
            </div>

            <Button onClick={onContinue} className="w-full" size="lg">
              I've Saved My Seed
            </Button>
          </CardContent>
        </Card>
      </div>
    </WalletLayout>
  )
}

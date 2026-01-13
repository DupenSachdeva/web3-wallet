import { useEffect, useState } from 'react'
import { useRecoilState, useSetRecoilState } from 'recoil'
import { WalletLayout } from './wallet-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../../apps/web-wallet/src/components/ui/card'
import { Input } from "../../../../apps/web-wallet/src/components/ui/input"
import { Button } from "../../../../apps/web-wallet/src/components/ui/button"
import { seedState, isCreatingPasswordState, hasVaultState } from '../atoms/password'
import { hasVault, getVaultData, saveVaultData } from '../../../crypto/src/indexeddb'
import { encryptSeed, decryptSeed } from '../../../crypto/src/encryption'
import { generateSeed } from '../../../crypto/src/seed'
import { SeedDisplay } from './seed-display'
import { useNavigate } from 'react-router-dom'

export function Home() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [verifyPassword, setVerifyPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [generatedSeed, setGeneratedSeed] = useState<string | null>(null)
  const [seed, setSeed] = useRecoilState(seedState)
  const [isCreating, setIsCreating] = useRecoilState(isCreatingPasswordState)
  const [hasVaultData, setHasVaultData] = useRecoilState(hasVaultState)

  useEffect(() => {
    document.documentElement.classList.add('dark')
    checkVault()
  }, [])

  const checkVault = async () => {
    const exists = await hasVault()
    setHasVaultData(exists)
    if (!exists) {
      setIsCreating(true) // Show create password if no vault exists
    }
  }

  const handleEnterPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const vaultData = await getVaultData()
      if (!vaultData) {
        setError('No wallet found. Please create a new wallet.')
        setIsLoading(false)
        return
      }

      const decryptedSeed = await decryptSeed(
        {
          encrypted_seed: vaultData.encrypted_seed,
          salt: vaultData.salt,
          iv: vaultData.iv,
          kdf_params: vaultData.kdf_params,
        },
        password
      )

      if (decryptedSeed) {
        setSeed(decryptedSeed)
        setPassword('')
        console.log('Password correct! Seed decrypted.')
        navigate('/dashboard')
      } else {
        setError('Incorrect password. Please try again.')
      }
    } catch (err) {
      setError('Failed to decrypt wallet. Please try again.')
      console.error('Decryption error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreatePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!password.trim()) {
      setError('Password cannot be empty')
      return
    }

    if (password !== verifyPassword) {
      setError('Passwords do not match')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setIsLoading(true)

    try {
      // Generate new seed
      console.log("generating a seed...");
      
      const newSeed = generateSeed()
      setGeneratedSeed(newSeed)
      
      // Encrypt and save will happen after user confirms seed
    } catch (err) {
      setError('Failed to generate seed. Please try again.')
      console.error('Seed generation error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSeedConfirmed = async () => {
    if (!generatedSeed || !password) return

    setIsLoading(true)
    setError('')

    try {
      // Encrypt the seed
      const encryptedData = await encryptSeed(generatedSeed, password)
      
      // Save to IndexedDB
      await saveVaultData(encryptedData)
      
      // Store decrypted seed in state
      setSeed(generatedSeed)
      console.log("generatedSeed", generatedSeed);
      
      setGeneratedSeed(null)
      setIsCreating(false)
      setPassword('')
      setVerifyPassword('')
      setHasVaultData(true)
      
      // TODO: Navigate to wallet page
      console.log('Wallet created successfully!')
      navigate('/dashboard')
    } catch (err) {
      setError('Failed to save wallet. Please try again.')
      console.error('Save error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateNewPassword = () => {
    setIsCreating(true)
    setPassword('')
    setVerifyPassword('')
    setError('')
  }

  // Show seed display if seed was just generated
  if (generatedSeed) {
    return <SeedDisplay seed={generatedSeed} onContinue={handleSeedConfirmed} />
  }

  return (
    <WalletLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">
              {isCreating ? 'Create New Password' : 'Enter Password'}
            </CardTitle>
            <CardDescription>
              {isCreating 
                ? 'Create a secure password to protect your wallet' 
                : 'Enter your password to access your wallet'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive">{error}</p>
              </div>
            )}
            {isCreating ? (
              <form onSubmit={handleCreatePassword} className="space-y-4">
                <div className="space-y-2">
                  <Input
                    type="password"
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full"
                    autoFocus
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Input
                    type="password"
                    placeholder="Verify password"
                    value={verifyPassword}
                    onChange={(e) => setVerifyPassword(e.target.value)}
                    className="w-full"
                    disabled={isLoading}
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    type="button" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => {
                      setIsCreating(false)
                      setError('')
                    }}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="flex-1" size="lg" disabled={isLoading}>
                    {isLoading ? 'Creating...' : 'Create Password'}
                  </Button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleEnterPassword} className="space-y-4">
                <div className="space-y-2">
                  <Input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full"
                    autoFocus
                    disabled={isLoading}
                  />
                </div>
                <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? 'Unlocking...' : 'Unlock Wallet'}
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full"
                  onClick={handleCreateNewPassword}
                  disabled={isLoading}
                >
                  Create New Password
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </WalletLayout>
  )
}

import { openDB, DBSchema, IDBPDatabase } from 'idb'

interface WalletVaultDB extends DBSchema {
  wallet_vault: {
    key: string
    value: {
      encrypted_seed: string
      salt: string
      iv: string
      kdf_params: {
        iterations: number
        keyLength: number
      }
    }
  }
}

let db: IDBPDatabase<WalletVaultDB> | null = null

export async function initDB(): Promise<IDBPDatabase<WalletVaultDB>> {
  if (db) return db

  db = await openDB<WalletVaultDB>('wallet_vault', 1, {
    upgrade(db: IDBPDatabase<WalletVaultDB>) {
      if (!db.objectStoreNames.contains('wallet_vault')) {
        db.createObjectStore('wallet_vault')
      }
    },
  })

  return db
}

export async function getVaultData(): Promise<{
  encrypted_seed: string
  salt: string
  iv: string
  kdf_params: { iterations: number; keyLength: number }
} | null> {
  const database = await initDB()
  const data = await database.get('wallet_vault', 'vault')
  return data || null
}

export async function saveVaultData(data: {
  encrypted_seed: string
  salt: string
  iv: string
  kdf_params: { iterations: number; keyLength: number }
}): Promise<void> {
  const database = await initDB()
  await database.put('wallet_vault', data, 'vault')
}

export async function hasVault(): Promise<boolean> {
  const data = await getVaultData()
  return data !== null
}

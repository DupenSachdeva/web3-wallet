import CryptoJS from 'crypto-js'

const KDF_ITERATIONS = 100000
const KEY_LENGTH = 256 / 32 // 256 bits = 32 bytes

export interface EncryptionResult {
  encrypted_seed: string
  salt: string
  iv: string
  kdf_params: {
    iterations: number
    keyLength: number
  }
}

export async function encryptSeed(seed: string, password: string): Promise<EncryptionResult> {
  // Generate salt
  const salt = CryptoJS.lib.WordArray.random(128 / 8).toString()
  
  // Generate IV
  const iv = CryptoJS.lib.WordArray.random(128 / 8).toString()
  
  // Derive key using PBKDF2
  const key = CryptoJS.PBKDF2(password, salt, {
    keySize: KEY_LENGTH,
    iterations: KDF_ITERATIONS,
  })
  
  // Encrypt seed
  const encrypted = CryptoJS.AES.encrypt(seed, key, {
    iv: CryptoJS.enc.Hex.parse(iv),
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  })
  
  return {
    encrypted_seed: encrypted.toString(),
    salt,
    iv,
    kdf_params: {
      iterations: KDF_ITERATIONS,
      keyLength: KEY_LENGTH,
    },
  }
}

export async function decryptSeed(
  encryptedData: EncryptionResult,
  password: string
): Promise<string | null> {
  try {
    // Derive key using same parameters
    const key = CryptoJS.PBKDF2(password, encryptedData.salt, {
      keySize: encryptedData.kdf_params.keyLength,
      iterations: encryptedData.kdf_params.iterations,
    })
    
    // Decrypt seed
    const decrypted = CryptoJS.AES.decrypt(encryptedData.encrypted_seed, key, {
      iv: CryptoJS.enc.Hex.parse(encryptedData.iv),
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    })
    
    const seed = decrypted.toString(CryptoJS.enc.Utf8)
    
    // Validate decryption was successful
    if (!seed || seed.length === 0) {
      return null
    }
    
    return seed
  } catch (error) {
    console.error('Decryption failed:', error)
    return null
  }
}

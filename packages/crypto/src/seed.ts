import { generateMnemonic, validateMnemonic } from "@scure/bip39"
import { wordlist } from "@scure/bip39/wordlists/english.js"

export function generateSeed(): string {
  return generateMnemonic(wordlist)
}

export function isValidSeed(seed: string): boolean {
  return validateMnemonic(seed, wordlist)
}

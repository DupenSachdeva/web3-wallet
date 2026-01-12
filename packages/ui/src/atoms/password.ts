import { atom } from 'recoil'

export const seedState = atom<string | null>({
  key: 'seedState',
  default: null,
})

export const isCreatingPasswordState = atom<boolean>({
  key: 'isCreatingPasswordState',
  default: false,
})

export const hasVaultState = atom<boolean>({
  key: 'hasVaultState',
  default: false,
})

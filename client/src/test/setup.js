import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom'
import { webcrypto } from 'crypto'

// Polyfill for crypto.getRandomValues
if (!globalThis.crypto) {
  globalThis.crypto = webcrypto
}

// Ensure getRandomValues is available
if (globalThis.crypto && !globalThis.crypto.getRandomValues) {
  globalThis.crypto.getRandomValues = webcrypto.getRandomValues.bind(webcrypto)
}

// Mock localStorage
const localStorageMock = {
  getItem: (key) => localStorageMock[key] || null,
  setItem: (key, value) => { localStorageMock[key] = value },
  removeItem: (key) => { delete localStorageMock[key] },
  clear: () => {
    Object.keys(localStorageMock).forEach(key => {
      if (key !== 'getItem' && key !== 'setItem' && key !== 'removeItem' && key !== 'clear') {
        delete localStorageMock[key]
      }
    })
  }
}
globalThis.localStorage = localStorageMock

// Cleanup after each test
afterEach(() => {
  cleanup()
  localStorage.clear()
})

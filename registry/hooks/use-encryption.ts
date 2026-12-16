const FORMAT_VERSION = "v1"
const PBKDF2_ITERATIONS = 600_000
const SALT_BYTES = 16
const IV_BYTES = 12
const TAG_BYTES = 16

function getCrypto(): Crypto {
  const crypto = globalThis.crypto
  if (!crypto?.subtle) {
    throw new Error(
      "Web Crypto is unavailable. Run in a secure context (HTTPS or localhost)."
    )
  }
  return crypto
}

function toBase64(bytes: Uint8Array): string {
  let binary = ""
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  }
  return btoa(binary)
}

function fromBase64(value: string): Uint8Array<ArrayBuffer> {
  const binary = atob(value)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

async function deriveKey(
  secret: string,
  salt: Uint8Array<ArrayBuffer>,
  usage: KeyUsage
): Promise<CryptoKey> {
  if (!secret) throw new Error("A secret is required")
  const { subtle } = getCrypto()
  const material = await subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    "PBKDF2",
    false,
    ["deriveKey"]
  )
  return subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITERATIONS },
    material,
    { name: "AES-GCM", length: 256 },
    false,
    [usage]
  )
}

export async function encryptValue(
  data: unknown,
  secret: string
): Promise<string> {
  const crypto = getCrypto()
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES))
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES))
  const key = await deriveKey(secret, salt, "encrypt")
  const json = JSON.stringify(data)
  if (json === undefined) throw new Error("Value is not JSON-serializable")
  const cipher = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      key,
      new TextEncoder().encode(json)
    )
  )
  const payload = new Uint8Array(SALT_BYTES + IV_BYTES + cipher.length)
  payload.set(salt)
  payload.set(iv, SALT_BYTES)
  payload.set(cipher, SALT_BYTES + IV_BYTES)
  return `${FORMAT_VERSION}.${toBase64(payload)}`
}

export async function decryptValue<T>(
  cipherText: string,
  secret: string
): Promise<T> {
  const [version, encoded, ...rest] = cipherText.split(".")
  if (version !== FORMAT_VERSION || !encoded || rest.length > 0) {
    throw new Error("Unsupported cipher text format")
  }
  const payload = fromBase64(encoded)
  if (payload.length < SALT_BYTES + IV_BYTES + TAG_BYTES) {
    throw new Error("Cipher text is too short")
  }
  const salt = payload.slice(0, SALT_BYTES)
  const iv = payload.slice(SALT_BYTES, SALT_BYTES + IV_BYTES)
  const cipher = payload.slice(SALT_BYTES + IV_BYTES)
  const key = await deriveKey(secret, salt, "decrypt")
  const plain = await getCrypto().subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    cipher
  )
  return JSON.parse(new TextDecoder().decode(plain)) as T
}

const encrypt = async (
  data: unknown,
  secret: string
): Promise<string | false> => {
  try {
    return await encryptValue(data, secret)
  } catch (error) {
    console.error("Encryption failed:", error)
    return false
  }
}

const decrypt = async <T>(
  cipherText: string,
  secret: string
): Promise<T | false> => {
  try {
    return await decryptValue<T>(cipherText, secret)
  } catch {
    return false
  }
}

export const useEncryption = () => ({ encrypt, decrypt })

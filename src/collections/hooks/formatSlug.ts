import type { FieldHook } from 'payload'

const TURKISH_CHAR_MAP: Record<string, string> = {
  ı: 'i',
  İ: 'i',
  ş: 's',
  Ş: 's',
  ğ: 'g',
  Ğ: 'g',
  ü: 'u',
  Ü: 'u',
  ö: 'o',
  Ö: 'o',
  ç: 'c',
  Ç: 'c',
}

export function turkishToSlug(input: string): string {
  const withLatinChars = input.replace(
    /[ışŞğĞüÜöÖçÇİ]/g,
    (char) => TURKISH_CHAR_MAP[char] ?? char,
  )

  return withLatinChars
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

export function formatSlug(sourceField: string): FieldHook {
  return ({ siblingData }) => {
    const sourceValue = siblingData?.[sourceField]

    if (typeof sourceValue === 'string' && sourceValue.length > 0) {
      return turkishToSlug(sourceValue)
    }

    return undefined
  }
}

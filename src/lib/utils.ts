export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

export const PHONE = '+21650443951'
export const PHONE_DISPLAY = '+216 50 443 951'
export const EMAIL = 'support@redgo.tn'
export const WHATSAPP = '21650443951'
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`
export const PHONE_URL = `tel:${PHONE}`
export const EMAIL_URL = `mailto:${EMAIL}`

export const APP_STORE_URL = '#' // À configurer
export const PLAY_STORE_URL = '#' // À configurer

export const ZONES = ['M\'Saken', 'Messaadine']

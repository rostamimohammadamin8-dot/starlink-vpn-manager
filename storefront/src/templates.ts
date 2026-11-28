export type StoreTemplateId = 'nava' | 'minimal' | 'botanical' | 'studio'

export type StoreTemplate = {
  id: StoreTemplateId
  name: string
  description: string
  mood: string
  swatches: string[]
  layout: string
}

export const TEMPLATE_STORAGE_KEY = 'nava-storefront-template'

export const storeTemplates: StoreTemplate[] = [
  {
    id: 'nava',
    name: 'ناوا',
    description: 'رنگ‌های لطیف، چیدمان متعادل و حس خرید دوستانه.',
    mood: 'مدرن و صمیمی',
    swatches: ['#7658de', '#f7f8fb', '#28253f'],
    layout: 'فروشگاه همه‌منظوره',
  },
  {
    id: 'minimal',
    name: 'مینیمال',
    description: 'فضای سفید، جزئیات ظریف و تمرکز کامل روی محصولات.',
    mood: 'ساده و لوکس',
    swatches: ['#43556d', '#f4f6f7', '#263344'],
    layout: 'شبکه خلوت محصولات',
  },
  {
    id: 'botanical',
    name: 'ارگانیک',
    description: 'رنگ‌های طبیعی و فرم‌های نرم برای خرید آرامش‌بخش.',
    mood: 'طبیعی و گرم',
    swatches: ['#51866f', '#f5f6ef', '#35493c'],
    layout: 'مناسب خانه و سبک زندگی',
  },
  {
    id: 'studio',
    name: 'استودیو',
    description: 'رنگ‌های پرانرژی، تیترهای جسور و کارت‌های شاخص.',
    mood: 'جسور و خلاق',
    swatches: ['#dd7258', '#fbf5ef', '#332827'],
    layout: 'ویترین کمپین‌محور',
  },
]

export function getSavedTemplate(): StoreTemplateId {
  const saved = window.localStorage.getItem(TEMPLATE_STORAGE_KEY)
  return storeTemplates.find((template) => template.id === saved)?.id ?? 'nava'
}

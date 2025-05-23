import {defineRouting} from 'next-intl/routing';
export const localesMap = {
  "en": "English",
  "zh": "中文",
  "zh-TW": "繁體中文",
  "ja": "日本語",
  "ru": "русский",
  "pt": "português",
  "es": "español",
  "ko": "한국어",
  "ar": "العربية",
  "hi": "हिंदी",
  "fr": "français",
  "de": "deutsch",
}
export const localeDatesMap = {
  "en": "en-US",
  "zh": "zh-CN",
  "zh-TW": "zh-TW",
  "ja": "ja-JP",
  "ru": "ru-RU",
  "pt": "pt-PT",
  "es": "es-ES",
  "ko": "ko-KR",
  "ar": "ar-SA",
  "hi": "hi-IN",
  "fr": "fr-FR",
  "de": "de-DE",
}
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "zh", "zh-TW", "es", "pt", "ar", "hi", "ja", "de", "fr", "ko", "ru"],
 
  // Used when no locale matches
  defaultLocale: 'en'
});
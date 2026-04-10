import { ref, computed } from 'vue'
import ca from './locales/ca.json'
import en from './locales/en.json'

const messages = {
  ca,
  en
}

const locale = ref(localStorage.getItem('language') || 'ca')

const useI18n = () => {
  const t = (key) => {
    const keys = key.split('.')
    let message = messages[locale.value]
    
    for (const k of keys) {
      message = message?.[k]
    }
    
    return message || key
  }

  return {
    t,
    locale
  }
}

export default {
  install: (app) => {
    app.config.globalProperties.$i18n = useI18n()
  }
}

export { useI18n }

import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import resources from './language/' //先引入多语言配置函数
import { loadState } from 'storage/localStorage'

const preloadedState = loadState()

export const defaultLanguage =
  preloadedState && preloadedState.user && preloadedState.user.lang
    ? preloadedState.user.lang
    : 'zh' //默认中文

i18n
  .use(initReactI18next) //使用
  .init({
    //初始化
    resources,
    lng: defaultLanguage,
    fallbackLng: defaultLanguage,
    interpolation: {
      escapeValue: false
    }
  })
  .then(t => {
    console.log('18n ready')
  })

//定义多语言的change
export const changeLanguage = lng => {
  i18n.changeLanguage(lng) //i18n会通过这个方法去改变它的语言
}

export default i18n

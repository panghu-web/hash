import { useCallback } from 'react'
import { Toast } from 'antd-mobile'

export const usePaste = onPaste => {
  const handlePaste = useCallback(async () => {
    try {
        if (
          navigator.clipboard &&
          typeof navigator.clipboard.readText === 'function'
        ) {
          const text = await navigator.clipboard.readText()
          if (text) {
            onPaste && onPaste(text.trim())
            return
          }
        }
        if (/iphone|ipad|ipod/i.test(navigator.userAgent)) {
          Toast.fail('请长按输入框进行粘贴')
        } else {
          Toast.fail('无法读取剪贴板，请手动粘贴')
        }
      } catch (err) {
        console.log('Paste error:', err)
        Toast.fail('粘贴失败，请长按输入框')
      }
  }, [onPaste])

  return handlePaste
}

import React from 'react'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'

// 文本提醒
const ComfirmTextContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const {
    content,
    okText = '确定',
    cancelText = '取消',
    closeOnAction = true,
    comfirmOnAction = true,
    onCancel,
    onComfirm
  } = extra

  return (
    <StartFlex flexDirection="column" bg="#fff" padding="10px 12px">
      <CenterFlex height="auto" padding="10px 0">
        {typeof content === 'string' && (
            <Text color="#575e71" fontSize="14px" lineHeight="22px">{content}</Text>
        )}
        {typeof content === 'function' && content()}
        {typeof content === 'object' && content}
      </CenterFlex>
      {(closeOnAction || comfirmOnAction) && (
         <BetweenFlex height="auto" mt="10px" style={{ gap: '10px' }}>
          {closeOnAction && (
            <CenterFlex
              color="active"
              fontSize="14px"
              bg="#e1f1ff"
              borderRadius="8px"
              height="40px"
              onClick={() => {
                onCancel && onCancel()
                hideClick && hideClick()
              }}
            >
              {t(cancelText)}
            </CenterFlex>
          )}
          {comfirmOnAction && (
            <CenterFlex
              color="#fff"
              fontSize="14px"
              bg="active"
              borderRadius="8px"
              height="40px"
              onClick={() => {
                hideClick && hideClick()
                onComfirm && onComfirm()
              }}
            >
              {t(okText)}
            </CenterFlex>
          )}
      </BetweenFlex>
      ) }
     
    </StartFlex>
  )
}

export default ComfirmTextContent

import React from 'react'
import { CenterFlex, Text } from 'components/El'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import { FadingCircle } from 'styled-spinkit'
import CurrencyIcon from 'components/CurrencyIcon'
import { FAIT_INFO } from 'enum'

export default props => {
  const { channel, handleSubmit, validateForm, loading, values } = props
  const { t } = useTranslation()
  const active = Boolean(values.amount)
  const { download } = FAIT_INFO[channel?.name] || {}
  return (
    <CenterFlex
      height="60px"
      bg="#fff"
      style={{
        position: 'fixed',
        bottom: 0,
        maxWidth: '500px',
        zIndex: 4,
        left: '50%',
        transform: 'translateX(-50%)'
      }}
      boxShadow="0 0 12px 0 #cfdff0"
      padding="0 10px"
    >
      {channel?.name !== 'bopay' && (
        <CenterFlex
          height="40px"
          width="48%"
          borderRadius="8px"
          mr="10px"
          bg="#e1f1ff"
          onClick={() => {
            download && window._open(download, '_blank')
          }}
        >
          <CurrencyIcon type={channel?.name} width="14px" />
          <Text color="active" fontSize="14px" ml="4px">
            {t('下载')}
            {channel.alias}
          </Text>
        </CenterFlex>
      )}
      <CenterFlex
        height="40px"
        width="48%"
        borderRadius="8px"
        bg={active ? 'active' : '#c5cee0'}
        onClick={() => {
          if (loading || !active) return
          validateForm().then(e => {
            const errorsText = Object.values(e).join(',')
            if (errorsText) {
              Toast.fail(errorsText, 1.5)
            } else {
              handleSubmit()
            }
          })
        }}
      >
        {loading ? (
          <>
            <CenterFlex width="18px" height="18px">
              <FadingCircle size={16} color={'white'} />
            </CenterFlex>
            <Text fontSize="14px" color="white" ml="5px">
              {t('提交中')}...
            </Text>
          </>
        ) : (
          <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
            {t('立即充值')}
          </Text>
        )}
      </CenterFlex>
    </CenterFlex>
  )
}

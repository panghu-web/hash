import React from 'react'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { CenterFlex, Text } from 'components/El'
import HelpServer from 'components/HelpServer'
// import useCheckBinding from 'hooks/useCheckBinding'

const ResetPwsTab = ({ setStatus, setStep, setMVisible }) => {
  const { t } = useTranslation()

  /**
   * address_binding TRC20地址已绑定
   * cards_confirmed 钱包已绑定
   * wp_confirmed 资金密码已设置
   * email_confirmed 邮箱已绑定
   */
  const {
    email_confirmed
    // wp_confirmed,
    // address,
    // address_confirmed
  } = useSelector(state => state.user)
  // const address_binding = Boolean(address)
  // const { handleOpenBindingAddress } = useCheckBinding()

  return (
    <CenterFlex
      borderRadius="8px"
      padding="10px"
      flexDirection="column"
      boxShadow="0 0 12px 0 #cfdff0"
      bg="#fff"
      mt="10px"
    >
      <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
        <Text
          color="active"
          height="40px"
          lineHeight="40px"
          width="100%"
          textAlign="center"
          fontSize="14px"
          onClick={() => {
            setStatus('wp_form')
          }}
        >
          {t('资金密码验证')}
        </Text>
      </CenterFlex>
      <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
        <Text
          color="active"
          height="40px"
          lineHeight="40px"
          width="100%"
          textAlign="center"
          fontSize="14px"
          onClick={() => {
            setStatus('security_form')
          }}
        >
          {t('密保验证')}
        </Text>
      </CenterFlex>
      {/* {address_binding && (
        <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
          <Text
            color="active"
            height="40px"
            lineHeight="40px"
            width="100%"
            textAlign="center"
            fontSize="14px"
            onClick={() => {
              // setStatus('transfer')
              // setMVisible(true)
              handleOpenBindingAddress(
                { entrance: 'change_old_password' },
                data => {
                  if (address_confirmed) {
                    setStep && setStep('form')
                  }
                }
              )
            }}
          >
            {t('TRC20地址验证')}
          </Text>
        </CenterFlex>
      )} */}
      {email_confirmed && (
        <CenterFlex height="40px" mt="20px" bg="#e1f1ff" borderRadius="8px">
          <Text
            color="active"
            height="40px"
            lineHeight="40px"
            width="100%"
            textAlign="center"
            fontSize="14px"
            onClick={() => {
              setStatus('em_form')
            }}
          >
            {t('电子邮箱验证')}
          </Text>
        </CenterFlex>
      )}

      <HelpServer mt="10px" />
    </CenterFlex>
  )
}

export default ResetPwsTab

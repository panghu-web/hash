import React from 'react'
import { CenterFlex, BetweenFlex, Text, Img } from 'components/El'
// import Icon from 'components/IconFont'
import HelpServer from 'components/HelpServer'
import { useTranslation } from 'react-i18next'

const Fail = ({
  hideClick,
  text = '验证失败！无法验证地址归属权，请选择其他方式验证',
  style = {},
  type,
  isAuthenticator,
  setType,
  setPageChange
}) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      flexDirection="column"
      bg="#fff"
      borderRadius="8px"
      padding="20px"
      style={style}
    >
      {/* <Icon
          className="icon-jingji"
          color="#ff3636"
          style={{ fontSize: '60px' }}
          mt="10px"
        /> */}
      <Img
        src={require('assets/icons/fail.png')}
        width="64px"
        height="auto"
        mb="10px"
      />
      <Text color="#575e71" fontSize="14px" mt="10px">
        {t(text)}
      </Text>
      {isAuthenticator ? (
        <CenterFlex height="40px" mt="20px">
          <CenterFlex
            color="active"
            fontSize="14px"
            bg="#e1f1ff"
            borderRadius="8px"
            width="48%"
            onClick={() => {
              // setPageChange && setPageChange('/user/safety')
              setPageChange && setPageChange('/user/security')
            }}
          >
            {t('我知道了')}
          </CenterFlex>
        </CenterFlex>
      ) : (
        <BetweenFlex height="40px" mt="20px">
          <CenterFlex
            color="active"
            fontSize="14px"
            bg="#e1f1ff"
            borderRadius="8px"
            width="48%"
            onClick={() => {
              hideClick && hideClick()
            }}
          >
            {t('暂不验证')}
          </CenterFlex>
          <CenterFlex
            color="white"
            fontSize="14px"
            bg="active"
            borderRadius="8px"
            width="48%"
            onClick={() => {
              setType && setType()
            }}
          >
            {t(type === 'transfer' ? '首充地址验证' : '绑定地址验证')}
          </CenterFlex>
        </BetweenFlex>
      )}

      <HelpServer />
    </CenterFlex>
  )
}

export default Fail

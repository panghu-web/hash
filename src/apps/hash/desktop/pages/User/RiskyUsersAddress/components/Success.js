import React from 'react'
import { CenterFlex, Text, Img } from 'components/El'
// import Icon from 'components/IconFont'
import { useTranslation } from 'react-i18next'

const Success = ({ hideClick, data, amountType, style = {} }) => {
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
          className="icon-xuanze"
          color="active"
          style={{ fontSize: '60px' }}
          mt="10px"
        /> */}
      <Img
        src={require('assets/icons/success.png')}
        width="65px"
        height="auto"
        mb="10px"
      />
      {amountType === 'small' ? (
        <CenterFlex style={{ marginTop: 10 }}>
          <Text color="#575e71" fontSize="14px">
            {t('验证成功！')}
          </Text>
          <Text color="#ff3636" fontSize="14px">
            {t('您的密码可能已经泄露')}
          </Text>
          <Text color="#575e71" fontSize="14px">
            {t('，请修改密码')}
          </Text>
        </CenterFlex>
      ) : (
        <div style={{ marginTop: 10 }}>
          <Text color="#575e71" fontSize="14px">
            {t(`验证成功！${data.amount}TRX已存入您的钱包余额`)}
          </Text>
          <Text color="#ff3636" fontSize="14px">
            {t('您的密码可能已经泄露')}
          </Text>
          <Text color="#575e71" fontSize="14px">
            {t('，请修改密码')}
          </Text>
        </div>
      )}

      <CenterFlex
        width="110px"
        height="40px"
        borderRadius="8px"
        bg="active"
        color="white"
        fontSize="14px"
        mt="20px"
        mb="10px"
        onClick={() => {
          hideClick && hideClick()
        }}
      >
        {t('修改登录密码')}
      </CenterFlex>
    </CenterFlex>
  )
}

export default Success

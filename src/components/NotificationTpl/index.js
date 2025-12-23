import React, { useRef } from 'react'
// import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import Countdown from 'react-countdown'
import { CenterFlex, BetweenFlex, StartFlex, Text } from 'components/El'
import Icon from 'components/IconFont'

const NotificationTpl = ({
  title = '通知',
  children,
  renderAction,
  hideMaskClick = () => {}
}) => {
  const { t } = useTranslation()
  const time = useRef(Date.now() + 5000)
  return (
    <BetweenFlex
      boxShadow="0 0 12px 0 #cacaca"
      border="1px solid  #fff"
      bg="rgba(255, 255, 255, 0.88)"
      flexDirection="column"
      alignItems="flex-start"
      height="auto"
      width="90%"
      padding="10px 15px"
      borderRadius="12px"
      style={{
        position: 'fixed',
        top: '60px',
        left: '50%',
        maxWidth: '500px',
        transform: 'translateX(-50%)',
        backdropFilter: 'blur(12px)',
        zIndex: 99
      }}
    >
      <BetweenFlex height="auto">
        <Text color="#575e71" fontSize="16px" fontWeight="600">
          {t(title)}
        </Text>
        <Icon
          className="icon-guanbi"
          color="#aab7cf"
          style={{ fontSize: '18px' }}
          onClick={() => {
            hideMaskClick()
          }}
        />
      </BetweenFlex>
      <StartFlex alignItems="flex-start" mt="5px" height="auto">
        {children}
      </StartFlex>
      <BetweenFlex height="20px" mt="5px">
        <CenterFlex width="auto">
          <Countdown
            date={time.current}
            onComplete={() => {
              hideMaskClick()
            }}
            renderer={time => {
              const { seconds } = time
              return (
                <Text color="active" fontSize="11px">
                  {seconds}
                </Text>
              )
            }}
          />
          <Text color="#aab7cf" fontSize="11px">
            &nbsp;{t('秒后自动为您关闭提示')}
          </Text>
        </CenterFlex>
        <CenterFlex width="auto">{renderAction && renderAction()}</CenterFlex>
      </BetweenFlex>
    </BetweenFlex>
  )
}

export default NotificationTpl

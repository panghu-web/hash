import React, { useState } from 'react'
import styled from 'styled-components'
import Countdown from 'react-countdown'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text } from 'components/El'

const Content = styled(CenterFlex)`
  /* position: fixed;
  left: 0;
  top: 44px; */
  height: auto;
  padding: 5px 10px;
  margin-bottom: 10px;
  /* background-color: #ffe8e8; */
`

const CountdownText = styled(Text)`
  font-size: 14px;
  color: #ff3636;
`

const TimeRemind = ({ countTime }) => {
  const { t } = useTranslation()
  const [finish, setFinish] = useState(false)
  return (
    <Content>
      {finish ? (
        <Text color="#ff3636" fontSize="14px">
          {t('已超时，请重新操作')}
        </Text>
      ) : (
        <>
          <Text color="#ff3636" fontSize="14px">
            {t('请于')}{' '}
          </Text>
          <Countdown
            key={new Date().toDateString()}
            daysInHours={true}
            date={Date.now() + countTime * 1000}
            renderer={time => {
              const { formatted } = time
              return (
                <CountdownText>
                  {formatted.hours}:{formatted.minutes}:{formatted.seconds}
                </CountdownText>
              )
            }}
            onComplete={() => {
              setFinish(prev => !prev)
            }}
          />
          <Text color="#ff3636" fontSize="14px">
            {' '}
            {t('内完成转账')}
          </Text>
        </>
      )}
    </Content>
  )
}

export default TimeRemind

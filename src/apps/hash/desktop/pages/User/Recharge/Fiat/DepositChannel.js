import React, { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { useClickAway } from 'ahooks'
import { setChannel } from 'slices/channel'
import { StartFlex, BetweenFlex, Text, Img, CenterFlex } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon from 'components/IconFont'
import { navigate } from '@reach/router'

export default props => {
  const { t } = useTranslation()
  const { channel, channels = [] } = props
  const refDropdown = useRef(null)
  const [visible, setVisible] = useState(false)
  useClickAway(() => {
    setVisible(false)
  }, [refDropdown])
  const dispatch = useDispatch()
  return (
    <StartFlex height="auto" flexDirection="column">
      <BetweenFlex height="40px">
        <Text fontSize="12px" color="#333">
          {t('选择充值渠道')}
        </Text>
        {channel?.name && (
          <CenterFlex
            width="auto"
            height="auto"
            onClick={() => {
              navigate(`/help/fiat_tutorial?channelName=${channel?.name}`)
            }}
          >
            <Text fontSize="12px" color="active" mr="2px">
              {channel.alias}
              {t('使用教程')}
            </Text>
            <Icon
              className={'icon-fanhui'}
              color="active"
              style={{
                lineHeight: '12px',
                fontSize: '10px',
                transform: 'rotate(180deg)'
              }}
            />
          </CenterFlex>
        )}
      </BetweenFlex>
      <div ref={refDropdown} style={{ width: '100%', position: 'relative' }}>
        <BetweenFlex
          height="40px"
          borderRadius="8px"
          border="1px solid #e7ebf9"
          bg="#f6f9fe"
          padding="10px"
          onClick={() => {
            setVisible(!visible)
          }}
        >
          <StartFlex width="auto">
            <CurrencyIcon type={channel?.name} />
            <Text color="#575e71" fontSize="14px" fontWeight="500" ml="5px">
              {channel.alias}
            </Text>
          </StartFlex>
          <Img
            src={require('assets/agent/sjx.png')}
            width="10px"
            height="auto"
            style={{
              transform: `rotate(${visible ? '180deg' : '0deg'})`
            }}
          />
        </BetweenFlex>
        {visible && (
          <div
            style={{
              boxShadow: '0 0 12px 0 #cfdff0',
              borderRadius: '6px',
              background: '#f6f9fe',
              height: 'auto',
              width: '100%',
              boxSizing: 'border-box',
              position: 'absolute',
              top: '45px',
              left: '0',
              zIndex: 1,
              padding: '0 10px 0'
            }}
          >
            {channels.map((s, i) => {
              return (
                <BetweenFlex
                  key={i}
                  height="40px"
                  onClick={() => {
                    dispatch(setChannel(s))
                    setVisible(false)
                  }}
                >
                  <StartFlex width="auto">
                    <CurrencyIcon type={s.name} />
                    <Text
                      color="#575e71"
                      fontSize="14px"
                      fontWeight="500"
                      ml="5px"
                    >
                      {s.alias}
                    </Text>
                  </StartFlex>
                  {channel?.name === s.name && (
                    <Img
                      src={require('assets/icons/ok.png')}
                      width="18px"
                      height="auto"
                    />
                  )}
                </BetweenFlex>
              )
            })}
          </div>
        )}
      </div>
    </StartFlex>
  )
}

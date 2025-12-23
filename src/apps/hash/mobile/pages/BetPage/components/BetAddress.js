import React from 'react'
import { BetweenFlex, StartFlex, Text, Img, CenterFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import Icon from 'components/IconFont'
import { useDispatch } from 'react-redux'
import { setShowModal, setCopyAddressState } from 'slices/ui'
import { copyTextToClipboard } from 'utils'

export default props => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const {
    address,
    name,
    game_name,
    type,
    tab,
    scopeUSDT,
    scopeTRX,
    label,
    onQRCodeClick
  } = props
  return (
    <BetweenFlex
      flexDirection="column"
      padding="10px"
      height="76px"
      style={{
        backgroundImage: 'linear-gradient(282deg, #7fc0fb , #4088f4)',
        gap: '8px'
      }}
    >
      <BetweenFlex height="auto" alignItems="center">
        <StartFlex
          width="auto"
          alignItems="center"
          style={{
            gap: '5px'
          }}
        >
          <BetweenFlex
            width="auto"
            style={{
              gap: '5px'
            }}
          >
            {label &&
              label.split('').map((char, index) => (
                <CenterFlex
                  width="18px"
                  height="18px"
                  style={{
                    borderRadius: '50%'
                  }}
                  fontSize="12px"
                  bg="#fff"
                  color="active"
                  key={index}
                >
                  {char}
                </CenterFlex>
              ))}
          </BetweenFlex>
          <Text fontSize="14px" color="#fff">
            {t('投注地址')}
          </Text>
        </StartFlex>
        <StartFlex
          width="auto"
          onClick={() => {
            if (onQRCodeClick) {
              onQRCodeClick()
            } else {
              dispatch(
                setShowModal({
                  type: 'BetAddressQRcode',
                  extra: {
                    address,
                    name,
                    game_name,
                    type,
                    tab
                  }
                })
              )
            }
          }}
        >
          <Img
            src={require('assets/icons/saoma.png')}
            width="14px"
            height="auto"
          />
          <Text fontSize="12px" color="#fff" ml="3px" mr="3px">
            {t('扫码投注')}
          </Text>
          <Icon
            className={'icon-fanhui'}
            color="#fff"
            style={{ fontSize: '10px', transform: 'rotate(180deg)' }}
          />
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex
        height="32px"
        bg="#f6f9fe"
        borderRadius="16px"
        padding="0 10px"
      >
        <Text color="#575e71" fontSize="12px">
          {address}
        </Text>
        <StartFlex
          width="auto"
          onClick={() => {
            dispatch(
              setCopyAddressState({
                visible: true,
                name,
                address,
                scopeUSDT,
                scopeTRX
              })
            )
            copyTextToClipboard(address)
          }}
        >
          <Img
            src={require('assets/agent/copy.png')}
            width="12px"
            height="auto"
          />
          <Text color="active" fontSize="12px" ml="3px">
            {t('复制')}
          </Text>
        </StartFlex>
      </BetweenFlex>
    </BetweenFlex>
  )
}

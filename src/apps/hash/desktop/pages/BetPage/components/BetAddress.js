import React from 'react'
import { BetweenFlex, StartFlex, Text, Img } from 'components/El'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { setCopyAddressState } from 'slices/ui'
import { copyTextToClipboard } from 'utils'

export default props => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { address, name, scopeUSDT, scopeTRX } = props
  return (
    <BetweenFlex
      flexDirection="column"
      padding="10px"
      height="76px"
      style={{
        backgroundImage: 'linear-gradient(282deg, #7fc0fb , #4088f4)'
      }}
    >
      <BetweenFlex height="14px">
        <Text fontSize="14px" color="#fff">
          {t('投注地址')}
        </Text>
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

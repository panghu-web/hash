import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Img } from 'components/El'
import { walltData } from 'data/home.json'

const IMAGES = {
  tokenpocket: require('assets/wallet/tokenpocket.png'),
  bitpie: require('assets/wallet/bitpie.png'),
  im: require('assets/wallet/im.png'),
  metamask: require('assets/wallet/metamask.png'),
  tronlink: require('assets/wallet/tronlink.png'),
  ownbit: require('assets/wallet/ownbit.png'),
  trust: require('assets/wallet/trust.png'),
  okx: require('assets/wallet/okx.png')
}

const TitleCom = styled(StartFlex)`
  padding-left: 8px;
  border-left: 3px solid #4080ff;
  width: auto;
  height: 14px;
  line-height: 14px;
  color: #575e71;
  font-weight: 600;
  font-size: 14px;
`
const Title = ({ title = '' }) => {
  return <TitleCom>{title}</TitleCom>
}

const Wallet = () => {
  const { t } = useTranslation()
  return (
    <StartFlex
      height="auto"
      flexDirection="column"
      alignItems="flex-start"
      mt="10px"
    >
      <Title title={t('官方推荐钱包')} />
      <BetweenFlex flexWrap="wrap">
        {walltData.map((s, i) => (
          <div key={i}>
            <div
              style={{
                marginTop: '10px',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 0 12px 0 #cfdff0',
                background: '#fff'
              }}
              onClick={() => {
                window._open(s.download, '_blank')
              }}
            >
              <Img src={IMAGES[s.img]} width="108px" height="36px" />
            </div>
            <CenterFlex fontSize="12px" color="#575e71" mt="1">
              {t(s.alias)}
              {t('钱包')}
            </CenterFlex>
          </div>
        ))}
      </BetweenFlex>
    </StartFlex>
  )
}
export default Wallet

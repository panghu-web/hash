import React from 'react'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Img, Grid } from 'components/El'
import { walltData } from 'data/home.json'

const IMAGES = {
  // tokenpocket: require('assets/wallet/logo/tokenpocket.png'),
  bitpie: require('assets/wallet/logo/bitpie.png'),
  im: require('assets/wallet/logo/imToken.png'),
  metamask: require('assets/wallet/logo/metamask.png'),
  tronlink: require('assets/wallet/logo/tronlink.png'),
  ownbit: require('assets/wallet/logo/ownbit.png'),
  trust: require('assets/wallet/logo/trust.png'),
  okx: require('assets/wallet/logo/okx.png')
}

const Wallet = () => {
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" alignItems="flex-start">
      <BetweenFlex height="48px">
        <StartFlex
          height="18px"
          pl="8px"
          fontSize="18px"
          color="#575E71"
          fontWeight="bold"
          borderLeft="3px solid #4080ff"
        >
          {t('官方推荐钱包')}
        </StartFlex>
      </BetweenFlex>
      <Grid gridTemplateColumns="repeat(6, 1fr)" gridGap="10px">
        {walltData.map((s, i) => (
          <CenterFlex
            key={i}
            bg="#fff"
            boxShadow="0 0 12px 0 #cfdff0"
            height="116px"
            borderRadius="8px"
            flexDirection="column"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              window._open(s.download, '_blank')
            }}
          >
            <Img src={IMAGES[s.img]} width="60px" height="auto" />
            <CenterFlex fontSize="14px" color="#575e71" mt="4px" height="auto">
              {t(s.alias)}
            </CenterFlex>
          </CenterFlex>
        ))}
      </Grid>
    </StartFlex>
  )
}
export default Wallet

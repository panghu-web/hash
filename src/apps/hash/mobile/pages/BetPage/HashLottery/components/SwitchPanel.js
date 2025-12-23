import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch } from 'react-redux'
import { setShowModal } from 'slices/ui'
import { CenterFlex, BetweenFlex, StartFlex } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import SwitchGame from './SwitchGame'

export default props => {
  const { t } = useTranslation()
  const { publicState, Block, lotteryGroupCollectState } = props
  const dispatch = useDispatch()

  const handleOpenIntroduce = () => {
    dispatch(setShowModal({ type: 'GameIntroduceModal' }))
  }
  const handleOpenSource = () => {
    dispatch(setShowModal({ type: 'GameLotterySourceModal' }))
  }
  const handleOpenCHO = type => {
    dispatch(setShowModal({ type }))
  }
  const { data } = publicState
  const { group_rule } = data
  const hasColdHotAndOmission = !['快三', 'PC28'].includes(group_rule)
  const showButtonGroup = !['六合彩'].includes(group_rule)
  return (
    <CenterFlex height="auto" padding="0 10px" mt="10px">
      <GameBlockLayout style={{ padding: '0 0 5px' }}>
        {Block}
        <SwitchGame
          publicState={publicState}
          lotteryGroupCollectState={lotteryGroupCollectState}
        />
        {showButtonGroup && (
          <BetweenFlex height="40px" padding="0 10px">
            <StartFlex width="auto">
              <CenterFlex
                width="auto"
                height="22px"
                borderRadius="4px"
                padding="0 6px"
                bg="#e1f1ff"
                color="active"
                fontSize="12px"
                onClick={handleOpenIntroduce}
              >
                {t('玩法介绍')}
              </CenterFlex>
              <CenterFlex
                width="34px"
                height="22px"
                borderRadius="4px"
                bg="#e1f1ff"
                color="active"
                fontSize="12px"
                ml="5px"
                onClick={handleOpenSource}
              >
                {t('来源')}
              </CenterFlex>
            </StartFlex>
            {hasColdHotAndOmission && (
              <StartFlex width="auto">
                <CenterFlex
                  width="34px"
                  height="22px"
                  borderRadius="4px"
                  bg="#e1f1ff"
                  color="active"
                  fontSize="12px"
                  mr="10px"
                  onClick={() => {
                    handleOpenCHO('ColdHotSetModal')
                  }}
                >
                  {t('冷热')}
                </CenterFlex>
                <CenterFlex
                  width="34px"
                  height="22px"
                  borderRadius="4px"
                  bg="#e1f1ff"
                  color="active"
                  fontSize="12px"
                  onClick={() => {
                    handleOpenCHO('OmissionSetModal')
                  }}
                >
                  {t('遗漏')}
                </CenterFlex>
              </StartFlex>
            )}
          </BetweenFlex>
        )}
      </GameBlockLayout>
    </CenterFlex>
  )
}

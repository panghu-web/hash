import React from 'react'
import { Text, Img, CenterFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import LotteryDraw from './LotteryDraw'

// 安全地加载游戏图片，如果找不到则返回 null
const getGameImage = type => {
  try {
    return require(`assets/games/${type}.png`)
  } catch (e) {
    console.warn(`Game image not found for type: ${type}`)
    return null
  }
}

const GameCoverItem = ({ modelType, ...item }) => {
  const { t } = useTranslation()
  const gameImage = item.type ? getGameImage(item.type) : null

  if (item?.isFusionModel) {
    return null
  }
  return (
    <div>
      <CenterFlex
        flexDirection="column"
        padding="10px 20px"
        height="86px"
        alignItems="flex-start"
        style={{
          position: 'relative'
        }}
      >
        {gameImage && (
          <Img
            src={gameImage}
            height="100%"
            width="auto"
            style={{
              position: 'absolute',
              top: '0',
              right: '10px',
              zIndex: 0
            }}
          />
        )}

        <Text color="#6476a0" fontSize="14px" fontWeight="500">
          {modelType === 'web' ? t('最低下注') : t('转账最低下注')}
        </Text>
        {modelType === 'web' ? (
          <Text color="#6476a0" fontSize="14px" fontWeight="500">
            {item[`scopeUSDT`]}&nbsp;/&nbsp;
            {item[`scopeTRX`]}&nbsp;/&nbsp;
            {item[`scopeCNY`]}
          </Text>
        ) : (
          <Text color="#6476a0" fontSize="14px" fontWeight="500">
            {item.transferScopeUSDT}&nbsp;/&nbsp;{item.transferScopeTRX}
          </Text>
        )}
      </CenterFlex>
    </div>
  )
}

export default ({ ...props }) => {
  return (
    <div
      style={{
        position: 'relative'
      }}
    >
      <GameCoverItem {...props} />
      <LotteryDraw {...props} />
    </div>
  )
}

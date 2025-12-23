import React from 'react'
import { useTranslation } from 'react-i18next'
import { Flex, Img, StartFlex, Text } from 'components/El'

const IMAGES = {
  select: require('assets/hashLottery/position.png'),
  selected: require('assets/hashLottery/position_active.png')
}

export default ({ privateState, publicState }) => {
  const { t } = useTranslation()
  const {
    betPosition,
    handleToggleBetPosition,
    optionalTotalNum
  } = privateState
  return (
    <Flex flexDirection="column" height="auto" padding="10px 15px">
      <StartFlex height="auto" width="auto">
        {['万', '千', '百', '十', '个'].map((item, index) => {
          const active = betPosition.includes(item)
          return (
            <StartFlex
              key={index}
              width="auto"
              mr="10px"
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                handleToggleBetPosition(item)
              }}
            >
              <Img
                src={active ? IMAGES.selected : IMAGES.select}
                width="14px"
                height="auto"
                mr="3px"
              />
              <Text fontSize="14px" color="#000">
                {t(item)}
              </Text>
            </StartFlex>
          )
        })}
      </StartFlex>
      <Text fontSize="12px" color="#000" mt="10px">
        {t('你选择了')}
        <Text fontSize="12px" color="active" fontWeight="bold">
          {betPosition.length}
        </Text>
        {t('个位置， 系统自动根据位置组合成')}
        <Text fontSize="12px" color="active" fontWeight="bold">
          {optionalTotalNum}
        </Text>
        {t('个方案')}
      </Text>
    </Flex>
  )
}

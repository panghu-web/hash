import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { blockColorMap, corlorMaps } from 'enum'
import { renderLastNumberHighlight, verifyBlockHash } from 'utils'
import { CenterFlex, BetweenFlex, StartFlex, Text } from 'components/El'
import Icon from 'components/IconFont'

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
`

const ModalContainer = styled.div`
  width: 700px;
  max-height: 80vh;
  background: #fff;
  border-radius: 8px;
  z-index: 101;
  display: flex;
  flex-direction: column;
  animation: fadeIn 0.3s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-bottom: 1px solid #e7ebf9;
  position: relative;
`

const CloseButton = styled.div`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
`

const ModalContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0;
`

const LotteryHistoryModal = ({
  visible,
  onClose,
  pageState,
  address,
  lotteryBlockData
}) => {
  const { t } = useTranslation()
  const { data } = lotteryBlockData
  const { trendField } = pageState
  const betData = useSelector(state => state.hash.data)

  if (!visible) return null

  const columns = [
    { label: t('下注区块'), width: '20%' },
    { label: t('开奖结果'), width: '25%' },
    { label: t('区块哈希'), width: '30%' },
    { label: t('操作'), width: '25%' }
  ]

  const betDataBlockMap = address
    ? betData.reduce((p, c) => ({ ...p, [c.block_num]: c.block_num }), {})
    : {}

  return (
    <Overlay onClick={onClose}>
      <ModalContainer onClick={e => e.stopPropagation()}>
        <ModalHeader>
          <Text fontSize="16px" fontWeight="600" color="#333">
            {t('往期开奖')}
          </Text>
          <CloseButton onClick={onClose}>
            <Icon
              className="icon-close"
              color="#666"
              style={{ fontSize: '14px' }}
            />
          </CloseButton>
        </ModalHeader>

        <ModalContent>
          <BetweenFlex height="40px" bg="#d6e4ff">
            {columns.map((s, i) => (
              <CenterFlex
                key={i}
                width={s.width}
                color="#6476a0"
                fontSize="12px"
              >
                {s.label}
              </CenterFlex>
            ))}
          </BetweenFlex>
          <StartFlex
            flexDirection="column"
            style={{ maxHeight: 'calc(80vh - 100px)', overflow: 'auto' }}
          >
            {data.map((s, i) => {
              // 兼容历史数据（ws_ds/ws_dx）和新数据（ws_ds/ws_dx）
              const wsDs = s?.ws_ds || s?.ws_ds
              const wsDx = s?.ws_dx || s?.ws_dx
              // 数字颜色：优先使用 trendField，否则根据 wsDs 判断
              const numColor = s[trendField]
                ? blockColorMap[s[trendField]]
                : blockColorMap[wsDs]

              // 提取区块哈希的最后一个数字
              const hashLastDigit =
                s.block_hash
                  ?.split('')
                  ?.reverse()
                  ?.find(char => /[0-9]/.test(char)) || ''

              return (
                <BetweenFlex
                  height="44px"
                  bg={
                    betDataBlockMap[s.block_num]
                      ? '#e9f7f6'
                      : i % 2 === 0
                      ? '#ffffff'
                      : '#f6f9fe'
                  }
                  key={i}
                >
                  <CenterFlex width={'20%'} color="#575e71" fontSize="12px">
                    {s.block_num}
                  </CenterFlex>
                  <CenterFlex width={'25%'}>
                    <CenterFlex fontSize="14px" color={numColor} width="auto">
                      {hashLastDigit}
                    </CenterFlex>

                    <CenterFlex
                      fontSize="14px"
                      color={numColor}
                      width="auto"
                      mr="6px"
                    >
                      {s.last_num}
                    </CenterFlex>
                    <CenterFlex
                      width="1px"
                      height="18px"
                      bg="#e7ebf9"
                      mr="6px"
                    />
                    <CenterFlex
                      fontSize="10px"
                      color="white"
                      width="18px"
                      height="18px"
                      lineHeight="18px"
                      textAlign="center"
                      borderRadius="50%"
                      bg={corlorMaps[wsDs]}
                      mr="4px"
                    >
                      {wsDs}
                    </CenterFlex>
                    <CenterFlex
                      fontSize="10px"
                      color="white"
                      width="18px"
                      height="18px"
                      lineHeight="18px"
                      textAlign="center"
                      borderRadius="50%"
                      bg={corlorMaps[wsDx]}
                    >
                      {wsDx}
                    </CenterFlex>
                  </CenterFlex>
                  <CenterFlex width={'30%'} color="#575e71" fontSize="11px">
                    <Text color="#575e71" fontSize="11px">
                      ...
                      <span
                        dangerouslySetInnerHTML={{
                          __html: renderLastNumberHighlight(
                            s.block_hash.slice(-10),
                            numColor,
                            '#575e71'
                          )
                        }}
                      />
                    </Text>
                  </CenterFlex>
                  <CenterFlex width={'25%'}>
                    <Text
                      color="active"
                      fontSize="12px"
                      onClick={() => {
                        verifyBlockHash(s.block_num, { chain: 'tron' })
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      {t('点击验证')}
                    </Text>
                  </CenterFlex>
                </BetweenFlex>
              )
            })}
          </StartFlex>
        </ModalContent>
      </ModalContainer>
    </Overlay>
  )
}

export default LotteryHistoryModal

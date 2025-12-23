import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'
import { CenterFlex, Text } from 'components/El'
import useLuckyArrange from 'hooks/useLuckyArrange'
import { hasMobile } from 'utils'

const modelBg = require('../../../assets/img/discount/zh/LuckyArrange5/model_bg.png')
const receiveBtn = require('assets/envelope/receive_btn.png')

const Mask = styled.div`
  width: 100%;
  height: 100%;
  /* max-width: 500px; */
  position: fixed;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.75);
  animation: show 0.3s ease-in-out;
  @keyframes show {
    from {
      background: rgba(0, 0, 0, 0);
    }
    to {
      background: rgba(0, 0, 0, 0.6);
    }
  }
`

const Container = styled.div`
    width: 231.5px;
    height: 323px;
    background-image: url("${modelBg}");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
`

const Button = styled(CenterFlex)`
    width: 136px;
    height: 36px;
    font-size: 14px;
    color: #fff;
    border-radius: 18px;
    box-shadow: inset 0 0 13px 0 var(--invalid-name);
    background-image: linear-gradient(109deg, #e77bff 2%, #ff22a8 70%);
    cursor: pointer;
`

const levelMap = {
    '0': '未中奖',
    '1': '一等奖',
    '2': '二等奖',
    '3': '三等奖',
    '4': '四等奖',
    '5': '五等奖'
}

const WinningModal = () => {
  const { t } = useTranslation()
  const { winningData, setWinningData } = useLuckyArrange()
  const isMobile = hasMobile()
  return winningData ? (
    <Mask>
      <Container>
        <CenterFlex flexDirection="column" height="auto"  mt="140px">
            <Text color="#fff" fontSize="16px" mt="10px">{t(`获得${winningData?.game_name || ''}`)}</Text>
            <Text color="#fff" fontSize="14px" mt="5px">{t(`第${winningData?.periods || ''}期 ${levelMap[winningData?.level || '0']}`)}</Text>
            <Text fontFamily="D-DIN-PRO" color="#ffff00" fontSize="48px" lineHeight="1.1">{winningData?.amount || '0.00'}</Text>
            <CenterFlex flexDirection="column" height="auto" mt="4px">
              <Button
                width={'50%'}
                url={receiveBtn}
                onClick={() => {
                  setWinningData(null)
                  if (isMobile) {
                    navigate(`/discount?tab=${winningData?.game_name || '幸运排列5'}`)
                  } else {
                    navigate(`/welfare?tab=${winningData?.game_name || '幸运排列5'}`)
                  }
                }}
              >
                {t('确定')}
              </Button>
            </CenterFlex>
        </CenterFlex>
      </Container>
    </Mask>
  ) : null
}

export default WinningModal

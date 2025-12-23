import React, { useMemo, useState } from 'react'
import styled from 'styled-components'
import { FadingCircle } from 'styled-spinkit'
import { useTranslation } from 'react-i18next'
import {
  CenterFlex,
  BetweenFlex,
  Text,
  StartFlex,
  Grid,
  Button
} from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import IconFont from 'components/IconFont2'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { NoData } from 'components/Filter'

const Layout = styled.div`
  width: 100%;
  max-width: 500px;
  height: auto;
  position: fixed;
  bottom: 0;
  z-index: 4;
  border-top: 1px solid #e7ebf9;
  background-color: #fff;
`
const IsoscelesTrapezoid = styled.div`
  position: relative;
  width: 40px; /* 下底 */
  height: 18px; /* 高 */
  display: flex;
  align-items: center;
  justify-content: center;

  /* 用 ::after 模拟边框 */
  &::after {
    content: '';
    position: absolute;
    top: -1px;
    left: -1px;
    width: 42px;
    height: 19px;
    clip-path: polygon(10% 0, 90% 0, 100% 100%, 0 100%);
    background: #e7ebf9;
    z-index: -1;
  }
  /* 用 ::after 模拟边框 */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    clip-path: polygon(10% 0, 90% 0, 100% 100%, 0 100%);
    background: #fff;
    z-index: 1;
  }
  span {
    position: relative;
    color: #909fbb;
    z-index: 1;
  }
`
const Input = styled.input`
  width: 100%;
  border-radius: 8px;
  font-size: 12px;
  color: ${p => p.theme.colors.active};
  box-sizing: border-box;
  text-align: center;
  border: 1px solid #e7ebf9;
  height: 24px;
  background-color: #f6f9fe;
  ::placeholder {
    color: #aab7cf;
    font-size: 11px;
  }
`
const BetQuickSelect = ({ longDragonState, handleToggleBetQuickSelect }) => {
  const {
    handleQuickAmount,
    amountUnit,
    setAmountUnit,
    longDragonFixedAmount,
    handleOpenQucikAmount,
    isAllin
  } = longDragonState
  return (
    <Grid
      height="auto"
      padding="10px"
      gridGap="8px"
      gridTemplateColumns={`repeat(6, 1fr)`}
    >
      <Button
        onClick={handleOpenQucikAmount}
        width="auto"
        bg="#E7EBF9"
        height="24px"
        style={{
          minWidth: '50px'
        }}
      >
        <IconFont
          color="#6476A0"
          className={'icon-bianji-copy'}
          style={{ fontSize: '12px' }}
        />
      </Button>

      {longDragonFixedAmount?.map((s, i) => {
        const active = Number(s) === Number(amountUnit)
        return (
          <CenterFlex
            key={i}
            height="24px"
            borderRadius="6px"
            fontSize="12px"
            bg={active ? 'active' : '#E7EBF9'}
            color={active ? '#fff' : '#6476A0'}
            onClick={() => {
              setAmountUnit(Number(s))
            }}
          >
            {s}
          </CenterFlex>
        )
      })}
      {Array.from(Array(10 - longDragonFixedAmount?.length))?.map((s, i) => {
        return (
          <CenterFlex
            key={i}
            height="24px"
            borderRadius="6px"
            fontSize="12px"
            bg={'#E7EBF9'}
            color={'#c5cee0'}
          >
            待设置
          </CenterFlex>
        )
      })}
      <CenterFlex
        height="24px"
        borderRadius="6px"
        fontSize="12px"
        bg={isAllin ? 'active' : '#E7EBF9'}
        color={isAllin ? '#fff' : '#6476A0'}
        onClick={() => {
          handleQuickAmount({ label: '梭哈', value: 1 })
        }}
      >
        梭哈
      </CenterFlex>
    </Grid>
  )
}

const BetLogs = ({ closeModal, longDragonState }) => {
  const [current, setCurrent] = useState('未开奖')
  const { recentlyBetLogsList } = longDragonState
  const betLogs = useMemo(() => {
    return recentlyBetLogsList.filter(s => {
      if (current === '已开奖') {
        return [2, 3, 4].includes(s.status)
      } else if (current === '未开奖') {
        return [1].includes(s.status)
      }
      return false
    })
  }, [recentlyBetLogsList, current])
  return (
    <StartFlex
      bg="#fff"
      boxShadow="0 0 12px 0 #cfdff0"
      borderRadius="10px 10px 0 0"
      flexDirection="column"
      height="auto"
      style={{
        position: 'fixed',
        maxWidth: '500px',
        bottom: 0,
        zIndex: '5'
      }}
    >
      <BetweenFlex height="auto" padding="5px 10px">
        <Text
          color="active"
          fontSize="12px"
          style={{ textDecoration: 'underline' }}
          onClick={() => {
            closeModal && closeModal()
            navigate('/user/betRecord')
          }}
        >
          投注记录
        </Text>
        <StartFlex height="30px" width="auto" borderRadius="6px" bg="#E7EBF9">
          {['已开奖', '未开奖'].map((s, i) => {
            const active = s === current
            return (
              <CenterFlex
                key={i}
                width="80px"
                fontSize="12px"
                color={active ? '#fff' : '#575E71'}
                bg={active ? 'active' : ''}
                style={{ cursor: 'pointer' }}
                active={active}
                borderRadius="6px"
                onClick={() => {
                  setCurrent(s)
                }}
              >
                {s}
              </CenterFlex>
            )
          })}
        </StartFlex>
        <IconFont
          className="icon-close"
          color="#575e71"
          style={{ fontSize: '12px' }}
          onClick={() => {
            closeModal && closeModal()
          }}
        />
      </BetweenFlex>
      <BetweenFlex
        height="40px"
        borderTop="1px solid #e7ebf9"
        borderBottom="1px solid #e7ebf9"
      >
        <CenterFlex width="26%" flexDirection="column">
          <Text fontSize="12px" color="#575E71">
            玩法
          </Text>
        </CenterFlex>
        <CenterFlex width="20%">
          <Text fontSize="12px" color="#575E71">
            期数
          </Text>
        </CenterFlex>
        <CenterFlex width="10%">
          <Text fontSize="12px" color="#575E71">
            投注
          </Text>
        </CenterFlex>
        <CenterFlex width="22%" style={{ gap: '4px' }}>
          <Text fontSize="12px" color="#575E71">
            投注金额
          </Text>
        </CenterFlex>
        <CenterFlex width="22%" style={{ gap: '4px' }}>
          <Text fontSize="12px" color="#575E71">
            返还金额
          </Text>
        </CenterFlex>
      </BetweenFlex>
      <div
        style={{
          overflow: 'auto',
          height: 'auto',
          minHeight: '200px',
          maxHeight: '200px',
          width: '100%',
          boxSizing: 'border-box'
        }}
      >
        {betLogs.length === 0 && <NoData height="200px" />}
        {betLogs.map((s, i) => {
          return (
            <BetweenFlex key={i} height="40px" borderBottom="1px solid #e7ebf9">
              <CenterFlex width="26%" flexDirection="column">
                <Text fontSize="12px" color="#575E71">
                  {s.game_name}
                </Text>
                <Text fontSize="12px" color="#575E71">
                  {s.bet_content?.bet_content?.rule_full_name}
                </Text>
              </CenterFlex>
              <CenterFlex width="20%">
                <Text fontSize="12px" color="#575E71">
                  {s.periods?.slice(-10)}
                </Text>
              </CenterFlex>
              <CenterFlex width="10%">
                <Text fontSize="12px" color="#575E71">
                  {s.bet_content?.bet_content?.bet_content}
                </Text>
              </CenterFlex>
              <CenterFlex width="22%" style={{ gap: '4px' }}>
                <Text fontSize="12px" color="#575E71">
                  {s.bet_amount}
                </Text>
                <CurrencyIcon type={s.currency} width="12px" />
              </CenterFlex>
              <CenterFlex width="22%" style={{ gap: '4px' }}>
                <Text
                  fontSize="12px"
                  color={
                    s.payout_amount > 0
                      ? '#25b3a2'
                      : s.payout_amount < 0
                      ? '#ff3636'
                      : '#575E71'
                  }
                >
                  {s.payout_amount}
                </Text>
                <CurrencyIcon type={s.currency} width="12px" />
              </CenterFlex>
            </BetweenFlex>
          )
        })}
      </div>
    </StartFlex>
  )
}

export default props => {
  const { t } = useTranslation()
  const { longDragonState } = props
  const {
    handleInitState,
    amountUnit,
    setAmountUnit,
    betAmountTotal,
    betTotal,
    handleSubmit,
    isBetLotteryLoading
  } = longDragonState

  const [showBetQuick, setShowBetQuick] = useState(true)
  const [showBetLogs, setShowBetLogs] = useState(false)
  return (
    <>
      <Layout>
        <IsoscelesTrapezoid
          style={{
            position: 'absolute',
            top: '-17px',
            left: '10px'
          }}
          onClick={() => {
            setShowBetQuick(!showBetQuick)
          }}
        >
          <span>
            <IconFont
              className={
                showBetQuick
                  ? 'icon-chevron_top_double_fill'
                  : 'icon-chevron_down_double_fill'
              }
            />
          </span>
        </IsoscelesTrapezoid>
        {showBetQuick && (
          <BetQuickSelect
            longDragonState={longDragonState}
            setShowBetQuick={setShowBetQuick}
          />
        )}
        <BetweenFlex height="56px" borderTop="1px solid #e7ebf9">
          <CenterFlex
            flexDirection="column"
            alignItems="flex-start"
            flex="1"
            pl="8px"
            style={{ gap: '4px' }}
          >
            <BetweenFlex
              width="auto"
              bg="#fff"
              height="24px"
              border="1px solid #E7EBF9"
              borderRadius="8px"
            >
              <Input
                value={amountUnit}
                type={'number'}
                placeholder="输入投注金额"
                style={{
                  width: '80px'
                }}
                onKeyDown={event => {
                  const invalidChars = ['-', '+', 'e', 'E']
                  if (
                    invalidChars.includes(event.key) ||
                    (amountUnit === '' && event.key === '.')
                  ) {
                    event.preventDefault()
                  }
                }}
                onChange={event => {
                  const inputValue = event.target.value
                  setAmountUnit(inputValue)
                }}
                onBlur={e => {
                  if (amountUnit === '' || amountUnit === '0') setAmountUnit(1)
                }}
              />
            </BetweenFlex>
            <StartFlex width="auto" height="16px">
              <Text color="#909fbb" fontSize="11px" lineHeight="20px">
                {t('已选')}
              </Text>
              <Text
                color="active"
                fontSize="11px"
                lineHeight="20px"
                mr="3px"
                ml="3px"
              >
                {betTotal}
              </Text>
              <Text color="#909fbb" fontSize="11px" lineHeight="20px">
                {t('注')}
              </Text>
              <Text lineHeight="20px" color="#909fbb" fontSize="11px" ml="3px">
                {t('共')}
              </Text>
              <Text
                lineHeight="20px"
                color="active"
                fontSize="11px"
                mr="3px"
                ml="3px"
              >
                {betAmountTotal}
              </Text>
              <CurrencyIcon height="12px" width="auto" />
            </StartFlex>
          </CenterFlex>
          <CenterFlex
            width="60px"
            flexDirection="column"
            bg={'#24B3A2'}
            onClick={() => {
              setShowBetLogs(true)
            }}
          >
            <Text color="#fff" fontSize="12px">
              {t('近期投注')}
            </Text>
          </CenterFlex>
          <CenterFlex
            width="60px"
            flexDirection="column"
            bg={'#E1F1FF'}
            onClick={handleInitState}
          >
            <Text color="active" fontSize="12px">
              {t('清空')}
            </Text>
          </CenterFlex>
          <CenterFlex
            width="60px"
            color="#fff"
            fontSize="12px"
            bg={!isBetLotteryLoading && betTotal > 0 ? 'active' : '#c5cee0'}
            onClick={() => {
              if (betTotal === 0) {
                Toast.fail('请选择投注号码', 1)
                return
              }
              handleSubmit()
            }}
          >
            {isBetLotteryLoading ? (
              <>
                <CenterFlex width="18px" height="18px">
                  <FadingCircle size={16} color={'white'} />
                </CenterFlex>
                <Text fontSize="12px" color="white" ml="2px">
                  {t('投注中')}
                </Text>
              </>
            ) : (
              <Text fontSize="12px" color={'white'}>
                {t('立即投注')}
              </Text>
            )}
          </CenterFlex>
        </BetweenFlex>
      </Layout>
      {showBetLogs && (
        <BetLogs
          closeModal={() => {
            setShowBetLogs(false)
          }}
          longDragonState={longDragonState}
        />
      )}
    </>
  )
}

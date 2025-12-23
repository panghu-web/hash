import React, { useState, Fragment, useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { CenterFlex, StartFlex, BetweenFlex, Text, Img } from 'components/El'
import useManualBet from 'hooks/useManualBet'
import useSoundEffects from 'hooks/useSoundEffects'
import { CURRENCY_All_UNIT, corlorMaps } from 'enum'
import { FadingCircle } from 'styled-spinkit'
import { BetPool } from 'components/FusionGame/BetPool'
const Layout = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: auto;
  position: relative;
  /* border-radius: 8px;
  box-shadow: 0 0 12px 0 #cfdff0;
  background: #fff;
  margin-top: 10px; */
`
const Input = styled.input`
  flex: 1;
  border-radius: 8px;
  font-size: 12px;
  color: ${p => p.theme.colors.active};
  box-sizing: border-box;
  padding: 0 10px;
  text-align: center;
  border: solid 1px #e7ebf9;
  background-color: #f6f9fe;
  height: 32px;
  :focus {
    border: 1px solid ${p => p.theme.colors.active};
  }
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`

const Box = styled.div`
  width: 100%;
  height: auto;
  box-sizing: border-box;
  position: relative;
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  grid-auto-rows: max-content;
  grid-gap: 10px;
`

const SetBetAmount = props => {
  const {
    handleQuickSelect,
    reset,
    inputValue,
    handleInputChange,
    isDisable,
    loading,
    handleSubmit,
    fixed_amount,
    limit,
    game_id
  } = props
  const { t } = useTranslation()
  const { playSound } = useSoundEffects()
  const { f_game } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const amountList = useMemo(
    () =>
      f_game?.[game_id]?.[currency]?.fixed_amount
        ?.split(',')
        ?.filter(s => s !== '')
        ?.map(s => Number(s)) ||
      (fixed_amount?.length > 0 ? fixed_amount : [10, 20, 40, 80, 160]),
    [currency, f_game, fixed_amount, game_id]
  )
  const [clicked, setClicked] = useState('')
  return (
    <StartFlex flexDirection="column" height="auto" mt="10px">
      <Box>
        {amountList.map((s, i) => {
          const active = clicked === s
          return (
            <CenterFlex
              borderRadius="8px"
              bg={active ? 'active' : '#e7ebf9'}
              height="32px"
              color={active ? 'white' : '#575e71'}
              fontSize="12px"
              fontWeight="bold"
              style={{
                cursor: 'pointer'
              }}
              key={i}
              onClick={() => {
                playSound('click')
                handleQuickSelect(s)
                setClicked(s)
              }}
            >
              {s}
            </CenterFlex>
          )
        })}
      </Box>

      <BetweenFlex height="34px" mt="10px">
        <CenterFlex
          borderRadius="8px"
          width="80px"
          bg="#f6f9fe"
          color="#6476a0"
          fontSize="12px"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            playSound('click')
            setClicked('')
            reset()
          }}
        >
          {t('重置')}
        </CenterFlex>
        <CenterFlex
          height="32px"
          style={{ position: 'relative' }}
          flex="1"
          margin="0 10px"
        >
          <Input
            placeholder="输入金额"
            value={inputValue}
            onChange={e => {
              handleInputChange(e)
              setClicked('')
            }}
            max={limit}
            // type="number"
          />
          {Boolean(inputValue) && (
            <Img
              src={require('assets/agent/clear.png')}
              width="14px"
              height="auto"
              onClick={() => {
                setClicked('')
                reset()
              }}
              style={{
                position: 'absolute',
                right: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                cursor: 'pointer'
              }}
            />
          )}
        </CenterFlex>
        <CenterFlex
          borderRadius="8px"
          width="80px"
          bg={isDisable ? 'active' : '#909fbb'}
          color="white"
          fontSize="12px"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            playSound('click')
            isDisable && handleSubmit()
          }}
        >
          {loading ? (
            <>
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="12px" color="white" ml="2px">
                投注中
              </Text>
            </>
          ) : (
            <Text fontSize="14px" color={'white'}>
              确定
            </Text>
          )}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const Empty = () => (
  <CenterFlex height="20px">未匹配到对应游戏投注模版</CenterFlex>
)

// 尾数单双 幸运单双  一分彩尾数单双 三分彩尾数单双  五分彩尾数单双
const DS = ({ pageState, currentPeriod, setUpdateCount }) => {
  const { game_id, fixed_amount, blockSpace } = pageState
  const isThreeSeconds = blockSpace === 1
  const { t } = useTranslation()
  const betList = [
    { value: '单', bg: 'rgba(36, 179, 162, 0.08)', color: '#24b3a2' },
    { value: '双', bg: 'rgba(255, 232, 232, 0.4)', color: '#ff3636' }
  ]
  const { currency } = useSelector(state => state.wallet)
  const initParams = {
    bet_content: betList[0]?.value,
    currency: Number(currency),
    bet_amount: 0,
    game_id
  }
  const limit = pageState[`limit${CURRENCY_All_UNIT[currency]}`]
  const manualBetState = useManualBet({
    setUpdateCount,
    currentPeriod,
    initParams,
    game_id,
    limit,
    betList
  })
  const { params, setParams, betTotal } = manualBetState
  const { playSound } = useSoundEffects()
  return (
    <Fragment>
      <CenterFlex
        height={!isThreeSeconds ? '18px' : 0}
        mt={!isThreeSeconds ? '10px' : 0}
      >
        {!isThreeSeconds ? (
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {t('当期投注额累计')}
            </Text>
            {betTotal.map((s, i) => {
              return (
                <Fragment key={i}>
                  <Text color={corlorMaps[s.label]} fontSize="14px" ml="4px">
                    {t(s.label)}
                  </Text>
                  <Text
                    color="active"
                    fontSize="14px"
                    ml="2px"
                    fontWeight="bold"
                  >
                    {s[CURRENCY_All_UNIT[currency]]}
                  </Text>
                </Fragment>
              )
            })}
          </StartFlex>
        ) : (
          <Text></Text>
        )}
      </CenterFlex>
      <CenterFlex mt="10px">
        {betList.map((s, i) => {
          const active = s.value === params?.bet_content
          return (
            <CenterFlex
              key={i}
              flexDirection="column"
              width="50%"
              height="110px"
              borderRadius={
                i === 0
                  ? '55px 0 0 55px'
                  : i === betList.length - 1
                  ? '0 55px 55px 0'
                  : '0'
              }
              border={active ? `1px solid ${s.color}` : `1px solid transparent`}
              bg={s.bg}
              mr="1px"
              padding="6px 0"
              onClick={() => {
                playSound('click')
                setParams({ ...params, bet_content: s.value })
              }}
            >
              <CenterFlex
                width="40px"
                height="40px"
                color={s.color}
                fontSize="40px"
                fontWeight="600"
              >
                {t(s.value)}
              </CenterFlex>
              <BetweenFlex
                width="60%"
                mt="10px"
                height="30px"
                borderRadius="15px"
                bg="#e7ebf9"
                padding="0 10px"
              >
                <Text color="#575e71" fontSize="12px">
                  {t('总下注')}
                </Text>
                <Text color="active" fontSize="14px" fontWeight="bold">
                  {active ? params.bet_amount : 0}
                </Text>
              </BetweenFlex>
            </CenterFlex>
          )
        })}
      </CenterFlex>
      <SetBetAmount
        {...manualBetState}
        fixed_amount={fixed_amount}
        limit={limit}
      />
    </Fragment>
  )
}
// 尾数大小
const DX = ({ pageState, currentPeriod, setUpdateCount }) => {
  const { game_id, fixed_amount, blockSpace } = pageState
  const isThreeSeconds = blockSpace === 1
  const { t } = useTranslation()
  const betList = [
    { value: '大', bg: 'rgba(36, 179, 162, 0.08)', color: '#24b3a2' },
    { value: '小', bg: 'rgba(255, 232, 232, 0.4)', color: '#ff3636' }
  ]
  const { currency } = useSelector(state => state.wallet)
  const initParams = {
    bet_content: betList[0]?.value,
    currency: Number(currency),
    bet_amount: 0,
    game_id
  }
  const limit = pageState[`limit${CURRENCY_All_UNIT[currency]}`]
  const manualBetState = useManualBet({
    setUpdateCount,
    currentPeriod,
    initParams,
    game_id,
    limit,
    betList
  })
  const { params, setParams, betTotal } = manualBetState
  const { playSound } = useSoundEffects()
  return (
    <Fragment>
      <BetweenFlex height={!isThreeSeconds ? '18px' : 0}>
        {!isThreeSeconds ? (
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {t('当期投注额累计')}
            </Text>
            {betTotal.map((s, i) => {
              return (
                <Fragment key={i}>
                  <Text color={corlorMaps[s.label]} fontSize="14px" ml="4px">
                    {t(s.label)}
                  </Text>
                  <Text
                    color="active"
                    fontSize="14px"
                    ml="2px"
                    fontWeight="bold"
                  >
                    {s[CURRENCY_All_UNIT[currency]]}
                  </Text>
                </Fragment>
              )
            })}
          </StartFlex>
        ) : (
          <Text></Text>
        )}
      </BetweenFlex>
      <CenterFlex mt="10px">
        {betList.map((s, i) => {
          const active = s.value === params?.bet_content
          return (
            <CenterFlex
              key={i}
              flexDirection="column"
              width="50%"
              height="110px"
              borderRadius={
                i === 0
                  ? '55px 0 0 55px'
                  : i === betList.length - 1
                  ? '0 55px 55px 0'
                  : '0'
              }
              border={active ? `1px solid ${s.color}` : `1px solid transparent`}
              bg={s.bg}
              mr="1px"
              padding="6px 0"
              onClick={() => {
                playSound('click')
                setParams({ ...params, bet_content: s.value })
              }}
            >
              <CenterFlex
                width="40px"
                height="40px"
                color={s.color}
                fontSize="40px"
                fontWeight="600"
              >
                {t(s.value)}
              </CenterFlex>
              <BetweenFlex
                width="60%"
                mt="10px"
                height="30px"
                borderRadius="15px"
                bg="#e7ebf9"
                padding="0 10px"
              >
                <Text color="#575e71" fontSize="12px">
                  {t('总下注')}
                </Text>
                <Text color="active" fontSize="14px" fontWeight="bold">
                  {active ? params.bet_amount : 0}
                </Text>
              </BetweenFlex>
            </CenterFlex>
          )
        })}
      </CenterFlex>
      <SetBetAmount
        {...manualBetState}
        fixed_amount={fixed_amount}
        limit={limit}
      />
    </Fragment>
  )
}
//幸运庄闲
const ZX = ({ pageState, currentPeriod, setUpdateCount }) => {
  const { game_id, fixed_amount, blockSpace } = pageState
  const isThreeSeconds = blockSpace === 1
  const { t } = useTranslation()
  const betList = [
    { value: '庄', bg: 'rgba(255, 232, 232, 0.4)', color: '#ff3636' },
    { value: '和', bg: '#f5f8ff', color: '#7693cc', isEightTimes: true },
    { value: '闲', bg: 'rgba(36, 179, 162, 0.08)', color: '#24b3a2' }
  ]
  const { currency } = useSelector(state => state.wallet)
  const initParams = {
    bet_content: betList[0]?.value,
    currency: Number(currency),
    bet_amount: 0,
    game_id
  }
  const limit = pageState[`limit${CURRENCY_All_UNIT[currency]}`]
  const manualBetState = useManualBet({
    setUpdateCount,
    currentPeriod,
    initParams,
    game_id,
    limit,
    betList
  })
  const { params, setParams, betTotal } = manualBetState
  const { playSound } = useSoundEffects()
  return (
    <Fragment>
      <BetweenFlex height={!isThreeSeconds ? '18px' : 0}>
        {!isThreeSeconds ? (
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {t('当期投注额累计')}
            </Text>
            {betTotal.map((s, i) => {
              return (
                <Fragment key={i}>
                  <Text color={corlorMaps[s.label]} fontSize="14px" ml="4px">
                    {t(s.label)}
                  </Text>
                  <Text
                    color="active"
                    fontSize="14px"
                    ml="2px"
                    fontWeight="bold"
                  >
                    {s[CURRENCY_All_UNIT[currency]]}
                  </Text>
                </Fragment>
              )
            })}
          </StartFlex>
        ) : (
          <Text></Text>
        )}
      </BetweenFlex>
      <BetweenFlex mt="10px">
        {betList.map((s, i) => {
          const active = s.value === params?.bet_content
          return (
            <CenterFlex
              key={i}
              flexDirection="column"
              width="32%"
              height="110px"
              borderRadius={'8px'}
              border={active ? `1px solid ${s.color}` : `1px solid transparent`}
              bg={s.bg}
              style={{
                position: 'relative',
                cursor: 'pointer'
              }}
              onClick={() => {
                playSound('click')
                setParams({ ...params, bet_content: s.value })
              }}
            >
              {s.isEightTimes && (
                <CenterFlex
                  height="20px"
                  width="44px"
                  borderRadius="0 8px 0 8px"
                  bg="#ff3636"
                  color="#fff"
                  fontSize="12px"
                  style={{
                    position: 'absolute',
                    top: '0',
                    right: '0'
                  }}
                >
                  8倍
                </CenterFlex>
              )}
              <CenterFlex
                width="40px"
                height="40px"
                color={s.color}
                fontSize="40px"
                fontWeight="600"
              >
                {t(s.value)}
              </CenterFlex>
              <CenterFlex
                height="30px"
                width="70%"
                borderRadius="15px"
                bg="#e7ebf9"
                mt="10px"
                padding="0 10px"
              >
                <Text color="#575e71" fontSize="12px">
                  {t('总下注')}
                </Text>
                <Text color="active" fontSize="14px" fontWeight="bold">
                  {active ? params.bet_amount : 0}
                </Text>
              </CenterFlex>
            </CenterFlex>
          )
        })}
      </BetweenFlex>
      <SetBetAmount
        {...manualBetState}
        fixed_amount={fixed_amount}
        limit={limit}
      />
    </Fragment>
  )
}
//幸运哈希
const HX = ({ pageState, currentPeriod, setUpdateCount }) => {
  const { game_id, fixed_amount, blockSpace } = pageState
  const isThreeSeconds = blockSpace === 1
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)
  const initParams = {
    bet_content: '分别是字母数字',
    currency: Number(currency),
    bet_amount: 0,
    game_id
  }
  const limit = pageState[`limit${CURRENCY_All_UNIT[currency]}`]
  const manualBetState = useManualBet({
    setUpdateCount,
    currentPeriod,
    initParams,
    game_id,
    limit,
    betList: [{ value: initParams.bet_content }]
  })
  const { params, betTotal } = manualBetState
  return (
    <Fragment>
      <BetweenFlex height={!isThreeSeconds ? '18px' : 0}>
        {!isThreeSeconds ? (
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {t('当期投注额累计')}
            </Text>
            <Text color="active" fontSize="14px" ml="2px" fontWeight="bold">
              {betTotal[0]?.[CURRENCY_All_UNIT[currency]]}
            </Text>
          </StartFlex>
        ) : (
          <Text></Text>
        )}
      </BetweenFlex>
      <CenterFlex height="110px" mt="10px" style={{ position: 'relative' }}>
        {/* <Img src={require('assets/bet/hx.jpg')} width="110%" height="110px" /> */}
        <CenterFlex
          borderRadius="55px"
          bg="#f6f9fe"
          height="110px"
          width="100%"
          padding="8px"
        >
          <CenterFlex
            borderRadius="45px"
            bg="#f6f9fe"
            border="4px solid #fff"
            alignItems="flex-start"
          >
            <Text color="#99b6ff" fontWeight="bold" fontSize="28px">
              HASH
            </Text>
          </CenterFlex>
        </CenterFlex>
        <BetweenFlex
          style={{
            position: 'absolute',
            bottom: '22px',
            left: '50%',
            transform: 'translateX(-50%)'
          }}
          height="32px"
          width="30%"
          borderRadius="16px"
          bg="#ffffff"
          padding="0 10px"
        >
          <Text color="#575e71" fontSize="12px">
            {t('总下注')}
          </Text>
          <Text color="active" fontSize="14px" fontWeight="bold">
            {params.bet_amount || 0}
          </Text>
        </BetweenFlex>
      </CenterFlex>
      <SetBetAmount
        {...manualBetState}
        fixed_amount={fixed_amount}
        limit={limit}
      />
    </Fragment>
  )
}
//牛牛 五张牛牛
const NN = ({ pageState, currentPeriod, setUpdateCount }) => {
  const { game_id, fixed_amount, blockSpace } = pageState
  const isThreeSeconds = blockSpace === 1
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)
  const initParams = {
    bet_content: '闲',
    currency: Number(currency),
    bet_amount: 0,
    game_id
  }
  const limit = pageState[`limit${CURRENCY_All_UNIT[currency]}`]
  const manualBetState = useManualBet({
    setUpdateCount,
    currentPeriod,
    initParams,
    game_id,
    limit,
    betList: [{ value: initParams.bet_content }]
  })
  const { params, betTotal } = manualBetState
  return (
    <Fragment>
      <BetweenFlex height={!isThreeSeconds ? '18px' : 0}>
        {!isThreeSeconds ? (
          <StartFlex width="auto">
            <Text color="#575e71" fontSize="14px">
              {t('当期投注额累计')}
            </Text>
            <Text color="active" fontSize="14px" ml="3px">
              {betTotal[0]?.[CURRENCY_All_UNIT[currency]]}
            </Text>
          </StartFlex>
        ) : (
          <Text></Text>
        )}
      </BetweenFlex>
      <CenterFlex height="auto" mt="10px" style={{ position: 'relative' }}>
        {/* <Img src={require('assets/bet/nn.jpg')} width="100%" height="auto" /> */}
        <CenterFlex
          borderRadius="55px"
          bg="#f6f9fe"
          height="110px"
          width="100%"
          padding="8px"
        >
          <CenterFlex
            borderRadius="45px"
            bg="#f6f9fe"
            border="4px solid #fff"
            alignItems="flex-start"
          >
            <Text color="#99b6ff" fontWeight="bold" fontSize="28px">
              牛闲
            </Text>
          </CenterFlex>
        </CenterFlex>
        <BetweenFlex
          style={{
            position: 'absolute',
            bottom: '22px',
            left: '50%',
            transform: 'translateX(-50%)'
          }}
          height="32px"
          width="30%"
          borderRadius="16px"
          bg="#ffffff"
          padding="0 10px"
        >
          <Text color="#575e71" fontSize="12px">
            {t('总下注')}
          </Text>
          <Text color="active" fontSize="14px" fontWeight="bold">
            {params.bet_amount || 0}
          </Text>
        </BetweenFlex>
      </CenterFlex>
      <SetBetAmount
        {...manualBetState}
        fixed_amount={fixed_amount}
        limit={limit}
      />
    </Fragment>
  )
}

// n秒哈希 - 大小单双组合投注（6秒/9秒/15秒/30秒）
// eslint-disable-next-line no-unused-vars
const NSHashDXDS = ({ pageState, currentPeriod, setUpdateCount }) => {
  const { game_id, fixed_amount } = pageState
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)

  // n秒哈希的betList配置
  const betList = [
    { value: '单', bg: '#24b3a2', color: '#24b3a2' },
    { value: '双', bg: '#ff3636', color: '#ff3636' },
    { value: '大', bg: '#24b3a2', color: '#24b3a2' },
    { value: '小', bg: '#ff3636', color: '#ff3636' }
  ]

  const initParams = {
    bet_content: betList[0]?.value,
    currency: Number(currency),
    bet_amount: 0,
    game_id
  }

  const limit = pageState[`limit${CURRENCY_All_UNIT[currency]}`]

  const manualBetState = useManualBet({
    setUpdateCount,
    currentPeriod,
    initParams,
    game_id,
    limit,
    betList
  })

  const { betTotal } = manualBetState

  // 获取用户自定义金额列表
  const { f_game } = useSelector(state => state.user)
  const amountList = useMemo(
    () =>
      f_game?.[game_id]?.[currency]?.fixed_amount
        ?.split(',')
        ?.filter(s => s !== '')
        ?.map(s => Number(s)) ||
      (fixed_amount?.length > 0
        ? fixed_amount
        : [10, 20, 50, 100, 500, 1000, 2000, 3000, 5000, 10000]),
    [currency, f_game, fixed_amount, game_id]
  )

  return (
    <Fragment>
      {/* 当期投注额累计 */}
      <BetweenFlex height="18px" mt="10px">
        <StartFlex width="auto">
          <Text color="#575e71" fontSize="14px">
            {t('当期投注额累计')}
          </Text>
          {betTotal.map((s, i) => {
            return (
              <Fragment key={i}>
                <Text color={corlorMaps[s.label]} fontSize="14px" ml="4px">
                  {t(s.label)}
                </Text>
                <Text color="active" fontSize="14px" ml="2px" fontWeight="bold">
                  {s[CURRENCY_All_UNIT[currency]]}
                </Text>
              </Fragment>
            )
          })}
        </StartFlex>
      </BetweenFlex>

      {/* DXDS 投注区域 - PC端样式 */}
      <BetPool
        pageState={pageState}
        manualBetState={manualBetState}
        selectedChildTypes={null}
        chipAnimation={null}
        amountList={amountList}
      />

      {/* 金额选择区域 */}
      <SetBetAmount
        {...manualBetState}
        fixed_amount={fixed_amount}
        limit={limit}
        game_id={game_id}
      />
    </Fragment>
  )
}

const Map = {
  niuniu: NN,
  wznn: NN,
  xyhx: HX,
  xyzx: ZX,
  xyds: DS,
  wsds: DS,
  yfcwsds: DS,
  sfcwsds: DS,
  wfcwsds: DS,
  wsdx: DX,
  // 6秒/9秒/15秒/30秒 尾数单双
  lmwsds: DS,
  jmwsds: DS,
  swmwsds: DS,
  ssmwsds: DS
}
export default props => {
  const { pageState } = props
  const Component = Map[pageState.type] || Empty
  return (
    <Layout>
      <Component {...props} />
    </Layout>
  )
}

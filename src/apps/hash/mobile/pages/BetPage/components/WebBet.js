import React, { useState, Fragment, useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { CenterFlex, StartFlex, BetweenFlex, Text, Img } from 'components/El'
import useManualBet from 'hooks/useManualBet'
import useSoundEffects from 'hooks/useSoundEffects'
import { CURRENCY_All_UNIT, corlorMaps } from 'enum'
import { Popover } from 'antd-mobile'
import { setShowModal } from 'slices/ui'

const Layout = styled.div`
  box-sizing: border-box;
  width: 100%;
  height: auto;
  position: relative;
  border-radius: 8px;
  padding: 10px;
  box-shadow: 0 0 12px 0 #cfdff0;
  background: #fff;
  margin-top: 10px;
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
  }
`

const Box = styled.div`
  width: 100%;
  height: auto;
  box-sizing: border-box;
  position: relative;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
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

      <CenterFlex height="32px" mt="10px" style={{ position: 'relative' }}>
        <Input
          placeholder="输入金额"
          value={inputValue}
          onChange={e => {
            handleInputChange(e)
            setClicked('')
          }}
          max={limit}
          type="number"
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
              transform: 'translateY(-50%)'
            }}
          />
        )}
      </CenterFlex>

      <BetweenFlex height="34px" mt="10px">
        <CenterFlex
          borderRadius="8px"
          flex="1"
          bg="#f6f9fe"
          color="#6476a0"
          fontSize="12px"
          onClick={() => {
            playSound('click')
            setClicked('')
            reset()
          }}
        >
          {t('重置')}
        </CenterFlex>
        <CenterFlex
          ml="12px"
          borderRadius="8px"
          flex="1"
          bg={isDisable ? 'active' : '#909fbb'}
          color="white"
          fontSize="12px"
          onClick={() => {
            playSound('click')
            isDisable && handleSubmit()
          }}
        >
          {t('确定')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
const Empty = () => (
  <CenterFlex height="20px">未匹配到对应游戏投注模版</CenterFlex>
)

const Setting = ({ pageState }) => {
  const { game_id, limitTRX, limitUSDT, limitCNY, fixed_amount } = pageState
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const dispatch = useDispatch()
  return (
    <Popover
      overlayClassName="fortest"
      overlayStyle={{ color: 'currentColor' }}
      visible={visible}
      overlay={[
        <StartFlex
          width="auto"
          height="34px"
          borderBottom="1px solid #e7ebf9"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'GameSetModal',
                extra: {
                  game_id,
                  limitTRX,
                  limitUSDT,
                  limitCNY,
                  fixed_amount
                }
              })
            )
            setVisible(false)
          }}
        >
          <Img
            src={require('assets/icons/setting.svg')}
            width="14px"
            height="auto"
          />
          <Text color="#575e71" fontSize="14px" ml="5px">
            {t('按键设置')}
          </Text>
        </StartFlex>,

        <StartFlex
          width="auto"
          height="34px"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'SoundSetModal'
              })
            )
            setVisible(false)
          }}
        >
          <Img
            src={require('assets/icons/vioce.svg')}
            width="14px"
            height="auto"
          />
          <Text color="#575e71" fontSize="14px" ml="5px">
            {t('声音设置')}
          </Text>
        </StartFlex>
      ]}
      align={{
        overflow: { adjustY: 0, adjustX: 0 },
        offset: [-25, 6]
      }}
      onVisibleChange={v => {
        setVisible(v)
      }}
    >
      <StartFlex width="74px" height="20px" bg="#e1f1ff" borderRadius="4px">
        <Img src={require('assets/icons/set.svg')} width="20px" height="auto" />
        <Text color="active" fontSize="12px" lineHeight="20px">
          {t('游戏设置')}
        </Text>
      </StartFlex>
    </Popover>
  )
}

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
      <BetweenFlex height="18px">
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
        <Setting pageState={pageState} />
      </BetweenFlex>
      <CenterFlex mt="10px">
        {betList.map((s, i) => {
          const active = s.value === params?.bet_content
          return (
            <CenterFlex
              key={i}
              flexDirection="column"
              width="48%"
              height="96px"
              borderRadius={
                i === 0
                  ? '48px 0 0 48px'
                  : i === betList.length - 1
                  ? '0 48px 48px 0'
                  : '0'
              }
              padding="10px"
              border={active ? `1px solid ${s.color}` : `1px solid transparent`}
              bg={s.bg}
              mr="1px"
              onClick={() => {
                playSound('click')
                setParams({ ...params, bet_content: s.value })
              }}
              style={{ position: 'relative' }}
            >
              <CenterFlex
                width="30px"
                height="30px"
                color={s.color}
                fontSize="30px"
                fontWeight="600"
              >
                {t(s.value)}
              </CenterFlex>
              <BetweenFlex
                width="80%"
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
      <BetweenFlex height="18px">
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
        <Setting pageState={pageState} />
      </BetweenFlex>
      <CenterFlex mt="10px">
        {betList.map((s, i) => {
          const active = s.value === params?.bet_content
          return (
            <CenterFlex
              key={i}
              flexDirection="column"
              width="48%"
              height="96px"
              borderRadius={
                i === 0
                  ? '48px 0 0 48px'
                  : i === betList.length - 1
                  ? '0 48px 48px 0'
                  : '0'
              }
              padding="10px"
              border={active ? `1px solid ${s.color}` : `1px solid #dce5f5`}
              bg={active ? `${s.bg}` : `#fff`}
              onClick={() => {
                playSound('click')
                setParams({ ...params, bet_content: s.value })
              }}
              style={{ position: 'relative' }}
            >
              <CenterFlex
                width="30px"
                height="30px"
                color={s.color}
                fontSize="30px"
                fontWeight="600"
              >
                {t(s.value)}
              </CenterFlex>
              <BetweenFlex
                width="80%"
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
    { value: '和', bg: '#f5f8ff', color: '#7693cc' },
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
      <BetweenFlex height="18px">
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
        <Setting pageState={pageState} />
      </BetweenFlex>
      <CenterFlex mt="10px">
        {betList.map((s, i) => {
          const active = s.value === params?.bet_content
          return (
            <CenterFlex
              key={i}
              flexDirection="column"
              width="33%"
              height="96px"
              borderRadius={
                i === 0
                  ? '48px 0 0 48px'
                  : i === betList.length - 1
                  ? '0 48px 48px 0'
                  : '0'
              }
              border={active ? `1px solid ${s.color}` : `1px solid transparent`}
              bg={s.bg}
              mr="1px"
              onClick={() => {
                playSound('click')
                setParams({ ...params, bet_content: s.value })
              }}
              style={{ position: 'relative' }}
            >
              <CenterFlex
                width="20px"
                height="20px"
                color={s.color}
                fontSize="20px"
                fontWeight="600"
              >
                {t(s.value)}
              </CenterFlex>
              <BetweenFlex
                height="30px"
                width="80%"
                mt="10px"
                borderRadius="15px"
                bg="#e7ebf9"
                padding="0 5px"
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
      <BetweenFlex height="18px">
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
        <Setting pageState={pageState} />
      </BetweenFlex>
      <CenterFlex height="auto" mt="10px" style={{ position: 'relative' }}>
        <Img src={require('assets/bet/hx.jpg')} width="100%" height="auto" />
        <BetweenFlex
          style={{
            position: 'absolute',
            bottom: '25px',
            left: '50%',
            transform: 'translateX(-50%)'
          }}
          height="32px"
          width="40%"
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
      <BetweenFlex height="18px">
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
        <Setting pageState={pageState} />
      </BetweenFlex>
      <CenterFlex height="auto" mt="10px" style={{ position: 'relative' }}>
        <Img src={require('assets/bet/nn.jpg')} width="100%" height="auto" />
        <BetweenFlex
          style={{
            position: 'absolute',
            bottom: '25px',
            left: '50%',
            transform: 'translateX(-50%)'
          }}
          height="32px"
          width="40%"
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
  wsdx: DX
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

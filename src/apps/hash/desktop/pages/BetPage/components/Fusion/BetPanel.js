import React, { useState, useMemo } from 'react'
import styled from 'styled-components'
import { FadingCircle } from 'styled-spinkit'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { CenterFlex, BetweenFlex, Text, StartFlex, Button } from 'components/El'
import IconFont from 'components/IconFont2'
import { message } from 'antd'
import Tabs from 'components/Tabs'
import { CURRENCY_All_UNIT } from 'enum'
import { BetSettingsModal } from 'components/FusionGame/BetSettingsModal'
import { Toast } from 'antd-mobile'

const IMAGES = {
  q1: require('assets/hashLottery/cl/q1.png'),
  q2: require('assets/hashLottery/cl/q2.png'),
  q3: require('assets/hashLottery/cl/q3.png'),
  q4: require('assets/hashLottery/cl/q4.png'),
  q5: require('assets/hashLottery/cl/q5.png'),
  q6: require('assets/hashLottery/cl/q6.png'),
  q7: require('assets/hashLottery/cl/q7.png'),
  q8: require('assets/hashLottery/cl/q8.png'),
  q9: require('assets/hashLottery/cl/q9.png'),
  q10: require('assets/hashLottery/cl/q10.png')
}
const colorMap = {
  1: '#8db7d0',
  2: '#5ca887',
  3: '#d18134',
  4: '#81b34d',
  5: '#9f64e5',
  6: '#d38669',
  7: '#c35f61',
  8: '#5178ba',
  9: '#e432b5',
  10: '#e43235'
}
function formatNumber(num) {
  const str = String(num)

  if (str.length > 5) {
    return str.slice(0, 5) + '..'
  }

  return str
}

const Layout = styled.div`
  width: 100%;
  height: auto;
  margin-top: 10px;
  border-radius: 8px;
`

const Input = styled.input`
  width: 100%;
  border-radius: 8px;
  font-size: 12px;
  color: ${p => p.theme.colors.active};
  box-sizing: border-box;
  text-align: center;
  border: 1px solid #e7ebf9;
  height: 34px;
  background-color: #f6f9fe;
  ::placeholder {
    color: #aab7cf;
    font-size: 11px;
  }
`

const TabItem = ({ tab, index, active, chipRef }) => {
  const [pressed, setPressed] = useState(false)

  return (
    <CenterFlex
      width="50px"
      height="50px"
      margin="0 5px"
      ref={chipRef}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        position: 'relative',
        background: `url(${IMAGES[`q${index + 1}`]}) no-repeat center`,
        backgroundSize: '100%',
        opacity: active ? 1 : 0.5,
        zIndex: active ? 2 : 1,

        transform: active
          ? 'scale(1.15)'
          : pressed
          ? 'scale(0.88)'
          : 'scale(1)',

        boxShadow: active
          ? `0 0 8px ${colorMap[index + 1]},
             0 0 16px ${colorMap[index + 1]}`
          : 'none',

        filter: active ? 'brightness(1.15) saturate(1.2)' : 'grayscale(0.2)',

        borderRadius: '50%',
        transition:
          'transform 120ms ease, filter 120ms ease, box-shadow 120ms ease'
      }}
    >
      {/* 选中态高亮环 */}
      {active && (
        <div
          style={{
            position: 'absolute',
            inset: '-3px',
            borderRadius: '50%',
            border: `2px solid ${colorMap[index + 1]}`,
            pointerEvents: 'none'
          }}
        />
      )}

      <Text
        color={colorMap[index + 1]}
        fontSize="12px"
        fontWeight="700"
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)',

          width: '25px', // 控制换行宽度
          textAlign: 'center',
          lineHeight: '1.1',

          whiteSpace: 'normal',
          wordBreak: 'break-all',

          textShadow: active ? `0 0 4px ${colorMap[index + 1]}` : 'none',
          pointerEvents: 'none'
        }}
      >
        {formatNumber(tab?.title)}
      </Text>
    </CenterFlex>
  )
}

const BetQuickSelect = ({
  manualBetState,
  pageState,
  selectedChildTypes,
  setChipAnimation,
  amountList: propAmountList,
  addUserBet,
  fusionGameData
}) => {
  const { currency } = useSelector(state => state.wallet)
  const { f_game } = useSelector(state => state.user)
  const { game_id, fixed_amount } = pageState
  const limit = pageState[`limit${CURRENCY_All_UNIT[currency]}`]
  const {
    handleQuickSelectWithAnimation,
    handleAllin,
    isAllIn
  } = fusionGameData

  // 获取快捷金额列表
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

  const tabsData = useMemo(() => amountList.map(s => ({ key: s, title: s })), [
    amountList
  ])
  const [gameSetModalvisible, setGameSetModalvisible] = useState(false)

  // 筹码 ref，用于获取起始位置
  const chipRefs = React.useRef({})

  return (
    <>
      <BetSettingsModal
        visible={gameSetModalvisible}
        onClose={() => {
          setGameSetModalvisible(false)
        }}
        extra={{
          game_id,
          limitTRX: limit,
          limitUSDT: limit,
          limitCNY: limit,
          fixed_amount: amountList,
          maxLength: 10
        }}
        manualBetState={manualBetState}
        pageState={pageState}
        selectedChildTypes={selectedChildTypes}
        platform="desktop"
        fusionGameData={fusionGameData}
      />
      <BetweenFlex
        height="auto"
        padding="10px"
        style={{
          gap: '8px',
          overflow: 'visible'
        }}
      >
        <CenterFlex
          width="34px"
          height="34px"
          borderRadius="6px"
          bg="#e7eaf9"
          onClick={() => {
            setGameSetModalvisible(v => !v)
          }}
          style={{ cursor: 'pointer' }}
        >
          <IconFont
            className="icon-bianji-copy"
            color={'#a1a1a1'}
            style={{ fontSize: '16px' }}
          />
        </CenterFlex>
        <StartFlex
          width="calc(100% - 90px)"
          height="42px"
          style={{ overflow: 'visible' }}
        >
          <Tabs
            tabs={tabsData}
            activeKey={fusionGameData.lastSelectedChip || amountList[0]}
            onChange={(r, _, index) => {
              const amount = Number(r)
              handleQuickSelectWithAnimation({
                amount,
                chipRef: chipRefs.current[index],
                onError: err => {
                  Toast.fail(err)
                }
              })
            }}
            renderTab={p => (
              <TabItem
                {...p}
                chipRef={el => (chipRefs.current[p.index] = el)}
              />
            )}
          />
        </StartFlex>
        <Button
          width="40px"
          height="34px"
          borderRadius="6px"
          fontSize="12px"
          bg={isAllIn ? 'active' : '#d18134'}
          color="#fff"
          onClick={handleAllin}
          disabled={isAllIn}
        >
          梭哈
        </Button>
      </BetweenFlex>
    </>
  )
}

const BetPanel = ({
  manualBetState,
  pageState,
  selectedChildTypes,
  setChipAnimation,
  amountList,
  address,
  leave,
  updateCount,
  addUserBet,
  fusionGameData = {},
  betButtonRef: propBetButtonRef
}) => {
  const { t } = useTranslation()
  const {
    reset,
    inputValue,
    handleInputChange: defaultHandleInputChange,
    isDisable,
    handleSubmit,
    loading,
    params = {}
  } = manualBetState

  const { bets = [] } = params
  const {
    resetUserBetData,
    bet_all,
    setStackedChips,
    handleSubmitWithAnimation,
    handleInputChange: fusionHandleInputChange
  } = fusionGameData

  // 优先使用 fusionGame 的 handleInputChange（支持多下注区域）
  const handleInputChange = fusionHandleInputChange || defaultHandleInputChange
  const betTotal = bets.length || 0

  // 使用传入的 betButtonRef 或创建本地的
  const localBetButtonRef = React.useRef(null)
  const betButtonRef = propBetButtonRef || localBetButtonRef

  // 包装 handleSubmit 以在下注成功后清除筹码
  const handleBetSubmit = () => {
    if (!isDisable) {
      message.error('请选择投注号码和金额')
      return
    }

    // 使用 handleSubmitWithAnimation from fusionGameData

    if (handleSubmitWithAnimation && betButtonRef) {
      handleSubmitWithAnimation({
        betButtonRef,
        onSuccess: handleSubmit
      })
    } else {
      handleSubmit()
    }
  }

  return (
    <Layout>
      <BetQuickSelect
        manualBetState={manualBetState}
        pageState={pageState}
        selectedChildTypes={selectedChildTypes}
        setChipAnimation={setChipAnimation}
        amountList={amountList}
        addUserBet={addUserBet}
        fusionGameData={fusionGameData}
      />
      <BetweenFlex height="auto" padding="0 10px 10px">
        <StartFlex
          style={{
            gap: '10px'
          }}
        >
          {/* 输入框在左侧 */}
          <BetweenFlex
            width="auto"
            style={{
              minWidth: '160px'
            }}
          >
            <Input
              value={inputValue}
              type={'number'}
              placeholder="金额"
              onKeyDown={event => {
                const invalidChars = ['-', '+', 'e', 'E']
                if (
                  invalidChars.includes(event.key) ||
                  (inputValue === '' && event.key === '.')
                ) {
                  event.preventDefault()
                }
              }}
              onChange={handleInputChange}
              onBlur={e => {
                if (inputValue === '' || inputValue === '0') {
                  // 不做任何操作，保持空值
                }
              }}
            />
          </BetweenFlex>
          {/* 共/已选统计 */}
          <CenterFlex
            alignItems="flex-start"
            width="auto"
            minWidth="60px"
            style={{ gap: '2px' }}
          >
            <StartFlex width="auto" height="14px" style={{ gap: '2px' }}>
              <Text lineHeight="14px" color="#575E71" fontSize="12px">
                {t('共')}
              </Text>
              <Text lineHeight="14px" color="active" fontSize="12px">
                {bet_all}
              </Text>
            </StartFlex>
            <StartFlex
              width="auto"
              height="14px"
              style={{ gap: '2px', minWidth: '70px' }}
            >
              <Text color="#575E71" fontSize="12px" lineHeight="14px">
                {t('已选')}
              </Text>
              <Text color="active" fontSize="12px" lineHeight="14px">
                {betTotal}
              </Text>
              <Text color="#575E71" fontSize="12px" lineHeight="14px">
                {t('注')}
              </Text>
            </StartFlex>
          </CenterFlex>
        </StartFlex>
        <CenterFlex
          style={{
            gap: '10px'
          }}
        >
          {/* 重置按钮 */}
          <CenterFlex
            flexDirection="column"
            width="60px"
            height="34px"
            borderRadius="8px"
            bg={'#e7ebf9'}
            onClick={() => {
              reset()
              resetUserBetData()
              setStackedChips({})
            }}
            style={{ cursor: 'pointer' }}
          >
            <Text color="#a2a6b1" fontSize="12px">
              重置
            </Text>
          </CenterFlex>
          {/* 立即投注按钮 */}
          <CenterFlex
            width="100px"
            height="34px"
            borderRadius="8px"
            color="#fff"
            fontSize="12px"
            bg={isDisable && !loading ? 'active' : '#c5cee0'}
            onClick={handleBetSubmit}
            ref={betButtonRef}
            style={{ cursor: 'pointer' }}
          >
            {loading ? (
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
        </CenterFlex>
      </BetweenFlex>
    </Layout>
  )
}

export default BetPanel

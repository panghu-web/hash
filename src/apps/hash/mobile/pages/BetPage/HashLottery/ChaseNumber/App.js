import React, { useCallback } from 'react'
import styled from 'styled-components'
import {
  BetweenFlex,
  CenterFlex,
  StartFlex,
  Text,
  Flex,
  ColumnFlex
} from 'components/El'
import { GameBlockLayout } from '../components/GameLayoutCom'
import IconFont from 'components/IconFont'
import CurrencyIcon from 'components/CurrencyIcon'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal, setVisible } from 'slices/ui'
import useChaseNumber from 'hooks/useChaseNumber'
import { CURRENCY_UNIT } from 'enum'
import { ListLoading } from 'components/Loading'
import { Toast } from 'antd-mobile'
import { FadingCircle } from 'styled-spinkit'
import NoData from 'components/NoData'

const BetAreaLayout = styled.div`
  width: 100%;
  max-width: 500px;
  height: auto;
  position: fixed;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
  box-shadow: 0 -10px 20px #cfdff0;
`
const Input = styled.input`
  flex: 1;
  font-size: 14px;
  color: #575e71;
  box-sizing: border-box;
  text-align: center;
  background-color: transparent;
  min-height: 30px;
  :focus {
  }
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`
const Tab = ({ chaseNumberState }) => {
  const { tabData, tab, setTab } = chaseNumberState
  return (
    <BetweenFlex padding="10px" height="auto" bg="#fff">
      <BetweenFlex height="26px" borderRadius="6px" bg="#edf3fb">
        {tabData.map((s, i) => {
          const active = tab.value === s.value
          return (
            <CenterFlex
              key={i}
              width="33%"
              fontSize="12px"
              borderRadius="6px"
              bg={active ? 'active' : 'transparent'}
              color={active ? '#fff' : '#575E71'}
              onClick={() => {
                setTab(s)
              }}
            >
              {s.label}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
    </BetweenFlex>
  )
}
export default ({ publicState, shopCartState }) => {
  const { deleteItem, clear, ChaseNumberCodeIndex } = shopCartState
  const chaseNumberState = useChaseNumber({ publicState })
  const {
    startPeriodOptions,
    tab,
    quick_periods,
    periodsCount,
    setPeriodsCount,
    startMultiple,
    setStartMultiple,
    space,
    setSpace,
    spaceMultiple,
    setSpaceMultiple,
    rate,
    setRate,
    startPeriod,
    setStartPeriod,
    generateOrder,
    orderList,
    amountTotal,
    activeTotal,
    filters,
    toggleOrderActive,
    checkAutoStop,
    checkCancelExpiredBets,
    fetchChaseLott,
    loading
  } = chaseNumberState
  const { currency } = useSelector(state => state.wallet)
  const dispatch = useDispatch()
  const handleCloseModal = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])

  const handleOpenChangeCode = useCallback(() => {
    dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          title: `开始期号`,
          modalLocation: 'bottom',
          Custom: startPeriodOptions?.length ? (
            <ColumnFlex
              style={{
                overflowY: 'auto',
                maxHeight: '120px',
                height: 'auto',
                width: '100%'
              }}
            >
              {startPeriodOptions?.map((s, i) => {
                const active = startPeriod === s.period
                return (
                  <CenterFlex
                    key={i}
                    height="30px"
                    color={active ? 'active' : '#000'}
                    fontSize="14px"
                    onClick={() => {
                      setStartPeriod(s.period)
                      handleCloseModal()
                    }}
                  >
                    {s.period?.slice?.(-10)}
                  </CenterFlex>
                )
              })}
            </ColumnFlex>
          ) : (
            <NoData height="120px" />
          )
        }
      })
    )
  }, [
    dispatch,
    handleCloseModal,
    setStartPeriod,
    startPeriod,
    startPeriodOptions
  ])
  return (
    <>
      {loading && <ListLoading />}
      <Tab chaseNumberState={chaseNumberState} />
      <Flex padding="0 10px" flexDirection="column" height="auto" mt="10px">
        <GameBlockLayout style={{ padding: '10px' }}>
          <StartFlex color="#575E71" fontSize="12px" height="20px">
            开始期号
          </StartFlex>
          <BetweenFlex
            height="30px"
            padding="0 10px"
            borderRadius="6px"
            border="1px solid #6476A0"
            mt="5px"
            onClick={handleOpenChangeCode}
          >
            <Text color="active" fontWeight="bold" fontSize="12px">
              {startPeriod?.slice?.(-10)}
            </Text>
            <IconFont
              className="icon-xl"
              style={{ fontSize: '7px' }}
              color={'#6476A0'}
            />
          </BetweenFlex>
          <StartFlex color="#575E71" fontSize="12px" height="30px">
            追号期号
          </StartFlex>
          <BetweenFlex
            height="30px"
            borderRadius="6px"
            border="1px solid #6476A0"
          >
            {quick_periods.map((s, i) => {
              const active = s === periodsCount
              return (
                <CenterFlex
                  key={i}
                  bg={active ? '#6476A0' : 'transparent'}
                  fontSize="12px"
                  color={active ? '#fff' : '#6476A0'}
                  borderRight={`1px solid ${
                    i >= quick_periods?.length - 1 ? 'transparent' : '#6476A0'
                  }`}
                  onClick={() => {
                    setPeriodsCount(s)
                  }}
                >
                  {s}
                </CenterFlex>
              )
            })}
          </BetweenFlex>
          <CenterFlex
            height="30px"
            padding="0 10px"
            borderRadius="6px"
            border="1px solid #6476A0"
            mt="5px"
          >
            <Input
              value={periodsCount}
              type={'number'}
              placeholder="自定义期数"
              max={50}
              onKeyDown={event => {
                const invalidChars = ['-', '+', 'e', 'E', '.']
                if (
                  invalidChars.includes(event.key) ||
                  (periodsCount === '' && event.key === '0')
                ) {
                  event.preventDefault()
                }
              }}
              onChange={event => {
                const inputValue = event.target.value
                setPeriodsCount(inputValue > 50 ? 50 : inputValue)
              }}
              onBlur={e => {
                if (!periodsCount) setPeriodsCount(1)
              }}
            />
          </CenterFlex>
          <StartFlex color="#575E71" fontSize="12px" height="30px">
            起步倍数
          </StartFlex>
          <BetweenFlex
            height="30px"
            borderRadius="6px"
            border="1px solid #6476A0"
          >
            <CenterFlex
              width="30px"
              fontSize="22px"
              color="#575E71"
              fontWeight="bold"
              onClick={() => {
                setStartMultiple(v => (Number(v) === 1 ? 1 : v - 1))
              }}
            >
              -
            </CenterFlex>
            <Input
              value={startMultiple}
              type={'number'}
              placeholder="自定义起步倍数"
              onKeyDown={event => {
                const invalidChars = ['-', '+', 'e', 'E', '.']
                if (
                  invalidChars.includes(event.key) ||
                  (startMultiple === '' && event.key === '0')
                ) {
                  event.preventDefault()
                }
              }}
              onChange={event => {
                const inputValue = event.target.value
                setStartMultiple(inputValue)
              }}
              onBlur={e => {
                if (!startMultiple) setStartMultiple(1)
              }}
            />
            <CenterFlex
              width="30px"
              fontSize="22px"
              color="#575E71"
              fontWeight="bold"
              onClick={() => {
                setStartMultiple(v => Number(v) + 1)
              }}
            >
              +
            </CenterFlex>
          </BetweenFlex>
          {tab.value === 'double' && (
            <BetweenFlex height="30px" mt="5px">
              <Text color="#575E71" fontSize="12px">
                每隔
              </Text>
              <CenterFlex
                width="30%"
                borderRadius="6px"
                border="1px solid #6476A0"
              >
                <Input
                  value={space}
                  type={'number'}
                  placeholder="自定义间隔期数"
                  onKeyDown={event => {
                    const invalidChars = ['-', '+', 'e', 'E', '.']
                    if (
                      invalidChars.includes(event.key) ||
                      (space === '' && event.key === '0')
                    ) {
                      event.preventDefault()
                    }
                  }}
                  onChange={event => {
                    const inputValue = event.target.value

                    setSpace(inputValue)
                  }}
                  onBlur={e => {
                    if (!space) setSpace(1)
                  }}
                />
              </CenterFlex>
              <Text color="#575E71" fontSize="12px">
                期
              </Text>
              <Text color="#575E71" fontSize="12px" ml="10px">
                倍数X
              </Text>
              <CenterFlex
                width="30%"
                borderRadius="6px"
                border="1px solid #6476A0"
              >
                <Input
                  value={spaceMultiple}
                  type={'number'}
                  placeholder="自定义间隔倍数"
                  onKeyDown={event => {
                    const invalidChars = ['-', '+', 'e', 'E', '.']
                    if (
                      invalidChars.includes(event.key) ||
                      (spaceMultiple === '' && event.key === '0')
                    ) {
                      event.preventDefault()
                    }
                  }}
                  onChange={event => {
                    const inputValue = event.target.value

                    setSpaceMultiple(inputValue)
                  }}
                  onBlur={e => {
                    if (!spaceMultiple) setSpaceMultiple(1)
                  }}
                />
              </CenterFlex>
            </BetweenFlex>
          )}
          {tab.value === 'profit_margin' && (
            <BetweenFlex height="30px" mt="5px">
              <Text color="#575E71" fontSize="12px">
                最低利润率
              </Text>
              <CenterFlex
                flex="1"
                margin="0 10px"
                borderRadius="6px"
                border="1px solid #6476A0"
              >
                <Input
                  value={rate}
                  type={'number'}
                  placeholder="自定义最低利润率"
                  onKeyDown={event => {
                    const invalidChars = ['-', '+', 'e', 'E', '.']
                    if (
                      invalidChars.includes(event.key) ||
                      (rate === '' && event.key === '0')
                    ) {
                      event.preventDefault()
                    }
                  }}
                  onChange={event => {
                    const inputValue = event.target.value

                    setRate(inputValue)
                  }}
                  onBlur={e => {
                    if (!rate) setRate(1)
                  }}
                />
              </CenterFlex>
              <Text color="#575E71" fontSize="12px">
                %
              </Text>
            </BetweenFlex>
          )}
          <BetweenFlex height="34px" mt="15px">
            <StartFlex height="1px" width="30%" bg="#E7EBF9" />
            <CenterFlex
              width="120px"
              border="1px solid #6476A0"
              color="#6476A0"
              fontSize="14px"
              borderRadius="2px"
              onClick={generateOrder}
            >
              生成追单号
            </CenterFlex>
            <StartFlex height="1px" width="30%" bg="#E7EBF9" />
          </BetweenFlex>
        </GameBlockLayout>
        {Boolean(orderList.length) && (
          <GameBlockLayout style={{ padding: '10px 10px 100px' }}>
            {orderList.map((s, i) => {
              return (
                <BetweenFlex
                  height="auto"
                  alignItems="flex-start"
                  key={i}
                  mb="10px"
                >
                  <StartFlex width="50%" alignItems="flex-start">
                    <StartFlex
                      flexDirection="column"
                      height="auto"
                      width="55px"
                      bg="#E1F1FF"
                      borderRadius="4px"
                    >
                      <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                        选取
                      </Text>
                      <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                        期号
                      </Text>
                      <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                        下注时间
                      </Text>
                    </StartFlex>
                    <Flex
                      flexDirection="column"
                      height="auto"
                      width="auto"
                      borderRadius="6px"
                      ml="6px"
                    >
                      <CenterFlex
                        width="auto"
                        height="20px"
                        onClick={() => {
                          toggleOrderActive(s.periods, !s.active)
                        }}
                      >
                        <IconFont
                          className={`icon-${s.active ? 'xz1' : 'wxz'}`}
                          style={{ fontSize: '14px' }}
                          color={s.active ? 'active' : '#575E71'}
                        />
                      </CenterFlex>
                      <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                        {s.periods?.slice?.(-10)}
                      </Text>
                      <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                        {s.bet_time}
                      </Text>
                    </Flex>
                  </StartFlex>
                  <StartFlex width="50%" alignItems="flex-start">
                    <StartFlex
                      flexDirection="column"
                      height="auto"
                      width="55px"
                      bg="#E1F1FF"
                      borderRadius="4px"
                    >
                      <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                        金额
                      </Text>
                      <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                        倍数
                      </Text>
                    </StartFlex>
                    <Flex
                      flexDirection="column"
                      height="auto"
                      flex="1"
                      borderRadius="6px"
                      ml="6px"
                    >
                      <StartFlex height="20px">
                        <Text lineHeight="20px" color="#6476A0" fontSize="11px">
                          {s.bet_amount} {CURRENCY_UNIT[currency]}
                        </Text>
                        <CurrencyIcon height="12px" width="auto" ml="3px" />
                      </StartFlex>
                      <Text
                        lineHeight="20px"
                        color="#6476A0"
                        fontSize="11px"
                        style={{
                          wordBreak: 'break-all',
                          overflowX: 'hidden',
                          overflowY: 'auto'
                        }}
                      >
                        {s.multiple}
                      </Text>
                    </Flex>
                  </StartFlex>
                </BetweenFlex>
              )
            })}
          </GameBlockLayout>
        )}

        <BetAreaLayout>
          <StartFlex flexDirection="column" height="auto">
            <StartFlex
              height="32px"
              bg="#F6F9FE"
              color="#575E71"
              fontSize="14px"
              padding="0 10px"
            >
              总期数：{activeTotal}期 追号总金额：{amountTotal}元
            </StartFlex>
            <BetweenFlex height="66px" borderTop="1px solid #e7ebf9" bg="#fff">
              <CenterFlex
                flexDirection="column"
                width="auto"
                alignItems="flex-start"
                pl="10px"
              >
                <StartFlex width="auto" height="24px" onClick={checkAutoStop}>
                  <CenterFlex width="20px">
                    <IconFont
                      className={`icon-${
                        filters.win_auto_stop ? 'xz1' : 'wxz'
                      }`}
                      style={{ fontSize: '14px' }}
                      color={filters.win_auto_stop ? 'active' : '#575E71'}
                    />
                  </CenterFlex>

                  <Text
                    color={filters.win_auto_stop ? 'active' : '#575E71'}
                    fontSize="14px"
                    lineHeight="24px"
                  >
                    中奖后停止追号
                  </Text>
                </StartFlex>
                <StartFlex
                  width="auto"
                  height="24px"
                  onClick={checkCancelExpiredBets}
                >
                  <CenterFlex width="20px">
                    <IconFont
                      className={`icon-${
                        filters.cancel_expired_bets ? 'xz1' : 'wxz'
                      }`}
                      style={{ fontSize: '14px' }}
                      color={filters.cancel_expired_bets ? 'active' : '#575E71'}
                    />
                  </CenterFlex>

                  <Text
                    color={filters.cancel_expired_bets ? 'active' : '#575E71'}
                    fontSize="14px"
                    lineHeight="24px"
                  >
                    自动取消过期注单
                  </Text>
                </StartFlex>
              </CenterFlex>
              <CenterFlex
                width="120px"
                color="#fff"
                fontSize="16px"
                bg={!loading && activeTotal > 0 ? 'active' : '#c5cee0'}
                onClick={() => {
                  if (loading) return
                  if (!activeTotal) {
                    Toast.fail('请先生成追单号', 1.5)
                    return
                  }
                  fetchChaseLott(() => {
                    if (-1 === ChaseNumberCodeIndex) {
                      clear && clear()
                    } else {
                      deleteItem(ChaseNumberCodeIndex)
                    }
                  })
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
                    立即追号
                  </Text>
                )}
              </CenterFlex>
            </BetweenFlex>
          </StartFlex>
        </BetAreaLayout>
      </Flex>
    </>
  )
}

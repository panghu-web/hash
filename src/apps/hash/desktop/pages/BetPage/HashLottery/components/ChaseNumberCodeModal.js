import React, { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { BetweenFlex, StartFlex, Text, CenterFlex } from 'components/El'
import { Select, Radio } from 'antd'
import useChaseNumber from 'hooks/useChaseNumber'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import { CURRENCY_UNIT } from 'enum'
import { CurrentWallet } from 'components/Custom'
import { FadingCircle } from 'styled-spinkit'

const { Option } = Select

const Input = styled.input`
  flex: 1;
  font-size: 14px;
  color: #575e71;
  box-sizing: border-box;
  text-align: center;
  background-color: transparent;
  width: 100%;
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
    <CenterFlex
      padding="10px"
      height="auto"
      bg="#fff"
      style={{ position: 'relative' }}
    >
      <CenterFlex height="28px" width="420px" borderRadius="6px" bg="#edf3fb">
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
      </CenterFlex>
      <CenterFlex
        style={{
          position: 'absolute',
          right: '10px',
          top: '10px',
          height: 'auto',
          width: 'auto'
        }}
      >
        <CurrentWallet style={{ height: '28px' }} size="12px" />
      </CenterFlex>
    </CenterFlex>
  )
}

const Contents = ({ publicState, hideClick, shopCartState }) => {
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
    loading,
    resetOrder
  } = chaseNumberState
  const { currency } = useSelector(state => state.wallet)
  return (
    <>
      {loading && <ListLoading />}
      <Tab chaseNumberState={chaseNumberState} />
      <BetweenFlex height="30px" padding="0 10px">
        <StartFlex color="#575E71" fontSize="12px" width="auto" mr="5px">
          开始期号
        </StartFlex>
        <Select
          value={startPeriod}
          style={{ width: 180 }}
          onChange={v => {
            setStartPeriod(v)
          }}
        >
          {startPeriodOptions.map((s, i) => {
            return (
              <Option value={s.period} key={i}>
                {s.period?.slice?.(-10)}
              </Option>
            )
          })}
        </Select>
        <StartFlex
          color="#575E71"
          fontSize="12px"
          width="auto"
          ml="10px"
          mr="5px"
        >
          追号期号
        </StartFlex>
        <BetweenFlex
          height="30px"
          borderRadius="6px"
          width="200px"
          border="1px solid #d9d9d9"
          style={{
            cursor: 'pointer'
          }}
        >
          {quick_periods.map((s, i) => {
            const active = s === Number(periodsCount)
            return (
              <CenterFlex
                key={i}
                bg={active ? '#6476A0' : 'transparent'}
                fontSize="12px"
                color={active ? '#fff' : '#6476A0'}
                borderRight={`1px solid ${
                  i >= quick_periods?.length - 1 ? 'transparent' : '#d9d9d9'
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
          width="100px"
          ml="10px"
          border="1px solid #d9d9d9"
        >
          <Input
            value={periodsCount}
            type={'number'}
            placeholder="自定义期数"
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
        <StartFlex color="#575E71" fontSize="12px" width="auto" ml="5px">
          期
        </StartFlex>
      </BetweenFlex>
      <StartFlex height="30px" padding="0 10px" mt="10px">
        <StartFlex color="#575E71" fontSize="12px" width="auto">
          起步倍数
        </StartFlex>
        <BetweenFlex
          height="30px"
          borderRadius="6px"
          width="120px"
          border="1px solid #d9d9d9"
          ml="5px"
        >
          <CenterFlex
            width="30px"
            fontSize="22px"
            color="#575E71"
            fontWeight="bold"
            style={{ cursor: 'pointer' }}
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
            style={{ cursor: 'pointer' }}
            onClick={() => {
              setStartMultiple(v => Number(v) + 1)
            }}
          >
            +
          </CenterFlex>
        </BetweenFlex>
        {tab.value === 'double' && (
          <StartFlex height="30px" ml="10px" width="auto">
            <Text color="#575E71" fontSize="12px" ml="10px">
              每隔
            </Text>
            <CenterFlex
              width="30%"
              borderRadius="6px"
              border="1px solid #d9d9d9"
              ml="10px"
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
            <Text color="#575E71" fontSize="12px" ml="10px">
              期
            </Text>
            <Text color="#575E71" fontSize="12px" ml="10px">
              倍数X
            </Text>
            <CenterFlex
              width="30%"
              borderRadius="6px"
              border="1px solid #d9d9d9"
              ml="10px"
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
          </StartFlex>
        )}
        {tab.value === 'profit_margin' && (
          <StartFlex height="30px" ml="10px" width="auto">
            <Text color="#575E71" fontSize="12px">
              最低利润率
            </Text>
            <CenterFlex
              margin="0 10px"
              borderRadius="6px"
              border="1px solid #d9d9d9"
              width="auto"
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
          </StartFlex>
        )}
      </StartFlex>
      <BetweenFlex height="34px" mt="5px" padding="0 20px">
        <StartFlex height="1px" width="35%" bg="#E7EBF9" />
        <CenterFlex
          width="120px"
          border="1px solid #d9d9d9"
          color="#6476A0"
          fontSize="14px"
          borderRadius="2px"
          onClick={generateOrder}
          style={{ cursor: 'pointer' }}
        >
          生成追单号
        </CenterFlex>
        <StartFlex height="1px" width="35%" bg="#E7EBF9" />
      </BetweenFlex>
      <BetweenFlex
        padding="10px 20px"
        mt="10px"
        style={{ paddingRight: '32px' }}
      >
        <Radio checked={true}></Radio>
        <CenterFlex width="120px" color="#575E71" fontSize="14px">
          期号
        </CenterFlex>
        <CenterFlex width="100px" color="#575E71" fontSize="14px">
          倍数
        </CenterFlex>
        <CenterFlex width="100px" color="#575E71" fontSize="14px">
          金额
        </CenterFlex>
        <CenterFlex width="200px" color="#575E71" fontSize="14px">
          投注时间
        </CenterFlex>
      </BetweenFlex>
      <div
        style={{
          overflowY: 'auto',
          height: '300px',
          width: '100%',
          padding: '0 20px',
          borderTop: '1px solid #E7EBF9',
          borderBottom: '1px solid #E7EBF9',
          boxSizing: 'border-box'
        }}
      >
        {orderList.map((s, i) => {
          return (
            <BetweenFlex height="30px" key={i}>
              <Radio
                checked={s.active}
                onClick={() => {
                  toggleOrderActive(s.periods, !s.active)
                }}
              ></Radio>
              <CenterFlex width="120px" color="#575E71" fontSize="14px">
                {s.periods?.slice?.(-10)}
              </CenterFlex>
              <CenterFlex width="100px" color="#575E71" fontSize="14px">
                {s.multiple}
              </CenterFlex>
              <CenterFlex width="100px" color="#575E71" fontSize="14px">
                {s.bet_amount}
              </CenterFlex>
              <CenterFlex width="200px" color="#575E71" fontSize="14px">
                {s.bet_time}
              </CenterFlex>
            </BetweenFlex>
          )
        })}
      </div>
      <BetweenFlex padding="0 50px" height="40px">
        <StartFlex width="auto" fontSize="14px">
          总期数：{activeTotal}期 追号总金额：{amountTotal}{' '}
          {CURRENCY_UNIT[currency]}
        </StartFlex>

        <Radio checked={filters.win_auto_stop} onClick={checkAutoStop}>
          <Text
            color={filters.win_auto_stop ? 'active' : '#575E71'}
            fontSize="14px"
            lineHeight="24px"
          >
            中奖后停止追号
          </Text>
        </Radio>
        <Radio
          checked={filters.cancel_expired_bets}
          onClick={checkCancelExpiredBets}
        >
          <Text
            color={filters.cancel_expired_bets ? 'active' : '#575E71'}
            fontSize="14px"
            lineHeight="24px"
          >
            自动取消过期注单
          </Text>
        </Radio>
      </BetweenFlex>
      <CenterFlex height="auto" mt="10px" mb="20px">
        <CenterFlex
          width="120px"
          height="32px"
          color="active"
          bg={'#E1F1FF'}
          fontSize="14px"
          lineHeight="32px"
          borderRadius="8px"
          onClick={resetOrder}
        >
          清除追号
        </CenterFlex>
        <CenterFlex
          width="120px"
          height="32px"
          color="#fff"
          bg={!loading && activeTotal > 0 ? 'active' : '#c5cee0'}
          fontSize="14px"
          lineHeight="32px"
          borderRadius="8px"
          style={{
            cursor: 'pointer'
          }}
          ml="20px"
          onClick={() => {
            if (loading) return
            if (!activeTotal) {
              Toast.fail('请先生成追单号', 1.5)
              return
            }
            fetchChaseLott(() => {
              hideClick()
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
      </CenterFlex>
    </>
  )
}

export default ({ publicState, shopCartState }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { title, maxWidth = '500px' } = extra
  const show = visible && type === 'ChaseNumberCodeModal'
  useEffect(() => {
    if (show) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
  }, [show])
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(title)}
      buttonShow={false}
      Contents={Contents}
      publicState={publicState}
      shopCartState={shopCartState}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        maxWidth,
        background: '#fff'
      }}
    />
  ) : null
}

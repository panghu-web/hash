import React from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import {
  CenterFlex,
  BetweenFlex,
  Img,
  Text,
  StartFlex,
  Flex,
  ColumnFlex
} from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { CURRENCY_All_UNIT, CURRENCY_SOLO_AMOUNT_MAX } from 'enum'
import useSoundEffects from 'hooks/useSoundEffects'
import { setShowModal } from 'slices/ui'
import { FadingCircle } from 'styled-spinkit'
import BetDetailsList from 'components/HashLottery/BetDetailsList'
import { QuickAmount } from './QuickAmount'

const Layout = styled.div`
  position: relative;
  width: 100%;
  height: auto;
  box-sizing: border-box;
`

const GameMultipleInput = styled.input`
  width: 100px;
  border-radius: 8px;
  font-size: 12px;
  color: ${p => p.theme.colors.active};
  box-sizing: border-box;
  text-align: center;
  border: 1px solid transparent;
  height: 22px;
  background-color: #f6f9fe;
  :focus {
    border: 1px solid ${p => p.theme.colors.active};
  }
`
const GameAmountUnitInput = styled.input`
  width: 100px;
  border-radius: 10px;
  font-size: 12px;
  color: ${p => p.theme.colors.active};
  box-sizing: border-box;
  text-align: center;
  border: 1px solid #6476a0;
  height: 22px;
  background-color: #f6f9fe;
  :focus {
    border: 1px solid ${p => p.theme.colors.active};
  }
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`

export default props => {
  const { t } = useTranslation()
  const { privateState, publicState, shopCartState, formatBlockData } = props
  const {
    paramBet,
    completeAddOrder,
    multiple,
    setMultiple,
    amountUnit,
    setAmountUnit,
    isSolo,
    betAmountTotal,
    betTotal,
    singleBetBonus,
    handleSubmit,
    loading,
    amountUnitList,
    multipleList,
    quickAmountList,
    handleQuickAmount,
    handleInitState,
    betDetailsList
  } = privateState
  const { game, data, formatShowOdds } = publicState
  const { currency } = useSelector(state => state.wallet)
  const { playSound } = useSoundEffects()
  const dispatch = useDispatch()
  const solo_amount = game[CURRENCY_SOLO_AMOUNT_MAX[currency]] || 0
  const { addItem } = shopCartState

  const _handleSubmit = () => {
    if (['六合彩'].includes(data.group_rule)) {
      dispatch(
        setShowModal({
          type: 'Message',
          extra: {
            maxWidth: '450px',
            showTitle: false,
            showCloseIcon: false,
            contentStyle: { padding: 0 },
            modalName: 'MarkSixLotteryBetList',
            Custom: (
              <BetDetailsList
                period={formatBlockData.nextPeriods}
                paramBet={paramBet}
                currency={currency}
                data={data}
                game={game}
                formatShowOdds={formatShowOdds}
                betDetailsList={betDetailsList}
              />
            ),
            onConfirm: a => {
              handleSubmit()
            },
            onCancel: a => {}
          }
        })
      )
      return
    }
    handleSubmit()
  }
  return (
    <Layout>
      <StartFlex flexDirection="column" height="auto">
        <StartFlex height="auto" padding="0 50px" flexDirection="column">
          <StartFlex height="auto" mt="5px">
            <Text color="#575e71" fontSize="12px" lineHeight="22px">
              {t('金额')}
            </Text>
            <ColumnFlex width="auto">
              <BetweenFlex
                height="22px"
                ml="10px"
                width="auto"
                borderRadius="4px"
                border={`1px solid #4080FF`}
              >
                {amountUnitList.map((s, i) => {
                  const active = s.value === amountUnit
                  return (
                    <CenterFlex
                      key={i}
                      fontSize="12px"
                      width="50px"
                      bg={active ? 'active' : 'transparent'}
                      color={active ? '#fff' : 'active'}
                      borderRight={`1px solid ${
                        i < amountUnitList.length - 1
                          ? '#4080FF'
                          : 'transparent'
                      }`}
                      style={{
                        cursor: 'pointer'
                      }}
                      onClick={() => {
                        playSound('click')
                        setAmountUnit(s.value)
                      }}
                    >
                      {s.label}
                    </CenterFlex>
                  )
                })}
              </BetweenFlex>
              <QuickAmount privateState={privateState} />
            </ColumnFlex>
            <Text
              color="#575e71"
              fontSize="12px"
              ml="40px"
              mr="10px"
              lineHeight="22px"
            >
              {t('投注金额')}
            </Text>

            <GameAmountUnitInput
              value={amountUnit}
              type={'number'}
              placeholder="输入投注金额"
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
                if (amountUnit === '0') setAmountUnit(1)
              }}
            />
          </StartFlex>

          <Flex height="auto" mt="10px">
            <Text color="#575e71" fontSize="12px" lineHeight="22px">
              {t('倍数')}
            </Text>
            <BetweenFlex
              height="22px"
              ml="10px"
              width="auto"
              borderRadius="4px"
              border={`1px solid #4080FF`}
            >
              {multipleList.map((s, i) => {
                const active = String(s) === String(multiple)
                return (
                  <CenterFlex
                    key={i}
                    fontSize="12px"
                    width="50px"
                    bg={active ? 'active' : 'transparent'}
                    color={active ? '#fff' : 'active'}
                    borderRight={`1px solid ${
                      i < multipleList.length - 1 ? '#4080FF' : 'transparent'
                    }`}
                    style={{
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      playSound('click')
                      setMultiple(s)
                    }}
                  >
                    x{s}
                  </CenterFlex>
                )
              })}
            </BetweenFlex>

            <Text
              color="#575e71"
              fontSize="12px"
              ml="40px"
              mr="10px"
              lineHeight="22px"
            >
              {t('投注倍数')}
            </Text>
            <BetweenFlex width="auto" style={{ position: 'relative' }}>
              <Img
                src={require('assets/icons/jian.svg')}
                height="20px"
                width="auto"
                style={{
                  position: 'absolute',
                  left: '1px',
                  top: '1px',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  playSound('click')
                  setMultiple(v => (Number(v) === 1 ? 1 : v - 1))
                }}
              />
              <GameMultipleInput
                value={multiple}
                type={'number'}
                onKeyDown={event => {
                  const invalidChars = ['-', '+', 'e', 'E', '.']
                  if (
                    invalidChars.includes(event.key) ||
                    (multiple === '' && event.key === '0')
                  ) {
                    event.preventDefault()
                  }
                }}
                onChange={event => {
                  if (event.target.value < 1) {
                    event.target.value = ''
                  }
                  if (event.target.value?.includes('.')) {
                    event.target.value = Math.ceil(event.target.value)
                  }
                  const inputValue = event.target.value
                  setMultiple(inputValue)
                }}
                onBlur={e => {
                  if (!multiple) setMultiple(1)
                }}
              />
              <Img
                src={require('assets/icons/jia.svg')}
                height="20px"
                width="auto"
                style={{
                  position: 'absolute',
                  right: '1px',
                  top: '1px',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  playSound('click')
                  setMultiple(v => Number(v) + 1)
                }}
              />
            </BetweenFlex>
          </Flex>
          <Flex height="auto" mt="10px">
            <Text color="#575e71" fontSize="12px" lineHeight="22px" ml="40px">
              {t('模式')}
            </Text>
            <BetweenFlex
              height="22px"
              ml="10px"
              width="auto"
              borderRadius="4px"
              border={`1px solid #4080FF`}
            >
              {quickAmountList.map((s, i) => {
                const active = false
                return (
                  <CenterFlex
                    key={i}
                    fontSize="12px"
                    width="50px"
                    bg={active ? 'active' : 'transparent'}
                    color={active ? '#fff' : 'active'}
                    borderRight={`1px solid ${
                      i < quickAmountList.length - 1 ? '#4080FF' : 'transparent'
                    }`}
                    style={{
                      cursor: 'pointer'
                    }}
                    onClick={() => {
                      handleQuickAmount && handleQuickAmount(s)
                    }}
                  >
                    {s.label}
                  </CenterFlex>
                )
              })}
            </BetweenFlex>
            <BetweenFlex ml="40px" width="auto" minWidth="315px" height="22px">
              <StartFlex width="auto">
                <Text color="#909fbb" fontSize="16px">
                  {t('已选')}
                </Text>
                <Text color="active" fontSize="16px">
                  {betTotal}
                </Text>
                <Text color="#909fbb" fontSize="16px">
                  {t('注')}
                </Text>
              </StartFlex>
              <StartFlex width="auto">
                <Text lineHeight="16px" color="#909fbb" fontSize="16px">
                  {t('共')}
                </Text>
                <Text
                  lineHeight="16px"
                  color="active"
                  fontSize="16px"
                  ml="3px"
                  mr="3px"
                >
                  {betAmountTotal}
                </Text>
                <CurrencyIcon height="14px" width="auto" />
              </StartFlex>
              <StartFlex width="auto">
                <Text lineHeight="16px" color="#909fbb" fontSize="16px">
                  {t('单注可中')}
                </Text>
                <Text
                  lineHeight="16px"
                  color="active"
                  fontSize="16px"
                  ml="3px"
                  mr="3px"
                >
                  {singleBetBonus.format}
                </Text>
                <CurrencyIcon height="14px" width="auto" />
              </StartFlex>
            </BetweenFlex>
          </Flex>
        </StartFlex>
      </StartFlex>

      <Flex
        height="auto"
        padding="15px"
        justifyContent="flex-end"
        style={{ gap: '15px' }}
      >
        <CenterFlex
          width="100px"
          height="34px"
          color="#fff"
          fontSize="14px"
          borderRadius="8px"
          bg="#e1f1ff"
          style={{ cursor: 'pointer' }}
          onClick={handleInitState}
        >
          <Img
            src={require('assets/icons/clearActive.png')}
            width="12px"
            height="auto"
          />
          <Text color="active" fontSize="14px" ml="4px">
            {t('清除')}
          </Text>
        </CenterFlex>
        <CenterFlex
          width="100px"
          height="34px"
          color="#fff"
          fontSize="14px"
          borderRadius="8px"
          bg={
            !loading && betTotal > 0 && Boolean(amountUnit)
              ? '#24b3a2'
              : '#c5cee0'
          }
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            if (betTotal === 0) {
              Toast.fail('请选择投注号码', 1)
              return
            }
            if (!amountUnit) {
              Toast.fail('请输入投注金额', 1)
              return
            }
            if (!completeAddOrder) {
              Toast.fail(
                `注单金额不能小于最低投注额 ${
                  data[`limitStart${CURRENCY_All_UNIT[currency]}`]
                }${CURRENCY_All_UNIT[currency]}`,
                2
              )
              return
            }
            const cb = () => {
              playSound('click')
              addItem(paramBet)
              Toast.success('添加号码成功', 2)
              handleInitState && handleInitState()
            }
            isSolo
              ? dispatch(
                  setShowModal({
                    type: 'Message',
                    extra: {
                      maxWidth: '500px',
                      message: `此为单挑玩法，将受到平台中奖利润限制，单挑最高中奖派彩为${solo_amount}${CURRENCY_All_UNIT[currency]}，是否确认加入采购篮`,
                      onConfirm: a => {
                        cb()
                      },
                      onCancel: a => {}
                    }
                  })
                )
              : cb()
          }}
        >
          {t('加入注单')}
        </CenterFlex>
        <CenterFlex
          width="100px"
          height="34px"
          color="#fff"
          fontSize="14px"
          borderRadius="8px"
          bg={
            !loading && betTotal > 0 && Boolean(amountUnit)
              ? 'active'
              : '#c5cee0'
          }
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            if (betTotal === 0) {
              Toast.fail('请选择投注号码', 1)
              return
            }
            if (!amountUnit) {
              Toast.fail('请输入投注金额', 1)
              return
            }
            if (isSolo) {
              dispatch(
                setShowModal({
                  type: 'Message',
                  extra: {
                    maxWidth: '500px',
                    message: `此为单挑玩法，将受到平台中奖利润限制，单挑最高中奖派彩为${solo_amount}${CURRENCY_All_UNIT[currency]}，是否确认投注`,
                    onConfirm: a => {
                      _handleSubmit()
                    },
                    onCancel: a => {}
                  }
                })
              )
              return
            }
            _handleSubmit()
          }}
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
            <Text fontSize="14px" color={'white'}>
              {t('立即投注')}
            </Text>
          )}
        </CenterFlex>
      </Flex>
    </Layout>
  )
}

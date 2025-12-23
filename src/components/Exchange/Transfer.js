import React, { Fragment, useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import {
  BetweenFlex,
  CenterFlex,
  StartFlex,
  Text,
  Img,
  ColumnFlex
} from 'components/El'
import Service from 'components/Service'
import { fetchExchange } from 'slices/hash'
import { QRCodeSVG } from 'qrcode.react'
import { toPng } from 'html-to-image'
import { copyTextToClipboard, downloadImage } from 'utils'
import { Dropdown } from './App'
import { Toast } from 'antd-mobile'
import { setShowModal } from 'slices/ui'

const Input = styled.input`
  box-sizing: border-box;
  font-size: 14px;
  border: none;
  height: auto;
  color: ${p => p.theme.colors.active};
  ::placeholder {
    color: #aab7cf;
    font-size: 14px;
  }
`
const View = styled.div`
  width: 100%;
  height: auto;
  flex-direction: column;
  padding: 0;
  background-color: #fff;
  border-radius: 8px;
  box-sizing: border-box;
  display: flex;
  padding: 15px;
  align-items: center;
  border-radius: 8px;
`

export default () => {
  const { t } = useTranslation()
  const [toType, setToType] = useState('0')
  const [fromType, setFromType] = useState('1')
  const ref = useRef()
  const [input, setInput] = useState('')
  const { exchange = {} } = useSelector(state => state.hash)
  const { address = '', trx_rate = 0, u_rate = 0 } = exchange
  const map = {
    1: {
      limitStart: 200,
      limitEnd: 99999999,
      unit: 'TRX',
      rate: u_rate,
      value: '1'
    },
    0: {
      limitStart: 20,
      limitEnd: 999999,
      unit: 'USDT',
      rate: trx_rate,
      value: '0'
    }
  }
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchExchange()).catch(console.warn)
  }, [dispatch])
  const options = Object.values(map)
  const from = map[fromType]
  const to = map[toType]
  const rateText =
    toType === '0' ? `1 TRX ≈ ${trx_rate} USDT` : `1 USDT ≈ ${u_rate} TRX`
  const get = input * to.rate
  const switchCurrency = (c, direction) => {
    if (c === undefined) {
      setToType(fromType)
      setFromType(toType)
    } else if (direction === 'from') {
      setToType(fromType)
      setFromType(c)
    } else if (direction === 'to') {
      setToType(c)
      setFromType(toType)
    }

    setInput('')
  }
  const active = input >= from.limitStart && input <= from.limitEnd
  return (
    <Fragment>
      <View ref={ref}>
        <BetweenFlex height="auto">
          <Text fontSize="14px" color="#575e71">
            {t('兑换额度')}
          </Text>

          <Text color="#333" fontSize="14px">
            {t('汇率')}：
            <Text color="active" fontSize="14px">
              {rateText}
            </Text>
          </Text>
        </BetweenFlex>
        <StartFlex bg="#e7ebf9" borderRadius="8px" mt="10px">
          <ColumnFlex>
            <StartFlex
              bg="#fff"
              padding="10px"
              alignItems="flex-start"
              border="1px solid #e7ebf9"
              borderRadius="8px 8px 0 0"
              style={{ position: 'relative', gap: '10px' }}
            >
              <Text color="#575e71" fontSize="14px">
                {t('使用')}
              </Text>
              <Input
                type="number"
                placeholder={`${t('限额')}${from.limitStart}-${from.limitEnd}`}
                value={input}
                onChange={e => {
                  let v = e.target.value.replace(/[^\d]/gi, '')
                  let value = v >= from.limitEnd ? from.limitEnd : v
                  e.target.value = value
                  setInput(value)
                }}
                autoFocus={true}
              />
              <Dropdown
                item={from}
                options={options}
                onChange={v => {
                  switchCurrency(v.value, 'from')
                }}
              />
            </StartFlex>

            <BetweenFlex
              padding="10px"
              bg="#fff"
              flexDirection="column"
              alignItems="flex-start"
              border="1px solid #e7ebf9"
              borderRadius="0 0 8px 8px"
              style={{ position: 'relative' }}
            >
              <StartFlex width="auto" height="auto" style={{ gap: '10px' }}>
                <Text color="#575e71" fontSize="14px">
                  {t('兑换')}
                </Text>
                <Text color="#575e71" fontSize="14px">
                  ≈&nbsp;
                </Text>
                <Text color="active" fontSize="14px">
                  {get?.toFixed(2)}
                </Text>
              </StartFlex>
              <Dropdown
                item={to}
                options={options}
                onChange={v => {
                  switchCurrency(v.value, 'to')
                }}
              />
            </BetweenFlex>
          </ColumnFlex>
          <Img
            margin="0 10px"
            src={require('assets/icons/exc.png')}
            width="20px"
            height="20px"
            onClick={() => {
              switchCurrency()
            }}
          />
        </StartFlex>

        <Text color="#ff3636" lineHeight="20px" fontSize="14px" mt="5px">
          {t('兑换金额最低')}
          <Text color="active" lineHeight="20px" fontSize="14px">
            {from.limitStart} {from.unit}
          </Text>
          ，{t('汇率为实时汇率')}
        </Text>
        <Text color="#575e71" lineHeight="20px" fontSize="14px">
          {t('请向以下地址转账，余额2分钟就会发放兑换货币到您的地址')}
        </Text>
        <CenterFlex height="180px" bg="white" borderRadius="8px" padding="10px">
          {address ? <QRCodeSVG value={address} size={160} /> : null}
        </CenterFlex>
        <BetweenFlex
          height="38px"
          borderRadius="8px"
          bg="#f6f9fe"
          padding="0 10px"
          mt="5px"
          onClick={() => {
            copyTextToClipboard(address)
            Toast.info(
              <CenterFlex flexDirection="column" padding="10px">
                <Text fontSize="14px" color="#fff">
                  {t('已为您复制地址')}：
                </Text>
                <Text fontSize="14px" color="#ef9d23">
                  {address}
                </Text>
              </CenterFlex>,
              2
            )
          }}
        >
          <Text fontSize="14px" color="#6476a0">
            {address}
          </Text>
          <Img
            src={require('assets/agent/copy.png')}
            width="14px"
            height="auto"
          />
        </BetweenFlex>
        <CenterFlex mt="10px">
          <Text color="#ff3636" fontSize="12px">
            {t('温馨提示')}：
            <Text color="#575e71" fontSize="12px">
              {t('转账兑换时')}
            </Text>
            <Text
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'PreBindingAddress',
                    extra: {
                      entrance: 'exchange',
                      title: '转账兑换前必读',
                      activeTab: '转账兑换前必读',
                      hideTab: true,
                      directClose: true,
                      values: {}
                    } // mine(个人中心)、register(注册)
                  })
                )
              }}
              color="#ff3636"
              fontSize="14px"
              fontWeight="bold"
            >
              {t('绝对不能使用交易所')}
            </Text>
            <Text color="#575e71" fontSize="12px">
              {t('提现')},
            </Text>
            <Text color="#575e71" fontSize="12px">
              {t('且需选用')}
            </Text>
            <CenterFlex>
              <Text color="#ff3636" fontSize="14px" fontWeight="bold">
                USDT-TRC20
              </Text>
              <Text color="#575e71" fontSize="12px">
                {t('协议')},
              </Text>
              <Text color="#575e71" fontSize="12px">
                {t('否则您将会丢失这笔资金')}
              </Text>
            </CenterFlex>
          </Text>
        </CenterFlex>
        <BetweenFlex height="auto" mt="10px">
          <CenterFlex
            height="40px"
            width="48%"
            borderRadius="8px"
            bg="#e1f1ff"
            onClick={() => {
              toPng(ref.current, { quality: 1, pixelRatio: 1 })
                .then(dataUrl => {
                  downloadImage(dataUrl, '充值地址二维码.png')
                  Toast.success('保存成功', 1.5)
                })
                .catch(console.warn)
            }}
          >
            <Text color="active" fontSize="14px" ml="4px">
              {t('保存二维码')}
            </Text>
          </CenterFlex>

          <CenterFlex
            height="40px"
            width="48%"
            borderRadius="8px"
            bg={active ? 'active' : '#c5cee0'}
            onClick={() => {
              if (!active) {
                Toast.fail(
                  <CenterFlex flexDirection="column">
                    <Text fontSize="14px" color="#fff">
                      {t('兑换限额')}
                    </Text>
                    <Text fontSize="14px" color="#fff">
                      {from.limitStart}-{from.limitEnd} {from.unit}
                    </Text>
                  </CenterFlex>,
                  2
                )
              } else {
                Toast.success(
                  <Text fontSize="14px" color="#fff">
                    {t('提交成功')}
                  </Text>,
                  2
                )
              }
            }}
          >
            <Text fontSize="14px" color={active ? 'white' : '#909fbb'}>
              {t('我已转账')}
            </Text>
          </CenterFlex>
        </BetweenFlex>
        <Text color="#ff3636" lineHeight="20px" fontSize="14px" mt="10px">
          {t('实时汇率浮动，以兑换时实时汇率为准')}
        </Text>
      </View>
      <Service />
    </Fragment>
  )
}

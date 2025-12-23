import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import QRCode from 'qrcode.react'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import { toPng } from 'html-to-image'
import { downloadImage, copyTextToClipboard } from 'utils'
import { Header } from '../components/Header'
import CenterFlex, { StartFlex, BetweenFlex } from '../components/Flex'
import { CommonSpan } from '../components/Text'
import FillImg from '../components/Img'
import { useDispatch, useSelector } from 'react-redux'
import { fetchExchange } from 'slices/hash'

const IMAGES = {
  usdt: require('../assets/img/exchange/usdt.png'),
  trx: require('../assets/img/exchange/trx.png'),
  c_trx: require('../assets/img/exchange/c_trx.png'),
  c_usdt: require('../assets/img/exchange/c_usdt.png'),
  c1: require('../assets/img/exchange/c1.png'),
  c2: require('../assets/img/exchange/c2.png')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 60px;
  overflow: hidden;
  background: rgba(240, 246, 255, 1);
`
const ExchangeTop = styled(BetweenFlex)`
  height: 50.4vw;
  background: #fff;
  padding: 0 10px;
  flex-direction: column;
`
const ExchangeContent = styled(StartFlex)`
  background: #fff;
  padding: 30px 10px 100px;
  margin-top: 10px;
  flex-direction: column;
`
const InputWrap = styled(StartFlex)`
  width: 100%;
  height: 40px;
  position: absolute;
  left: 0;
  box-sizing: border-box;
  border: 1px solid rgba(215, 215, 215, 1);
  border-radius: 8px;
  transition: all 0.5s;
  padding: 0 10px;
`
const Input = styled.input`
  flex: 1;
  height: 40px;
  box-sizing: border-box;
  font-size: 14px;
  border: none;
  font-weight: bold;
  color: ${p => p.theme.colors.active};
  ::placeholder {
    color: #cfcfcf;
  }
`

const Exchange = props => {
  const { t } = useTranslation()
  const ref = useRef()
  const [type, setType] = useState('TRX')
  const { exchange = {} } = useSelector(state => state.hash)
  const { address = '', trx_rate = 0, u_rate = 0 } = exchange

  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchExchange()).catch(console.warn)
  }, [dispatch])

  const [uvalue, setUvalue] = useState('')
  const [tvalue, setTvalue] = useState('')

  return (
    <Layout>
      <Header title={t('USDT-TRX互换')} />
      <ExchangeTop>
        <BetweenFlex height="40px">
          <CommonSpan color="#333" fontSize="14px">
            {t('兑换额度123')}
          </CommonSpan>
          {type === 'USDT' && (
            <CommonSpan color="#333" fontSize="12px">
              {t('汇率：')}
              <CommonSpan color="active" fontSize="12px">
                1 TRX ≈ {trx_rate} USDT
              </CommonSpan>
            </CommonSpan>
          )}
          {type === 'TRX' && (
            <CommonSpan color="#333" fontSize="12px">
              {t('汇率：')}
              <CommonSpan color="active" fontSize="12px">
                1 USDT ≈ {u_rate} TRX
              </CommonSpan>
            </CommonSpan>
          )}
        </BetweenFlex>
        <BetweenFlex height="100px">
          <BetweenFlex
            flexDirection="column"
            height="100%"
            style={{ position: 'relative' }}
          >
            <CommonSpan
              color="#7f7f7f"
              fontSize="12px"
              bg="#fff"
              padding="0 5px"
              lineHeight="20px"
              style={{
                position: 'absolute',
                left: '20px',
                top: '-10px',
                zIndex: 1
              }}
            >
              {t('您发送')}
            </CommonSpan>
            <CommonSpan
              color="#7f7f7f"
              fontSize="12px"
              bg="#fff"
              padding="0 5px"
              lineHeight="20px"
              style={{
                position: 'absolute',
                left: '20px',
                top: '50px',
                zIndex: 1
              }}
            >
              {t('您所得')}
            </CommonSpan>
            <InputWrap style={{ top: type === 'TRX' ? 0 : '60px' }}>
              <CenterFlex width="20px" color="active" fontSize="12px">
                {type === 'USDT' ? '≈' : ''}
              </CenterFlex>
              <Input
                type="number"
                value={uvalue}
                readOnly={type === 'USDT'}
                placeholder={
                  type === 'USDT' ? '' : '兑换额度金额20-999999 USDT'
                }
                onChange={e => {
                  if (e.target.value) {
                    setUvalue(e.target.value)
                    setTvalue((Number(e.target.value) * u_rate).toFixed(3))
                  } else {
                    setUvalue('')
                    setTvalue('')
                  }
                }}
              />
              <FillImg src={IMAGES.usdt} width="14px" height="14px" ml="1" />
              <CommonSpan color="#333" fontSize="12px" ml="1">
                USDT
              </CommonSpan>
            </InputWrap>
            <InputWrap style={{ top: type === 'USDT' ? 0 : '60px' }}>
              <CenterFlex width="20px" color="active" fontSize="12px">
                {type === 'USDT' ? '' : '≈'}
              </CenterFlex>
              <Input
                type="number"
                value={tvalue}
                readOnly={type === 'TRX'}
                placeholder={
                  type === 'TRX' ? '' : '兑换额度金额200-99999999 TRX'
                }
                onChange={e => {
                  if (e.target.value) {
                    setTvalue(e.target.value)
                    setUvalue((Number(e.target.value) * trx_rate).toFixed(4))
                  } else {
                    setTvalue('')
                    setUvalue('')
                  }
                }}
              />
              <FillImg src={IMAGES.trx} width="14px" height="14px" ml="1" />
              <CommonSpan color="#333" fontSize="12px" ml="1">
                TRX
              </CommonSpan>
            </InputWrap>
          </BetweenFlex>
          <FillImg
            src={type === 'TRX' ? IMAGES.c_trx : IMAGES.c_usdt}
            width="40px"
            height="40px"
            ml="2"
            onClick={() => {
              setType(type === 'TRX' ? 'USDT' : 'TRX')
              setTvalue('')
              setUvalue('')
            }}
          />
        </BetweenFlex>
        <StartFlex color="#EC808D" fontSize="12px" height="40px">
          {t('注：兑换金额不小于20USDT或200TRX，汇率为实时汇率')}
        </StartFlex>
      </ExchangeTop>
      <ExchangeContent>
        <CommonSpan lineHeight="20px" color="#333" fontSize="14px">
          {t('请向以下地址转账，约2分钟就会发放兑换货币')}
        </CommonSpan>
        <CommonSpan lineHeight="20px" color="#333" fontSize="14px">
          {t('到您的地址')}
        </CommonSpan>
        <CommonSpan mt="10px" color="#EC808D" fontSize="12px">
          {t('注：兑换金额不小于20USDT或200TRX')}
        </CommonSpan>
        <div ref={ref}>
          <CenterFlex
            height="150px"
            width="150px"
            bg="#fff"
            border="1px solid #f1f1f1"
            padding="10px"
            mt="10px"
          >
            <QRCode value={address} size={130} />
          </CenterFlex>
        </div>
        <CenterFlex
          mt="10px"
          bg="rgba(240, 246, 255, 1)"
          borderRadius="8px"
          color="#7f7f7f"
          fontSize="12px"
          height="30px"
          width="84%"
        >
          {address}
        </CenterFlex>
        <BetweenFlex width="84%" height="36px" mt="10px">
          <CenterFlex
            height="36px"
            width="140px"
            color="#6C7BA8"
            borderRadius="8px"
            border="1px solid #6C7BA8"
            onClick={() => {
              toPng(ref.current)
                .then(dataUrl => {
                  downloadImage(dataUrl, '兑换地址二维码.png')
                })
                .catch(console.warn)
            }}
          >
            {t('保存二维码')}
          </CenterFlex>
          <CenterFlex
            height="36px"
            width="140px"
            color="#6C7BA8"
            borderRadius="8px"
            border="1px solid #6C7BA8"
            onClick={() => {
              copyTextToClipboard(address)
              Toast.success('复制成功')
            }}
          >
            {t('复制地址')}
          </CenterFlex>
        </BetweenFlex>
        <CommonSpan mt="10px" color="#EC808D" fontSize="12px">
          {t('实时汇率浮动，以兑换时实时汇率为准')}
        </CommonSpan>
        <CenterFlex
          mt="10px"
          color={'white'}
          bg={'active'}
          fontWeight={'bold'}
          borderRadius="6px"
          style={{ boxShadow: '3px 5px 4px rgb(64 128 255 / 35%)' }}
          fontSize="14px"
          height="40px"
          width="140px"
          textAlign="center"
          onClick={() => {
            if (
              type === 'TRX' &&
              Number(uvalue) >= 20 &&
              Number(uvalue) <= 999999
            ) {
              Toast.success('提交成功！', 1.5)
            } else if (
              type === 'USDT' &&
              Number(tvalue) >= 200 &&
              Number(tvalue) <= 99999999
            ) {
              Toast.success('提交成功！', 1.5)
            } else {
              Toast.fail('兑换额度金额为：20-999999 USDT或者200-99999999 TRX')
            }
          }}
        >
          {t('我已转账')}
        </CenterFlex>
      </ExchangeContent>
    </Layout>
  )
}

export default Exchange

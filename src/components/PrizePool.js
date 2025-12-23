import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { Header } from 'components/Header'
import {
  CenterFlex,
  BetweenFlex,
  Text,
  Img,
  StartFlex,
  Flex,
  AroundFlex
} from 'components/El'
import IconFont from 'components/IconFont'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import Countup from 'components/Countup'
import useReserve from 'hooks/useReserve'

const CURRENCY_FIELD = {
  USDT: 'balance',
  TRX: 'trx_balance'
}

const IMAGES = {
  USDT: require('assets/currency/USDT.png'),
  TRX: require('assets/currency/TRX.png')
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 0 60px;
  overflow: hidden;
  background: #f6f9fe;
`
const TotalAmountNumber = ({ id }) => {
  return (
    <Text
      id={id}
      height="14px"
      lineHeight="14px"
      color="#000"
      fontWeight="500"
      fontSize="14px"
    ></Text>
  )
}

const PrizeNumber = ({ id }) => {
  return (
    <Text
      id={id}
      height="14px"
      lineHeight="14px"
      color="#575e71"
      fontWeight="500"
      fontSize="12px"
    ></Text>
  )
}
const PrizeTotalNumber = ({ id }) => {
  return (
    <CenterFlex
      id={id}
      height="20px"
      color="#f6f9fe"
      fontWeight="500"
      fontSize="20px"
    ></CenterFlex>
  )
}
const OutTotalNumber = ({ id }) => {
  return (
    <Text
      id={id}
      color="#f6f9fe"
      fontSize="12px"
      lineHeight="20px"
      ml="3px"
      mr="3px"
    ></Text>
  )
}
const Trapezoid = styled(CenterFlex)`
  width: 110px;
  height: 32px;
  border-radius: 0 8px 0 0;
  padding-left: 15px;
  background: linear-gradient(180deg, #34ebd5 0%, #24b3a2 100%);
  cursor: pointer;
  clip-path: path(
    'M0,0
     C 15 0 15 32 30 32
     L110,32
     L110,0
     L0,0
     Z'
  );
`

const Template = ({
  num,
  title = '',
  tips = '',
  address = '',
  outTotal = 0,
  outBalance = 0,
  outTrxBalance = 0,
  data = {},
  list = [],
  isOther = false,
  outTotalBalance = 0,
  outTotalTrxBalance = 0
}) => {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  return (
    <Flex height="120px" minHeight="120px" mb="10px">
      <Flex
        flexDirection="column"
        borderRadius="8px"
        boxShadow="0 0 12px 5px #cfdff0"
        height={isOther ? 'auto' : '100%'}
      >
        <BetweenFlex
          height="36px"
          borderRadius={isOther && !visible ? '8px' : '8px 8px 0 0'}
          style={{
            background: 'linear-gradient(180deg, #FFFFFF 0%, #E4EFFF 100%)'
          }}
        >
          <StartFlex
            width="auto"
            color="active"
            fontWeight="500"
            fontSize="14px"
            height="14px"
            borderLeft="3px solid #4080ff"
            pl="6px"
            ml="10px"
          >
            {title}
          </StartFlex>
          <StartFlex width="auto">
            {isOther ? (
              <StartFlex width="auto">
                <Text color="#909fbb" fontSize="11px">
                  {t('累计派彩')}
                </Text>
                <Text color="#ff3636" fontSize="11px" ml="2px" mr="2px">
                  {outTotal}
                </Text>
                <Text color="#909fbb" fontSize="11px">
                  {t('次')}
                </Text>
              </StartFlex>
            ) : Boolean(outTotal) ? (
              <StartFlex width="auto">
                <Text color="#909fbb" fontSize="11px">
                  {t('累计派彩')}
                </Text>
                <Text color="#ff3636" fontSize="11px" ml="2px" mr="2px">
                  {outTotal}
                </Text>
                <Text color="#909fbb" fontSize="11px">
                  {t('次')}
                </Text>
              </StartFlex>
            ) : null}
            <Flex width="auto" height="36px">
              {isOther ? (
                <Trapezoid
                  onClick={() => {
                    setVisible(!visible)
                  }}
                >
                  <Text color="#fff" fontSize="14px">
                    {visible ? '收起' : '展开'}
                  </Text>
                  <CenterFlex
                    width="14px"
                    height="14px"
                    borderRadius="7px"
                    bg="#fff"
                    ml="10px"
                  >
                    <IconFont
                      className={visible ? 'icon-shang' : 'icon-xiajt'}
                      style={{ fontSize: '5px' }}
                      color={'#24b3a2'}
                    />
                  </CenterFlex>
                </Trapezoid>
              ) : (
                <Trapezoid
                  onClick={() => {
                    window._open(
                      `https://tronscan.io/#/address/${address}`,
                      '_blank'
                    )
                  }}
                >
                  <Text color="#fff" fontSize="14px">
                    {t('查询')}
                  </Text>
                  <CenterFlex
                    width="14px"
                    height="14px"
                    borderRadius="7px"
                    bg="#fff"
                    ml="10px"
                  >
                    <IconFont
                      className="icon-right"
                      style={{ fontSize: '8px' }}
                      color={'#24b3a2'}
                    />
                  </CenterFlex>
                </Trapezoid>
              )}
            </Flex>
          </StartFlex>
        </BetweenFlex>
        {!isOther && (
          <AroundFlex flexDirection="column" padding="0 10px" flex="1">
            {(outBalance > 0 || outTrxBalance > 0) && (
              <BetweenFlex height="20px">
                <StartFlex width="55%">
                  <Text fontSize="12px" color="#575E71">
                    累计派彩总金额
                  </Text>
                  <StartFlex width="auto" ml="10px">
                    <Img
                      width="14px"
                      height="auto"
                      src={IMAGES.USDT}
                      mr="4px"
                    />
                    <Countup
                      name={`prizePoolList-${num}-usdt-total`}
                      end={outTotalBalance || 0}
                      Component={TotalAmountNumber}
                    />
                  </StartFlex>
                </StartFlex>
                <StartFlex width="45%">
                  <Img width="14px" height="auto" src={IMAGES.TRX} mr="4px" />
                  <Countup
                    name={`prizePoolList-${num}-trx-total`}
                    end={outTotalTrxBalance || 0}
                    Component={TotalAmountNumber}
                  />
                </StartFlex>
              </BetweenFlex>
            )}
            <StartFlex color="#6476a0" fontSize="14px" height="20px">
              {address}
            </StartFlex>
            <StartFlex height="20px">
              <StartFlex width="35%">
                <Img width="20px" height="auto" src={IMAGES.USDT} mr="5px" />
                <Countup
                  name={`prizePoolList-${num}-usdt`}
                  end={data?.balance || 0}
                  Component={PrizeNumber}
                />
              </StartFlex>
              <StartFlex width="auto" ml="10px">
                <Img width="20px" height="auto" src={IMAGES.TRX} mr="5px" />
                <Countup
                  name={`prizePoolList-${num}-trx`}
                  end={data?.trx_balance || 0}
                  Component={PrizeNumber}
                />
              </StartFlex>
            </StartFlex>
            {Boolean(tips) && (
              <StartFlex height="20px">
                <StartFlex color="#ff3636" fontSize="11px" width="auto">
                  {tips}
                </StartFlex>
              </StartFlex>
            )}
          </AroundFlex>
        )}

        {visible && isOther && (
          <Flex
            flexDirection="column"
            width="100%"
            height="auto"
            borderRadius="8px"
            padding="10px"
          >
            {(outTotalBalance > 0 || outTotalTrxBalance > 0) && (
              <>
                <BetweenFlex height="20px">
                  <Text fontSize="12px" color="#575E71" fontWeight="500">
                    累计派彩总金额
                  </Text>
                </BetweenFlex>
                <BetweenFlex height="20px">
                  <StartFlex width="50%">
                    <Img
                      width="14px"
                      height="auto"
                      src={IMAGES.USDT}
                      mr="4px"
                    />
                    <Countup
                      name={`prizePoolList-${num}-usdt-total`}
                      end={outTotalBalance || 0}
                      Component={TotalAmountNumber}
                    />
                  </StartFlex>
                  <StartFlex width="50%">
                    <Img width="14px" height="auto" src={IMAGES.TRX} mr="4px" />
                    <Countup
                      name={`prizePoolList-${num}-trx-total`}
                      end={outTotalTrxBalance || 0}
                      Component={TotalAmountNumber}
                    />
                  </StartFlex>
                </BetweenFlex>
              </>
            )}

            {list?.map((s, i) => {
              return (
                <BetweenFlex
                  key={i}
                  height="80px"
                  borderBottom="1px solid #eee"
                >
                  <AroundFlex flexDirection="column" width="auto">
                    <StartFlex color="#6476a0" fontSize="12px" height="auto">
                      {s.address}
                    </StartFlex>
                    <StartFlex height="auto">
                      <StartFlex color="#909fbb" fontSize="12px" width="auto">
                        累计派彩
                      </StartFlex>
                      <StartFlex color="#ff3636" fontSize="12px" width="auto">
                        {s.outTotal || 0}
                      </StartFlex>
                      <StartFlex color="#909fbb" fontSize="12px" width="auto">
                        次数
                      </StartFlex>
                    </StartFlex>
                    <StartFlex height="20px" mb="5px">
                      <StartFlex width="50%">
                        <Img
                          width="16px"
                          height="auto"
                          src={IMAGES.USDT}
                          mr="4px"
                        />
                        <Countup
                          name={`prizePoolList-${num}${i}-other-usdt`}
                          end={s?.data?.balance || 0}
                          Component={PrizeNumber}
                        />
                      </StartFlex>

                      <StartFlex width="50%">
                        <Img
                          width="16px"
                          height="auto"
                          src={IMAGES.TRX}
                          mr="4px"
                        />
                        <Countup
                          name={`prizePoolList-${num}${i}-other-trx`}
                          end={s?.data?.trx_balance || 0}
                          Component={PrizeNumber}
                        />
                      </StartFlex>
                    </StartFlex>
                  </AroundFlex>
                  <CenterFlex
                    width="48px"
                    height="26px"
                    borderRadius="6px"
                    bg="#E1F1FF"
                    color="active"
                    fontSize="12px"
                    onClick={() => {
                      window._open(
                        `https://tronscan.io/#/address/${s.address}`,
                        '_blank'
                      )
                    }}
                  >
                    查询
                  </CenterFlex>
                </BetweenFlex>
              )
            })}
          </Flex>
        )}
      </Flex>
    </Flex>
  )
}
const PrizePool = props => {
  const { t } = useTranslation()
  const { groupData, total, outTotal } = useReserve()
  const [isTop, setIsTop] = useState(true)
  const listener = () =>
    setIsTop(
      !(document.documentElement.scrollTop || document.body.scrollTop > 0)
    )
  useEffect(() => {
    window.addEventListener('scroll', listener)
    return () => {
      window.removeEventListener('scroll', listener)
    }
  })
  return (
    <Layout>
      <Header
        title={t('奖池实时余额')}
        bgc={isTop ? '#4080FF' : 'white'}
        textColor={isTop ? 'white' : '#333'}
        serverColor={isTop ? 'white' : '#4080FF'}
      />
      <CenterFlex
        flexDirection="column"
        bg="active"
        borderRadius="0 0 20px 20px"
        height="145px"
      >
        <BetweenFlex height="auto">
          {Object.keys(CURRENCY_FIELD).map(s => {
            return (
              <CenterFlex flexDirection="column" height="auto" key={s}>
                <CenterFlex height="auto" mb="10px">
                  <Img src={IMAGES[s]} width="14px" height="auto" />
                  <Text
                    color="#f6f9fe"
                    fontSize="12px"
                    lineHeight="14px"
                    ml="6px"
                  >
                    {s}
                  </Text>
                </CenterFlex>
                <Countup
                  name={`prizePoolTotal-${s}`}
                  end={total[CURRENCY_FIELD[s]]}
                  Component={PrizeTotalNumber}
                ></Countup>
              </CenterFlex>
            )
          })}
        </BetweenFlex>
        <CenterFlex
          width="auto"
          height="20px"
          color="white"
          fontSize="12px"
          mt="15px"
        >
          {t('历史返奖')}
          <Countup
            name="outTotalCount"
            end={outTotal}
            Component={OutTotalNumber}
            decimals={0}
          />
          {t('次')}
        </CenterFlex>
      </CenterFlex>
      <StartFlex
        padding="0 10px"
        flexDirection="column"
        height="auto"
        mt="-20px"
        pb="300px"
        style={{
          overflow: 'hidden'
        }}
      >
        {groupData.map((s, i) => (
          <Template key={i} num={i} {...s} />
        ))}
      </StartFlex>
    </Layout>
  )
}
export default () => {
  const { loaded } = useSelector(state => state.hash)
  return loaded ? <PrizePool /> : null
}

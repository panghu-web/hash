import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import Countdown from 'react-countdown'
import { useSelector } from 'react-redux'
import { blockColorMap, corlorMaps } from 'enum'
import {
  renderLastNumberHighlight,
  splitLastBlockForNum,
  verifyBlockHash
} from 'utils'
import ReactProgressCircle from 'components/ReactProgressCircle'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  AroundFlex
} from 'components/El'
import Countup from 'components/Countup'
import Title from './Title'

const View = styled.div`
  border-radius: 8px;
  overflow: hidden;
  box-sizing: border-box;
  background-color: #fff;
  box-shadow: 0 0 12px 0 #cfdff0;
  padding: 10px;
  margin-top: 10px;
  position: relative;
  width: 100%;
`
const PreBlockNum = ({ id }) => {
  return (
    <Text
      id={id}
      color="#575b62"
      fontSize="24px"
      width="100px"
      textAlign="center"
      style={{ fontFamily: 'numberFont' }}
    ></Text>
  )
}
const NextBlockNum = ({ id }) => {
  return (
    <Text
      id={id}
      color="active"
      fontSize="24px"
      width="100px"
      textAlign="center"
      style={{ fontFamily: 'numberFont' }}
    ></Text>
  )
}
export const Block = ({ block, blockField }) => {
  const { t } = useTranslation()
  const block_num = Number(block?.block_num)
  const preBlockNum = block_num || ''
  const nextBlockNum = preBlockNum ? preBlockNum + 1 : ''
  const CountdownBar = useMemo(() => {
    return (
      <Countdown
        overtime={true}
        date={Date.now() + 3000}
        intervalDelay={50}
        renderer={time => {
          const msValue = 1 - (time.props.date - Date.now()) / 3000
          const value = msValue >= 0 ? msValue : 0
          const text = time.total / 1000 <= 0 ? '0' : time.total / 1000
          return (
            <CenterFlex height="44px" width="44px">
              <ReactProgressCircle
                value={value}
                text={text}
                pathTransitionDuration={0}
              />
            </CenterFlex>
          )
        }}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block_num])
  return (
    <CenterFlex
      height="auto"
      minHeight="150px"
      padding="10px"
      bg="#f6f9fe"
      borderRadius="0 0 8px 8px"
    >
      <BetweenFlex height="auto">
        <BetweenFlex flexDirection="column" width="40%">
          <CenterFlex fontWeight="600">
            <Text color="#575e71" fontSize="14px" mr="4px">
              {t('已开奖区块')}
            </Text>
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              textAlign="center"
              borderRadius="50%"
              bg={corlorMaps[block[blockField]]}
            >
              {block[blockField]}
            </CenterFlex>
          </CenterFlex>
          <CenterFlex mt="4px">
            {preBlockNum > 0 && (
              <Countup
                name={`preBlockNum`}
                start={preBlockNum - 99}
                end={preBlockNum}
                Component={PreBlockNum}
                decimals={0}
                separator={''}
                duration={0}
              />
            )}
            {preBlockNum && (
              <CenterFlex
                width="28px"
                height="14px"
                fontSize="11px"
                color="active"
                bg="#e1f1ff"
                borderRadius="3px"
                onClick={() => {
                  verifyBlockHash(preBlockNum, { chain: 'tron' })
                }}
              >
                {t('验证')}
              </CenterFlex>
            )}
          </CenterFlex>
        </BetweenFlex>
        {Boolean(block_num) && CountdownBar}
        <BetweenFlex flexDirection="column" width="40%">
          <CenterFlex color="active" fontSize="14px" fontWeight="600">
            {t('当前下注区块')}
          </CenterFlex>
          <CenterFlex mt="4px">
            {nextBlockNum > 0 && (
              <Countup
                name={`nextBlockNum`}
                start={nextBlockNum - 99}
                end={nextBlockNum}
                Component={NextBlockNum}
                decimals={0}
                separator={''}
                duration={0}
              />
            )}
          </CenterFlex>
        </BetweenFlex>
      </BetweenFlex>
    </CenterFlex>
  )
}

export const WebBlock = ({ block, blockField }) => {
  const { t } = useTranslation()
  const block_num = Number(block?.block_num)
  const preBlockNum = block_num || ''
  const nextBlockNum = preBlockNum ? preBlockNum + 1 : ''

  return (
    <BetweenFlex height="40px">
      <CenterFlex width="49%" bg="#e1f1ff" borderRadius="8px">
        <CenterFlex flex="1">
          <CenterFlex width="auto" mr="8px">
            <Text color="#575e71" fontSize="14px" fontWeight="600">
              {t('已开奖区块')}
            </Text>
          </CenterFlex>
          <CenterFlex width="auto" mr="8px">
            <Text color="#575e71" fontSize="14px" fontWeight="600">
              {preBlockNum}
            </Text>
          </CenterFlex>
          <CenterFlex
            mr="8px"
            fontSize="11px"
            color="white"
            width="18px"
            height="18px"
            lineHeight="18px"
            textAlign="center"
            borderRadius="50%"
            bg={corlorMaps[block[blockField]]}
          >
            {block[blockField]}
          </CenterFlex>
        </CenterFlex>
        {preBlockNum && (
          <CenterFlex
            width="80px"
            fontSize="12px"
            color="#fff"
            bg="active"
            style={{
              cursor: 'pointer'
            }}
            borderRadius="0 8px 8px 0"
            onClick={() => {
              verifyBlockHash(preBlockNum, { chain: 'tron' })
            }}
          >
            {t('点击验证')}
          </CenterFlex>
        )}
      </CenterFlex>
      <BetweenFlex width="49%" bg="#e1f1ff" borderRadius="8px">
        <CenterFlex
          color="active"
          fontSize="20px"
          width="50%"
          borderRadius="8px"
        >
          {t('当前下注区块')}
        </CenterFlex>
        <CenterFlex
          color="#fff"
          fontSize="24px"
          width="50%"
          borderRadius="8px"
          bg="active"
          fontWeight="600"
        >
          {nextBlockNum}
        </CenterFlex>
      </BetweenFlex>
    </BetweenFlex>
  )
}

const LotteryPreBlockNum = ({ id }) => {
  return (
    <Text
      id={id}
      color="#575b62"
      fontSize="24px"
      lineHeight="24px"
      width="100px"
      textAlign="center"
      mb="-4px"
      style={{ fontFamily: 'numberFont' }}
    ></Text>
  )
}
const LotteryNextBlockNum = ({ id }) => {
  return (
    <Text
      id={id}
      color="active"
      fontSize="24px"
      lineHeight="24px"
      width="100px"
      textAlign="center"
      mb="-4px"
      style={{ fontFamily: 'numberFont' }}
    ></Text>
  )
}
const LotteryResult = ({ item, trendField }) => {
  const { t } = useTranslation()
  const { block_num, block_hash } = item
  const trend = item[trendField]
  const s1 = splitLastBlockForNum(block_hash, 1)
  const lastStr = s1?.length >= 6 ? s1 : block_hash?.slice(-6)
  return (
    <CenterFlex width="auto" height="auto" mt="6px">
      <CenterFlex color="#ef9d23" fontSize="12px" height="18px" width="auto">
        {t('开奖结果')}
      </CenterFlex>
      <CenterFlex height="24px" width="auto">
        <Text
          color="#333"
          fontSize="12px"
          fontWeight="500"
          onClick={() => {
            window._open(`https://tronscan.org/#/block/${block_num}`, '_blank')
          }}
        >
          ...
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                lastStr,
                blockColorMap[trend],
                '#333'
              )
            }}
          />
          <Text fontSize="12px" color={blockColorMap[trend]}>
            ({t(trend)})
          </Text>
        </Text>
      </CenterFlex>
    </CenterFlex>
  )
}
export const LotteryBlock = ({
  pageState,
  address,
  lotteryBlockData,
  setLotteryClose,
  timeDiff,
  ...props
}) => {
  const { t } = useTranslation()
  const { blockSpace, trendField } = pageState
  const { data } = lotteryBlockData
  const item = data[0] || {}
  const { block_num, created } = item
  const nextDate =
    new Date(created).getTime() + timeDiff + blockSpace * 3 * 1000
  const CountdownBar = useMemo(() => {
    return (
      <Countdown
        overtime={true}
        date={nextDate}
        onTick={time => {
          const sValue = time.total / 1000
          if (sValue <= 3) {
            setLotteryClose && setLotteryClose(true)
          } else {
            setLotteryClose && setLotteryClose(false)
          }
        }}
        renderer={time => {
          const sValue = time.total / 1000
          const value = 1 - sValue / (blockSpace * 3)
          return (
            <CenterFlex height="44px" width="44px">
              <ReactProgressCircle
                pathTransitionDuration={0.5}
                value={value}
                text={sValue > 0 ? sValue : '0'}
              />
            </CenterFlex>
          )
        }}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nextDate])
  if (!data.length) return null
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      bg="#f6f9fe"
      borderRadius="8px"
      padding="10px 15px"
      style={{ overflow: 'hidden' }}
    >
      <AroundFlex height="auto">
        <CenterFlex
          width="auto"
          onClick={() => {
            window._open(`https://tronscan.org/#/block/${block_num}`, '_blank')
          }}
        >
          <CenterFlex height="18px">
            <Text color="#575e71" fontSize="14px" fontWeight="600" mr="4px">
              {t('已开奖区块')}
            </Text>
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              textAlign="center"
              borderRadius="50%"
              bg={corlorMaps[item[trendField]]}
            >
              {item[trendField]}
            </CenterFlex>
          </CenterFlex>
          <CenterFlex height="24px">
            {Number(block_num) > 0 && (
              <Countup
                name={`LotteryPreBlockNum`}
                start={Number(block_num) - 99}
                end={Number(block_num)}
                Component={LotteryPreBlockNum}
                decimals={0}
                separator={''}
                duration={0}
              />
            )}
            <CenterFlex
              color="active"
              fontSize="10px"
              width="28px"
              height="14px"
              borderRadius="4px"
              bg="#e1f1ff"
            >
              {t('验证')}
            </CenterFlex>
          </CenterFlex>
        </CenterFlex>
        {CountdownBar}
        <CenterFlex width="auto">
          <CenterFlex color="active" fontSize="14px" fontWeight="600">
            {t('当前下注区块')}
          </CenterFlex>
          <CenterFlex height="24px" mt="4px">
            {Number(block_num) > 0 && (
              <Countup
                name={`LotteryNextBlockNum`}
                start={block_num - 99}
                end={Number(block_num) + blockSpace}
                Component={LotteryNextBlockNum}
                decimals={0}
                separator={''}
                duration={0}
              />
            )}
          </CenterFlex>
        </CenterFlex>
      </AroundFlex>
      <LotteryResult item={item} trendField={trendField} />
    </StartFlex>
  )
}

export const TransferLotteryBlock = ({
  pageState,
  address,
  lotteryBlockData,
  setLotteryClose,
  timeDiff,
  ...props
}) => {
  const { t } = useTranslation()
  const { blockSpace, trendField } = pageState
  const { data } = lotteryBlockData
  const item = data[0] || {}
  const { block_num, created } = item
  const nextDate =
    new Date(created).getTime() + timeDiff + blockSpace * 3 * 1000
  const CountdownBar = useMemo(() => {
    return (
      <Countdown
        overtime={true}
        date={nextDate}
        onTick={time => {
          const sValue = time.total / 1000
          if (sValue <= 3) {
            setLotteryClose && setLotteryClose(true)
          } else {
            setLotteryClose && setLotteryClose(false)
          }
        }}
        renderer={time => {
          const sValue = time.total / 1000
          const value = 1 - sValue / (blockSpace * 3)
          return (
            <CenterFlex height="44px" width="44px">
              <ReactProgressCircle
                pathTransitionDuration={0.5}
                value={value}
                text={sValue > 0 ? sValue : '0'}
              />
            </CenterFlex>
          )
        }}
      />
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nextDate])
  if (!data.length) return null
  return (
    <CenterFlex
      flexDirection="column"
      height="auto"
      minHeight="150px"
      bg="#f6f9fe"
      padding="10px 10px 5px"
    >
      <BetweenFlex height="auto">
        <CenterFlex
          flexDirection="column"
          width="40%"
          onClick={() => {
            window._open(`https://tronscan.org/#/block/${block_num}`, '_blank')
          }}
        >
          <CenterFlex height="18px">
            <Text color="#575e71" fontSize="14px" fontWeight="600" mr="4px">
              {t('已开奖区块')}
            </Text>
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              textAlign="center"
              borderRadius="50%"
              bg={corlorMaps[item[trendField]]}
            >
              {item[trendField]}
            </CenterFlex>
          </CenterFlex>
          <CenterFlex height="24px" mt="4px">
            {Number(block_num) > 0 && (
              <Countup
                name={`LotteryPreBlockNum`}
                start={Number(block_num) - 99}
                end={Number(block_num)}
                Component={LotteryPreBlockNum}
                decimals={0}
                separator={''}
                duration={0}
              />
            )}
            <CenterFlex
              color="active"
              fontSize="10px"
              width="28px"
              height="14px"
              borderRadius="4px"
              bg="#e1f1ff"
            >
              {t('验证')}
            </CenterFlex>
          </CenterFlex>
        </CenterFlex>
        {CountdownBar}
        <CenterFlex flexDirection="column" width="40%">
          <CenterFlex color="active" fontSize="14px" fontWeight="600">
            {t('当前下注区块')}
          </CenterFlex>
          <CenterFlex height="24px" mt="4px">
            {Number(block_num) > 0 && (
              <Countup
                name={`LotteryNextBlockNum`}
                start={block_num - 99}
                end={Number(block_num) + blockSpace}
                Component={LotteryNextBlockNum}
                decimals={0}
                separator={''}
                duration={0}
              />
            )}
          </CenterFlex>
        </CenterFlex>
      </BetweenFlex>
      <LotteryResult item={item} trendField={trendField} />
    </CenterFlex>
  )
}

export const LotteryHistory = ({
  pageState,
  address,
  lotteryBlockData,
  ...props
}) => {
  const { t } = useTranslation()
  const { data } = lotteryBlockData
  const { trendField } = pageState
  const betData = useSelector(state => state.hash.data)
  if (!data.length) return null
  const columns = [
    { label: t('开奖区块'), width: '20%' },
    { label: t('开奖结果'), width: '20%' },
    { label: t('区块哈希'), width: '35%' },
    { label: t('操作'), width: '25%' }
  ]
  const betDataBlockMap = address
    ? betData.reduce((p, c) => ({ ...p, [c.block_num]: c.block_num }), {})
    : {}
  return (
    <>
      <StartFlex height="auto" mt="10px">
        <Title title={t('往期开奖')} />
      </StartFlex>
      <View style={{ padding: 0 }}>
        <BetweenFlex height="36px" bg="#d6e4ff" borderRadius="8px 8px 0 0">
          {columns.map((s, i) => {
            return (
              <CenterFlex
                key={i}
                width={s.width}
                color="#6476a0"
                fontSize="12px"
              >
                {s.label}
              </CenterFlex>
            )
          })}
        </BetweenFlex>
        <StartFlex
          height="180px"
          flexDirection="column"
          style={{ overflow: 'auto' }}
        >
          <div style={{ width: '100%' }}>
            {data.map((s, i) => {
              return (
                <BetweenFlex
                  height="36px"
                  bg={
                    betDataBlockMap[s.block_num]
                      ? '#e9f7f6'
                      : i % 2 === 0
                      ? '#ffffff'
                      : '#f6f9fe'
                  }
                  key={i}
                >
                  <CenterFlex width={'20%'} color="#575e71" fontSize="12px">
                    {s.block_num}
                  </CenterFlex>
                  <CenterFlex width={'20%'}>
                    <CenterFlex
                      fontSize="14px"
                      color={blockColorMap[s[trendField]]}
                      width="auto"
                      mr="10px"
                    >
                      {s.last_num}
                    </CenterFlex>
                    <CenterFlex
                      width="1px"
                      height="18px"
                      bg={blockColorMap[s[trendField]]}
                      mr="10px"
                    />
                    <CenterFlex
                      fontSize="12px"
                      color="white"
                      width="18px"
                      height="18px"
                      lineHeight="18px"
                      textAlign="center"
                      borderRadius="50%"
                      bg={corlorMaps[s[trendField]]}
                    >
                      {s[trendField]}
                    </CenterFlex>
                  </CenterFlex>
                  <CenterFlex width={'35%'} color="#575e71" fontSize="12px">
                    <Text color="#575e71" fontSize="12px">
                      ...
                      <span
                        dangerouslySetInnerHTML={{
                          __html: renderLastNumberHighlight(
                            s.block_hash.slice(-10),
                            blockColorMap[s[trendField]],
                            '#575e71',
                            'normal'
                          )
                        }}
                      />
                    </Text>
                  </CenterFlex>
                  <CenterFlex
                    width={'25%'}
                    onClick={() => {
                      window._open(
                        `https://tronscan.org/#/block/${s.block_num}`,
                        '_blank'
                      )
                    }}
                  >
                    <CenterFlex
                      color="active"
                      fontSize="12px"
                      width="70%"
                      height="20px"
                      borderRadius="6px"
                    >
                      {t('点击验证')}
                    </CenterFlex>
                  </CenterFlex>
                </BetweenFlex>
              )
            })}
          </div>
        </StartFlex>
      </View>
    </>
  )
}

import React, { useCallback, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import Countdown from 'react-countdown'
import styled from 'styled-components'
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
  ColumnFlex
} from 'components/El'
import Countup from 'components/Countup'
import TrendTypeTab from 'components/sub/TrendTypeTab'

// 红色箭头容器
const ArrowContainer = styled.div`
  position: absolute;
  left: 20%;
  top: 56px;
  width: 60%;
  height: 32px;
  pointer-events: none;
  z-index: 1;
`

// 虚线箭头
const DashedArrow = styled.div`
  position: relative;
  width: 100%;
  height: 100%;

  /* 垂直虚线 - 向下 */
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 2px;
    height: 16px;
    background-image: linear-gradient(
      to bottom,
      #ff3636 0%,
      #ff3636 50%,
      transparent 50%
    );
    background-size: 2px 4px;
    background-repeat: repeat-y;
  }

  /* 水平虚线 - 向右 */
  &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 16px;
    width: 150px;
    height: 2px;
    background-image: linear-gradient(
      to right,
      #ff3636 0%,
      #ff3636 50%,
      transparent 50%
    );
    background-size: 8px 2px;
    background-repeat: repeat-x;
  }
`

// 箭头头部
const ArrowHead = styled.div`
  position: absolute;
  left: 150px;
  top: 12px;
  width: 8px;
  height: 8px;
  border-top: 2px solid #ff3636;
  border-right: 2px solid #ff3636;
  transform: rotate(45deg);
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
      style={{ position: 'relative' }}
    >
      {/* 红色指向箭头 */}
      <ArrowContainer>
        <DashedArrow />
        <ArrowHead />
      </ArrowContainer>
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
const LotteryResult = ({ item, trendField, isShowDouble, onHistoryClick }) => {
  const { t } = useTranslation()
  const { block_num, block_hash } = item
  const trend = item[trendField]
  const s1 = splitLastBlockForNum(block_hash, 1)
  const lastStr = s1?.length >= 6 ? s1 : block_hash?.slice(-6)

  return (
    <CenterFlex
      width="auto"
      height="auto"
      style={{
        gap: '5px'
      }}
    >
      <CenterFlex width="auto" height="auto">
        <CenterFlex height="24px" width="auto">
          <Text
            color="#333"
            fontSize="12px"
            fontWeight="500"
            onClick={() => {
              window._open(
                `https://tronscan.org/#/block/${block_num}`,
                '_blank'
              )
            }}
            style={{ cursor: 'pointer' }}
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
            {isShowDouble ? (
              <Text fontSize="12px" color="#333">
                (
                <Text as="span" color={blockColorMap[item?.ws_ds]}>
                  {t(item?.ws_ds)}
                </Text>
                、
                <Text as="span" color={blockColorMap[item?.ws_dx]}>
                  {t(item?.ws_dx)}
                </Text>
                )
              </Text>
            ) : (
              <Text fontSize="12px" color={blockColorMap[trend]}>
                ({t(trend)})
              </Text>
            )}
          </Text>
        </CenterFlex>
      </CenterFlex>
      {isShowDouble && onHistoryClick && (
        <CenterFlex
          width="auto"
          height="auto"
          onClick={onHistoryClick}
          style={{ cursor: 'pointer', marginLeft: 'auto' }}
        >
          <CenterFlex
            color="active"
            fontSize="12px"
            height="auto"
            width="auto"
            borderRadius="4px"
            bg="#e1f1ff"
            padding="0 8px"
          >
            {t('往期开奖')}
          </CenterFlex>
        </CenterFlex>
      )}
    </CenterFlex>
  )
}
export const LotteryBlock = ({
  pageState,
  address,
  lotteryBlockData,
  setLotteryClose,
  timeDiff,
  onHistoryClick,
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
      bg="#fff"
      padding="10px 10px 5px"
      style={{ position: 'relative' }}
    >
      {/* 红色指向箭头 */}
      <ArrowContainer>
        <DashedArrow />
        <ArrowHead />
      </ArrowContainer>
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
            {!pageState?.isFusionModel && (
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
            )}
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
      <LotteryResult
        item={item}
        trendField={trendField}
        isShowDouble={pageState?.isFusionModel}
        onHistoryClick={onHistoryClick}
      />
    </StartFlex>
  )
}

export const TransferLotteryBlock = ({
  pageState,
  address,
  lotteryBlockData,
  setLotteryClose,
  timeDiff,
  onHistoryClick,
  onTrendFieldChange,
  ...props
}) => {
  const { t } = useTranslation()
  const { blockSpace, trendField } = pageState
  const { data } = lotteryBlockData
  const item = data[0] || {}
  const { block_num, created } = item
  const nextDate =
    new Date(created).getTime() + timeDiff + blockSpace * 3 * 1000

  // TrendTypeTab 字段变化回调
  const handleFieldChange = useCallback(
    field => {
      lotteryBlockData.setNewResult(false)
    },
    [lotteryBlockData]
  )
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
            <CenterFlex height="60px" width="60px">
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
    <ColumnFlex
      height="100%"
      bg="#f6f9fe"
      padding="10px"
      borderRadius="8px"
      style={{
        gap: '10px',
        justifyContent: 'space-between'
      }}
    >
      {/* 已开奖区块 */}
      <CenterFlex
        flexDirection="column"
        height="100%"
        onClick={() => {
          window._open(`https://tronscan.org/#/block/${block_num}`, '_blank')
        }}
        style={{ cursor: 'pointer', gap: '5px' }}
      >
        <BetweenFlex
          width="auto"
          height="auto"
          style={{
            gap: '5px'
          }}
        >
          <Text color="#575e71" fontSize="14px" fontWeight="600">
            {t('已开奖区块')}
          </Text>
          <CenterFlex
            color="active"
            fontSize="12px"
            width="auto"
            height="20px"
            borderRadius="4px"
            bg="#e1f1ff"
            padding="0 8px"
          >
            {t('验证')}
          </CenterFlex>
        </BetweenFlex>
        <CenterFlex
          height="auto"
          width="auto"
          bg="#E7EBF9"
          borderRadius="8px"
          padding="6px"
        >
          {Number(block_num) > 0 && (
            <Countup
              name={`TransferLotteryPreBlockNum`}
              start={Number(block_num) - 99}
              end={Number(block_num)}
              Component={LotteryPreBlockNum}
              decimals={0}
              separator={''}
              duration={0}
            />
          )}
        </CenterFlex>
      </CenterFlex>

      {/* 向下虚线箭头 */}
      <CenterFlex width="100%" height="auto" flexDirection="column">
        <div
          style={{
            width: '2px',
            height: '20px',
            borderLeft: '2px dashed red',
            margin: '0 auto'
          }}
        />
        <div
          style={{
            width: 0,
            height: 0,
            borderLeft: '4px solid transparent',
            borderRight: '4px solid transparent',
            borderTop: '6px solid red',
            margin: '0 auto'
          }}
        />
      </CenterFlex>

      {/* 开奖结果 */}
      <LotteryResult
        item={item}
        trendField={trendField}
        isShowDouble={pageState?.isFusionModel}
        onHistoryClick={onHistoryClick}
      />

      {/* 倒计时 */}
      <CenterFlex width="100%" style={{ flex: 1, minHeight: '80px' }}>
        {CountdownBar}
      </CenterFlex>

      {/* 当前下注区块 */}
      <CenterFlex
        flexDirection="column"
        style={{
          gap: '5px'
        }}
      >
        <Text color="active" fontSize="14px" fontWeight="600">
          {t('下一开奖区块')}
        </Text>
        <CenterFlex bg="#e1f1ff" width="auto" borderRadius="8px" padding="6px">
          {Number(block_num) > 0 && (
            <Countup
              name={`TransferLotteryNextBlockNum`}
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
      <TrendTypeTab pageState={pageState} onFieldChange={handleFieldChange} />
    </ColumnFlex>
  )
}

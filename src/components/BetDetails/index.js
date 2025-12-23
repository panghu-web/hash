import React, { useCallback, useEffect, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { navigate, useLocation } from '@reach/router'
import {
  copyTextToClipboard,
  formatDateTime,
  formatMatchesMDTime,
  getBullPoints,
  renderLastNumberHighlight,
  renderNumberHighlight,
  gameResultblockhash,
  renderResultHighlight,
  renderLastNumberCountHighlight,
  verifyBlockHash,
  maskAccount,
  formatLotteryDesc,
  getBackgroundFromColor
} from 'utils'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  Img,
  Flex,
  ColumnCenterFlex,
  ColumnFlex,
  Button
} from 'components/El'
import {
  corlorMaps,
  STATUS_TEXT_COLORS,
  STATUS,
  resultColorMap,
  STATUS_TEXT as BASE_STATUS_TEXT,
  gamingResultStatusMap,
  THIRD_GAME_PLATFORM_MAP,
  FUSION_GAME_LIST
} from 'enum'
import MessageModel from 'components/MessageModel'
import { useDispatch, useSelector } from 'react-redux'
import { setVisible, setShowModal } from 'slices/ui'
import CurrencyIcon from 'components/CurrencyIcon'
import useRecentlyChaseDetails from 'hooks/useRecentlyChaseDetails'
import Loading from 'components/Loading'
import { NoData } from 'components/Filter'
import Icon from 'components/IconFont'
import { betLottery, getLottPeriods } from '../../slices/lottery'
import useSoundEffects from '../../hooks/useSoundEffects'
import CancelLotteryBetModal from 'components/CancelLotteryBetModal'
import { fetchBets, fetchWebBets } from 'slices/hash'

export const BetTypeMap = {
  transfer: '转账投注',
  web: '页面投注'
}

const betAreaList = [
  '幸运单双',
  '尾数单双',
  '一分彩尾数单双',
  '三分彩尾数单双',
  '五分彩尾数单双',
  '幸运庄闲',
  '尾数大小',
  '波场一分彩',
  '波场三分彩',
  '波场五分彩',
  '30秒尾数大小',
  '15秒尾数大小',
  '6秒尾数大小',
  '30秒尾数单双',
  '15秒尾数单双',
  '9秒尾数单双',
  '6秒尾数单双'
]

const _STATUS_TEXT = {
  ...STATUS,
  ...BASE_STATUS_TEXT,
  ...{
    1: '未开奖',
    2: '中奖',
    3: '和',
    4: '未中奖',
    5: '已撤单',
    7: '追单取消'
  }
}

export const BetCol = ({ value, ...props }) => {
  const valueFormatMap = {
    分别是字母数字: '闲'
  }
  const _value = valueFormatMap[value] || value
  return value ? (
    <CenterFlex
      fontSize="11px"
      color="white"
      width="18px"
      height="18px"
      lineHeight="18px"
      textAlign="center"
      borderRadius="50%"
      bg={corlorMaps[_value]}
      {...props}
    >
      {_value}
    </CenterFlex>
  ) : null
}
//哈希游戏中奖情况
export const BetResult = ({ item, isSimple = false }) => {
  const { t } = useTranslation()
  const { game_name } = item
  const resultText = _STATUS_TEXT[item.status]
  if (
    item?.status === 1 ||
    FUSION_GAME_LIST.some(g => g.game_name === game_name)
  ) {
    return (
      <StartFlex width="auto">
        <Text fontSize="14px" color={corlorMaps[item?.status]} ml="5px">
          {resultText}
        </Text>
      </StartFlex>
    )
  }
  if (betAreaList.includes(game_name) || isSimple) {
    return (
      <StartFlex width="auto">
        <Text fontSize="14px" color="#909fbb">
          {/* {t('结果')} */}
        </Text>
        <BetCol value={item?.trend} ml="5px" />
        <Text fontSize="14px" color={corlorMaps[item?.status]} ml="5px">
          {resultText}
        </Text>
      </StartFlex>
    )
  }
  if (game_name === '幸运哈希') {
    return (
      <StartFlex width="auto">
        <Text fontSize="14px" color={corlorMaps[item?.status]} ml="5px">
          {resultText}
        </Text>
      </StartFlex>
    )
  }
  if (game_name === '牛牛玩法' || game_name === '五张牛牛') {
    const platformPointStr = getBullPoints(item?.result?.platform)
    const userPointStr = getBullPoints(item?.result?.user)
    return (
      <StartFlex width="auto">
        <StartFlex width="auto">
          <Text color="#575e71" fontSize="14px">
            {t('庄')}:
          </Text>
          {platformPointStr === '没牛' ? (
            <>
              <Img
                src={require('assets/icons/mn.png')}
                width="18px"
                height="auto"
                ml="3px"
              />
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                textAlign="center"
                borderRadius="50%"
                ml="3px"
                bg={item?.result?.platform_max ? '#ff3636' : 'transparent'}
              >
                {item?.result?.platform_max}
              </CenterFlex>
            </>
          ) : (
            <>
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                textAlign="center"
                borderRadius="50%"
                ml="3px"
                bg={'#ff3636'}
              >
                {t(platformPointStr.charAt(0))}
              </CenterFlex>
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                textAlign="center"
                borderRadius="50%"
                ml="3px"
                bg={'#ff3636'}
              >
                {t(platformPointStr.charAt(1))}
              </CenterFlex>
            </>
          )}

          <Text color="#575e71" fontSize="14px" ml="10px">
            {t('闲')}:
          </Text>
          {userPointStr === '没牛' ? (
            <>
              <Img
                src={require('assets/icons/mn.png')}
                width="18px"
                height="auto"
                ml="3px"
              />
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                textAlign="center"
                borderRadius="50%"
                ml="3px"
                bg={item?.result?.user_max ? '#24b3a2' : 'transparent'}
              >
                {item?.result?.user_max}
              </CenterFlex>
            </>
          ) : (
            <>
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                textAlign="center"
                borderRadius="50%"
                ml="3px"
                bg={'#24b3a2'}
              >
                {t(userPointStr.charAt(0))}
              </CenterFlex>
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                textAlign="center"
                borderRadius="50%"
                ml="3px"
                bg={'#24b3a2'}
              >
                {t(userPointStr.charAt(1))}
              </CenterFlex>
            </>
          )}
        </StartFlex>
        <StartFlex height="18px" width="auto" ml="10px">
          <Text color="#575e71" fontSize="14px">
            {/* {t('结果')} */}
          </Text>
          {item?.trend === '和' && (
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              ml="3px"
              textAlign="center"
              borderRadius="50%"
              bg={STATUS_TEXT_COLORS['3']}
            >
              {item?.trend}
            </CenterFlex>
          )}
          {(item.status === 2 || item?.status === 4) && (
            <>
              <Text color="#575e71" fontSize="14px" ml="3px">
                {item.status === 2
                  ? '闲'
                  : item.status === 4
                  ? '庄'
                  : item?.trend}
              </Text>
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                ml="3px"
                textAlign="center"
                borderRadius="50%"
                bg={'#24b3a2'}
              >
                {t('赢')}
              </CenterFlex>
            </>
          )}
          <Text fontSize="14px" color={corlorMaps[item?.status]} ml="3px">
            {resultText}
          </Text>
        </StartFlex>
      </StartFlex>
    )
  }
  return null
}
const HashBlock = ({ item }) => {
  const { game_name } = item
  if (game_name === '幸运庄闲') {
    return (
      <Text fontSize="14px" color={'#575e71'}>
        {item?.block_hash?.slice(0, 4)}...
        <span
          dangerouslySetInnerHTML={{
            __html: renderNumberHighlight(
              gameResultblockhash(item) || '',
              corlorMaps[item?.status],
              '#575e71',
              'normal'
            )
          }}
        />
      </Text>
    )
  }
  if (game_name === '幸运单双') {
    return (
      <Text fontSize="14px" color={'#575e71'}>
        {item?.block_hash?.slice(0, 4)}...
        <span
          dangerouslySetInnerHTML={{
            __html: renderLastNumberCountHighlight(
              gameResultblockhash(item) || '',
              3,
              corlorMaps[item?.status],
              '#575e71',
              'normal'
            )
          }}
        />
      </Text>
    )
  }
  if (
    game_name === '尾数大小' ||
    game_name === '尾数单双' ||
    game_name === '一分彩尾数单双' ||
    game_name === '三分彩尾数单双' ||
    game_name === '五分彩尾数单双'
  ) {
    return (
      <Text fontSize="14px" color={'#575e71'}>
        {item?.block_hash?.slice(0, 4)}...
        <span
          dangerouslySetInnerHTML={{
            __html: renderLastNumberHighlight(
              gameResultblockhash(item),
              corlorMaps[item?.status],
              '#575e71',
              'normal'
            )
          }}
        />
      </Text>
    )
  }
  if (game_name === '牛牛玩法' || game_name === '五张牛牛') {
    return (
      <Text fontSize="14px" color={'#575e71'}>
        {item?.block_hash?.slice(0, 3)}...
        <span
          dangerouslySetInnerHTML={{
            __html: renderResultHighlight(
              gameResultblockhash(item),
              String(item?.result?.platform_str + item?.result?.user_str),
              corlorMaps[item?.status],
              '#575e71',
              'normal'
            )
          }}
        />
      </Text>
    )
  }
  if (game_name === '幸运哈希') {
    return (
      <Text fontSize="14px" color={'#575e71'}>
        {item?.block_hash?.slice(0, 4)}...
        {gameResultblockhash(item)?.slice(0, -item?.result?.result?.length)}
        <Text color={corlorMaps[item?.status]}>{item?.result?.result}</Text>
      </Text>
    )
  }
  return (
    <Text fontSize="14px" color={'#575e71'}>
      {item?.block_hash?.slice(0, 4)}...
      <span
        dangerouslySetInnerHTML={{
          __html: renderLastNumberHighlight(
            gameResultblockhash(item),
            corlorMaps[item?.status],
            '#575e71',
            'normal'
          )
        }}
      />
    </Text>
  )
}
//中奖情况
export const LottTrend = ({ item }) => {
  if (item.payout_amount > 0) {
    return (
      <CenterFlex
        bg={getBackgroundFromColor(resultColorMap[2])}
        borderRadius="8px"
        padding="2px 4px"
        width="auto"
        height="auto"
      >
        <Text fontSize="12px" color={resultColorMap[2]}>
          {_STATUS_TEXT[2]}
        </Text>
      </CenterFlex>
    )
  }
  return (
    <CenterFlex
      bg={getBackgroundFromColor(resultColorMap[item?.status])}
      borderRadius="8px"
      padding="2px 4px"
      width="auto"
      height="auto"
    >
      <Text fontSize="12px" color={resultColorMap[item?.status]}>
        {_STATUS_TEXT[item?.status]}
      </Text>
    </CenterFlex>
  )
}

//哈希游戏注单记录列表mobile/个人/团队/转账/网页投注
export const HashBetSimpleCom = ({ item, modelType, isTeam }) => {
  const { t } = useTranslation()
  const { hashGameMap } = useSelector(state => state.hash)
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  return (
    <StartFlex
      bg="#fff"
      mt="10px"
      padding="5px 10px"
      borderRadius="8px"
      flexDirection="column"
      style={{
        boxShadow: '0 0 12px 0 #cfdff0'
      }}
      onClick={() => {
        navigate(`/betDetails`, {
          state: { modelType, item, isTeam }
        })
      }}
    >
      {/* 注单号 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <StartFlex>
          <Text fontSize="14px" color="#6476a0">
            {t('注单号')}
          </Text>
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(item?.id)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text fontSize="14px" color="#575e71">
              {item?.id}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              ml="5px"
            />
          </StartFlex>
        </StartFlex>
        <Icon
          className={'icon-fanhui'}
          color="#6476a0"
          style={{
            fontSize: '12px',
            transform: 'rotate(180deg)',
            marginBottom: '8px'
          }}
        />
      </BetweenFlex>
      <BetweenFlex style={{ padding: '5px 0' }}>
        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          <Text fontSize="14px" color="#575e71">
            {maskAccount(item?.username)}
          </Text>
          <Text fontSize="14px" color="#AAB7CF">
            {formatMatchesMDTime(item?.created)}
          </Text>
        </BetweenFlex>

        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          <Text fontSize="14px" color="#575e71">
            {t(hashGameMap?.[item?.game_name]?.alias || item?.game_name)}
          </Text>
          <Text fontSize="14px" color="#AAB7CF">
            {t(BetTypeMap[modelType])}
          </Text>
        </BetweenFlex>

        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          {rValue > 0 ? (
            <Text fontSize="14px" color={resultColorMap[item.status]}>
              +{rValue}
            </Text>
          ) : (
            <BetResult item={item} isSimple={true} />
          )}

          <Text fontSize="14px" color="#AAB7CF">
            {item?.bet_amount}
          </Text>
        </BetweenFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
//哈希游戏注单详情mobile/个人/团队/转账/网页投注
export const BetDetailsCom = ({ item, modelType, isTeam, extraStyle = {}, fetchData }) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const betType = t(BetTypeMap[modelType])
  const hasBetArea = betAreaList.includes(item?.game_name)
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  const { hashGameMap } = useSelector(state => state.hash)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const handleToVerifyHash = value => {
    verifyBlockHash(
      value,
      hashGameMap[item.game_name] || lotteryGamesMap[item.game_name]
    )
  }
  return (
    <ColumnFlex>
      <StartFlex
        style={{
          ...extraStyle
        }}
      >
        <StartFlex
          bg="#fff"
          mt="10px"
          borderRadius="8px"
          flexDirection="column"
          padding="5px 10px"
          style={{
            boxShadow: '0 0 12px 0 #cfdff0'
          }}
        >
          {/* 注单编号 */}
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('注单编号')}
            </Text>
            <StartFlex
              width="auto"
              onClick={() => {
                copyTextToClipboard(item?.id)
                Toast.success('复制成功', 1.5)
              }}
            >
              <Text fontSize="14px" color="#575e71">
                {item?.id}
              </Text>
              <Img
                src={require('assets/agent/copy.png')}
                width="12px"
                height="auto"
                ml="5px"
              />
            </StartFlex>
          </BetweenFlex>
          {/* 参与游戏 */}
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('参与游戏')}
            </Text>
            <StartFlex width="auto">
              <Text fontSize="14px" color="#575e71">
                {t(hashGameMap?.[item?.game_name]?.alias || item?.game_name)}
              </Text>
            </StartFlex>
          </BetweenFlex>
          {/* 下注类型 */}
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('下注类型')}
            </Text>
            <StartFlex width="auto">
              <Text fontSize="14px" color="#575e71">
                {betType}
              </Text>
            </StartFlex>
          </BetweenFlex>
          {/* 下注区域 */}
          {hasBetArea && (
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注区域')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <BetCol value={item?.result?.user_bet} />
              </StartFlex>
            </BetweenFlex>
          )}
          {/* 中奖情况 */}
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('中奖情况')}
            </Text>
            <BetResult item={item} />
          </BetweenFlex>
          {/* 下注金额 */}
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('下注金额')}
            </Text>
            <StartFlex width="auto">
              <Text fontSize="14px" color="active" fontWeight="500">
                {item?.bet_amount}
              </Text>
              <CurrencyIcon
                type={item.currency}
                width="14px"
                height="auto"
                ml="5px"
              />
            </StartFlex>
          </BetweenFlex>
          {/* 返还金额 */}
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('返还金额')}
            </Text>
            <StartFlex width="auto">
              <Text
                fontSize="14px"
                fontWeight="500"
                color={rValue >= 0 ? '#24b3a2' : '#ff3636'}
              >
                {rValue}
              </Text>
              <CurrencyIcon
                type={item.currency}
                width="14px"
                height="auto"
                ml="5px"
              />
            </StartFlex>
          </BetweenFlex>
          {/* 交易哈希 */}
          {modelType === 'transfer' && (
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('交易哈希')}
              </Text>
              <StartFlex width="auto">
                <StartFlex
                  width="auto"
                  onClick={() => {
                    copyTextToClipboard(item?.bill_no)
                    Toast.success('复制成功', 1.5)
                  }}
                >
                  <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                    {item?.bill_no?.replace(/^(.{4}).+(.{4})$/, '$1......$2')}
                  </Text>
                  <Img
                    src={require('assets/agent/copy.png')}
                    width="12px"
                    height="auto"
                    ml="10px"
                  />
                </StartFlex>
                <CenterFlex
                  ml="10px"
                  width="68px"
                  height="24px"
                  borderRadius="3px"
                  bg="#e1f1ff"
                  color="active"
                  fontSize="12px"
                  onClick={() => handleToVerifyHash(item?.bill_no)}
                >
                  {t('点击验证')}
                </CenterFlex>
              </StartFlex>
            </BetweenFlex>
          )}
          {/* 开奖区块 */}
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('开奖区块')}
            </Text>
            <StartFlex
              width="auto"
              onClick={() => {
                copyTextToClipboard(item?.block_num)
                Toast.success('复制成功', 1.5)
              }}
            >
              <Text fontSize="14px" color={'#575e71'}>
                {item?.block_num}
              </Text>
              <Img
                src={require('assets/agent/copy.png')}
                width="12px"
                height="auto"
                ml="10px"
              />
            </StartFlex>
          </BetweenFlex>
          {/* 区块哈希 */}
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('区块哈希')}
            </Text>
            <StartFlex width="auto">
              <StartFlex
                width="auto"
                onClick={() => {
                  copyTextToClipboard(item?.block_hash)
                  Toast.success('复制成功', 1.5)
                }}
              >
                <HashBlock item={item} />
                <Img
                  src={require('assets/agent/copy.png')}
                  width="12px"
                  height="auto"
                  ml="10px"
                />
              </StartFlex>
              <CenterFlex
                ml="10px"
                width="68px"
                height="24px"
                borderRadius="3px"
                bg="#e1f1ff"
                color="active"
                fontSize="12px"
                onClick={() => {
                  handleToVerifyHash(item?.block_num)
                }}
              >
                {t('点击验证')}
              </CenterFlex>
            </StartFlex>
          </BetweenFlex>
          {/* 下注时间 */}
          <BetweenFlex height="36px">
            <Text fontSize="14px" color="#6476a0">
              {t('下注时间')}
            </Text>
            <StartFlex width="auto">
              <Text fontSize="14px" color="#575e71">
                {formatDateTime(item?.created)}
              </Text>
            </StartFlex>
          </BetweenFlex>
          {item?.status === 1 && !isTeam ? (
            <Button
              bg="active"
              height="36px"
              borderRadius="8px"
              width="100%"
              onClick={e => {
                dispatch(
                  setShowModal({
                    type: 'CancelLotteryBetModal',
                    extra: { item, fetchData }
                  })
                )
                e.stopPropagation()
              }}
            >
              <Text color="#fff">{t('撤单')}</Text>
            </Button>
          ) : null}
        </StartFlex>
      </StartFlex>
    </ColumnFlex>
  )
}
//娱乐游戏注单记录列表mobile/个人/团队/转账/网页投注
export const GamingBetSimpleCom = ({ item, modelType, isTeam }) => {
  const { t } = useTranslation()
  return (
    <StartFlex
      bg="#fff"
      mt="10px"
      padding="5px 10px"
      borderRadius="8px"
      flexDirection="column"
      style={{
        boxShadow: '0 0 12px 0 #cfdff0'
      }}
      onClick={() => {
        navigate(`/user/gamingRecordDetail`, {
          state: { modelType, item, isTeam }
        })
      }}
    >
      {/* 注单号 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <StartFlex>
          <Text fontSize="14px" color="#6476a0">
            {t('注单号')}
          </Text>
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(item?.id)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text fontSize="14px" color="#575e71">
              {item?.id}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              ml="5px"
            />
          </StartFlex>
        </StartFlex>
        <Icon
          className={'icon-fanhui'}
          color="#6476a0"
          style={{
            fontSize: '12px',
            transform: 'rotate(180deg)',
            marginBottom: '8px'
          }}
        />
      </BetweenFlex>
      <BetweenFlex style={{ padding: '5px 0' }}>
        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          <Text fontSize="14px" color="#575e71">
            {maskAccount(item?.username)}
          </Text>
          <Text fontSize="14px" color="#AAB7CF">
            {formatMatchesMDTime(item?.created)}
          </Text>
        </BetweenFlex>

        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          <Text fontSize="14px" color="#575e71">
            {t(THIRD_GAME_PLATFORM_MAP[item?.platform] || item?.platform)}
          </Text>
          <Text fontSize="14px" color="#AAB7CF">
            {t(item?.game_name)}
          </Text>
        </BetweenFlex>

        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          {item?.status === 2 ? (
            <Text fontSize="14px" color={resultColorMap[item?.status]}>
              +{item?.payout_amount}
            </Text>
          ) : (
            <Text fontSize="14px" color={resultColorMap[item?.status]}>
              {t(gamingResultStatusMap[item?.status])}
            </Text>
          )}

          <Text fontSize="14px" color="#AAB7CF">
            {item?.bet_amount}
          </Text>
        </BetweenFlex>
      </BetweenFlex>
    </StartFlex>
  )
}
//娱乐游戏注单详 情mobile/个人/团队 desktop 娱乐游戏弹窗详情
export const GamingRecordDetailCom = ({
  item,
  modelType,
  isTeam,
  extraStyle = {}
}) => {
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  return (
    <StartFlex
      style={{
        ...extraStyle
      }}
    >
      <StartFlex
        bg="#fff"
        mt="10px"
        padding="5px 10px"
        borderRadius="8px"
        flexDirection="column"
        style={{
          boxShadow: '0 0 12px 0 #cfdff0'
        }}
      >
        {/* 注单编号 */}
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('注单编号')}
          </Text>
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(item?.id)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text fontSize="14px" color="#575e71">
              {item?.id}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              ml="5px"
            />
          </StartFlex>
        </BetweenFlex>
        {/* 账号 */}
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('账号')}
          </Text>
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(item?.username)
              Toast.success('复制成功', 1.5)
            }}
          >
            <Text fontSize="14px" color="#575e71">
              {maskAccount(item?.username)}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
              ml="5px"
            />
          </StartFlex>
        </BetweenFlex>
        {/* 参与平台 */}
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('参与平台')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="14px" color="#575e71">
              {t(THIRD_GAME_PLATFORM_MAP[item?.platform])}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 参与游戏 */}
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('参与游戏')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="14px" color="#575e71">
              {t(item?.game_name)}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 下注类型 */}
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('下注类型')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="14px" color="#575e71">
              {t('网页投注')}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 注单状态 */}
        {/* 赔率 */}
        {Boolean(item?.odds) && (
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('赔率')}
            </Text>
            <StartFlex width="auto">
              <Text fontSize="14px" color="#575e71" fontWeight="500">
                {item?.odds}
              </Text>
            </StartFlex>
          </BetweenFlex>
        )}
        {/* 有效投注额 */}
        {Boolean(item?.valid_flow) && (
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0">
              {t('有效投注额')}
            </Text>
            <StartFlex width="auto">
              <Text fontSize="14px" color="active" fontWeight="500">
                {item?.valid_flow}
              </Text>
              <CurrencyIcon
                type={item.currency}
                width="14px"
                height="auto"
                ml="5px"
              />
            </StartFlex>
          </BetweenFlex>
        )}
        {/* 游戏结果 */}
        {Boolean(item?.game_result) && (
          <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
            <Text fontSize="14px" color="#6476a0" width="auto">
              {t('游戏结果')}
            </Text>
            <StartFlex
              width="auto"
              onClick={() => {
                copyTextToClipboard(item?.game_result)
                Toast.success('复制成功', 1.5)
              }}
            >
              <Text
                fontSize="14px"
                fontWeight="500"
                color={'#575e71'}
                alt={item?.game_result}
              >
                {item?.game_result?.replace(/^(.{8}).+(.{8})$/, '$1......$2')}
              </Text>
              <Img
                src={require('assets/agent/copy.png')}
                width="12px"
                height="auto"
                ml="10px"
              />
            </StartFlex>
          </BetweenFlex>
        )}
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('注单状态')}
          </Text>
          <StartFlex width="auto">
            <Text
              fontSize="14px"
              fontWeight="500"
              color={resultColorMap[item?.status]}
            >
              {gamingResultStatusMap[item?.status]}
            </Text>
          </StartFlex>
        </BetweenFlex>
        {/* 下注金额 */}
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('下注金额')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="14px" color="active" fontWeight="500">
              {item?.bet_amount}
            </Text>
            <CurrencyIcon
              type={item.currency}
              width="14px"
              height="auto"
              ml="5px"
            />
          </StartFlex>
        </BetweenFlex>
        {/* 派彩金额 */}
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('派彩金额')}
          </Text>
          <StartFlex width="auto">
            <Text
              fontSize="14px"
              fontWeight="500"
              color={rValue >= 0 ? '#24b3a2' : '#ff3636'}
            >
              {rValue}
            </Text>
            <CurrencyIcon
              type={item.currency}
              width="14px"
              height="auto"
              ml="5px"
            />
          </StartFlex>
        </BetweenFlex>
        {/* 下注时间 */}
        <BetweenFlex height="36px">
          <Text fontSize="14px" color="#6476a0">
            {t('下注时间')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="14px" color="#575e71">
              {formatDateTime(item?.created)}
            </Text>
          </StartFlex>
        </BetweenFlex>
      </StartFlex>
    </StartFlex>
  )
}
// 彩票游戏注单记录列表 mobile/个人/团队
export const BetLotteryDetailsCom = ({
  item,
  modelType,
  onBetting,
  fetchData,
  isTeam = false
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const {
    isBetLotteryLoading,
    ruleMap,
    lotteryGamesIdMap,
    lotteryGamesMap
  } = useSelector(state => state.lottery)
  const data = lotteryGamesIdMap[item?.game_id] || {}
  const _ruleMap = ruleMap[data?.group_rule]
  const { playSound } = useSoundEffects()
  const handleSubmit = item => {
    if (isBetLotteryLoading) return
    dispatch(
      betLottery({
        bet_contents: [
          {
            amount_unit: item.bet_content.bet_content?.amount_unit,
            bet_amount: item.bet_content.bet_content?.bet_amount,
            bet_content: item.bet_content.bet_content?.bet_content,
            bets_nums: item.bet_content.bet_content?.bets_nums,
            multiple: item.bet_content.bet_content?.multiple,
            rule_id:
              _ruleMap[item?.bet_content?.bet_content?.rule_full_name]?.id,
            solo: item.bet_content.bet_content?.solo
          }
        ],
        game_id: item?.game_id,
        currency: Number(item.currency),
        bet_multiple: [
          {
            bet_amount: item?.bet_amount,
            multiple: item?.bet_content?.bet_multiple?.multiple
          }
        ]
      })
    )
      .then(res => {
        playSound('bet')
        Toast.success('下注成功', 2)
        setTimeout(() => {
          fetchData && fetchData('refresh')
        }, 50)
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }
  return (
    <StartFlex
      bg="#fff"
      mt="10px"
      padding="5px 10px"
      borderRadius="8px"
      flexDirection="column"
      style={{
        boxShadow: '0 0 12px 0 #cfdff0'
      }}
      onClick={() => {
        navigate(`/user/betRecordDetail`, {
          state: { modelType, item, isTeam }
        })
      }}
    >
      {/* 期号 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <StartFlex>
          <Text fontSize="14px" color="#6476a0">
            {t('期号')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="14px" color="#575e71">
              {item?.periods?.slice?.(-10)}
            </Text>
          </StartFlex>
          {item?.status === 1 && !isTeam ? (
            <CenterFlex
              width="34px"
              height="22px"
              borderRadius="4px"
              bg="#e1f1ff"
              color="active"
              fontSize="12px"
              ml="5px"
              onClick={e => {
                dispatch(
                  setShowModal({
                    type: 'CancelLotteryBetModal',
                    extra: { item }
                  })
                )
                e.stopPropagation()
              }}
            >
              {t('撤单')}
            </CenterFlex>
          ) : (
            <CenterFlex
              width={!isTeam ? '60px' : '36px'}
              height="22px"
              borderRadius="6px"
              bg="#e1f1ff"
              color="active"
              fontSize="12px"
              ml="5px"
              onClick={e => {
                dispatch(
                  setShowModal({
                    type: 'Message',
                    extra: {
                      maxWidth: '500px',
                      message: `您是否要再来一注？`,
                      onConfirm: () => {
                        handleSubmit(item)
                      },
                      onCancel: () => {}
                    }
                  })
                )
                e.stopPropagation()
              }}
            >
              {!isTeam ? t('再次投注') : t('跟注')}
            </CenterFlex>
          )}
        </StartFlex>
        <Icon
          className={'icon-fanhui'}
          color="#6476a0"
          style={{
            fontSize: '12px',
            transform: 'rotate(180deg)',
            marginBottom: '8px'
          }}
        />
      </BetweenFlex>
      <BetweenFlex style={{ padding: '5px 0' }}>
        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          <Text fontSize="14px" color="#575e71">
            {maskAccount(item?.username)}
          </Text>
          <Text fontSize="14px" color="#575e71">
            {formatMatchesMDTime(item?.created)}
          </Text>
        </BetweenFlex>

        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          <Text fontSize="14px" color="#575e71">
            {t(lotteryGamesMap?.[item?.game_name]?.alias || item?.game_name)}
          </Text>
          <Text fontSize="14px" color="#575e71">
            {t(item?.bet_content?.bet_content?.rule_full_name)}
          </Text>
        </BetweenFlex>

        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          {item?.payout_amount > 0 ? (
            <Text fontSize="14px" color={resultColorMap[2]}>
              +{item?.payout_amount}
            </Text>
          ) : (
            <LottTrend item={item} />
          )}
          <Text fontSize="14px" color="#575e71">
            {item?.bet_amount}
          </Text>
        </BetweenFlex>
      </BetweenFlex>
      {item?.status === 16 && (
        <BetweenFlex flexDirection={'column'} style={{ gap: '5px' }}>
          <Text fontSize="11px" color="#aab7cf">
            注单因以太坊问题取消，已退还扣除派彩后的下注金额
          </Text>
        </BetweenFlex>
      )}
    </StartFlex>
  )
}
//pc端彩票投注详情弹窗内容
export const DesktopLottsDetails = ({ item, handleCancel }) => {
  const { t } = useTranslation()
  const rValue = item?.payout_amount
  const { hashGameMap } = useSelector(state => state.hash)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const handleToVerifyHash = value => {
    verifyBlockHash(
      value,
      hashGameMap[item.game_name] || lotteryGamesMap[item.game_name]
    )
  }
  const { lottery_numbers, winning_note_number } = formatLotteryDesc(item)
  return (
    <div
      style={{
        boxSizing: 'border-box',
        width: '100%',
        maxHeight: '80vh',
        overflowY: 'auto'
      }}
    >
      <Flex flexDirection="column" padding="10px">
        <Flex
          boxShadow="0 0 12px 0 #cfdff0"
          flexDirection="column"
          padding="10px"
          borderRadius="10px"
        >
          <BetweenFlex height="auto" flexWrap="wrap">
            {/* 注单编号 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('注单编号')}
              </Text>
              <StartFlex
                width="auto"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  copyTextToClipboard(item?.id)
                  Toast.success('复制成功', 1.5)
                }}
              >
                <Text fontSize="14px" color="#575e71">
                  {item?.id}
                </Text>
                <Img
                  src={require('assets/agent/copy.png')}
                  width="12px"
                  height="auto"
                  ml="5px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 期号 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('期号')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71" width="48%">
                  {item?.periods?.slice?.(-10)}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 参与游戏 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('参与游戏')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {t(
                    t(
                      lotteryGamesMap?.[item?.game_name]?.alias ||
                        item?.game_name
                    )
                  )}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注类型 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注类型')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  页面投注
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注区域 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注区域')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="#575e71">
                  {t(item?.bet_content?.bet_content?.rule_full_name)}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 模式 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('模式')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="active">
                  {item?.bet_content?.mode}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 中奖情况 */}
            <BetweenFlex
              minHeight="36px"
              height="auto"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('中奖情况')}
              </Text>
              <StartFlex
                width="auto"
                maxWidth="75%"
                justifyContent="flex-end"
                flexWrap="wrap"
              >
                <Text fontSize="14px" color="#575e71">
                  {lottery_numbers ? `开奖号码：${lottery_numbers}` : ''}
                  &nbsp;
                  <LottTrend item={item} />
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 中奖注数 */}
            <BetweenFlex
              minHeight="36px"
              height="auto"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('中奖注数')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="active">
                  {winning_note_number ? `${winning_note_number}注` : ''}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注注数 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注注数')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="active">
                  {item?.bet_content?.bet_content?.bets_nums}
                  {t('注')}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注倍数 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注倍数')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="active">
                  {item?.bet_content?.bet_content?.multiple}
                  {t('倍')}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注金额 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注金额')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="active" fontWeight="500">
                  {item?.bet_amount}
                </Text>
                <CurrencyIcon
                  type={item.currency}
                  width="14px"
                  height="auto"
                  ml="5px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 返还金额 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('返还金额')}
              </Text>
              <StartFlex width="auto">
                <Text
                  fontSize="14px"
                  fontWeight="500"
                  color={rValue >= 0 ? '#24b3a2' : '#ff3636'}
                >
                  {rValue}
                </Text>
                <CurrencyIcon
                  type={item.currency}
                  width="14px"
                  height="auto"
                  ml="5px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 开奖区块 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('开奖区块')}
              </Text>
              <StartFlex
                width="auto"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  copyTextToClipboard(item?.block_num)
                  Toast.success('复制成功', 1.5)
                }}
              >
                <Text fontSize="14px" color={'#575e71'}>
                  {item?.block_num}
                </Text>
                <Img
                  src={require('assets/agent/copy.png')}
                  width="12px"
                  height="auto"
                  ml="10px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 区块哈希 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('区块哈希')}
              </Text>
              <StartFlex width="auto">
                <StartFlex
                  width="auto"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    copyTextToClipboard(item?.block_hash)
                    Toast.success('复制成功', 1.5)
                  }}
                >
                  <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                    {item?.block_hash?.replace(
                      /^(.{3}).+(.{8})$/,
                      '$1......$2'
                    ) || '...'}
                  </Text>
                  <Img
                    src={require('assets/agent/copy.png')}
                    width="12px"
                    height="auto"
                    ml="10px"
                  />
                </StartFlex>
                <CenterFlex
                  ml="10px"
                  width="68px"
                  height="24px"
                  borderRadius="3px"
                  bg="#e1f1ff"
                  color="active"
                  style={{ cursor: 'pointer' }}
                  fontSize="12px"
                  onClick={() => {
                    handleToVerifyHash(item?.block_num)
                  }}
                >
                  {t('点击验证')}
                </CenterFlex>
              </StartFlex>
            </BetweenFlex>
            {/* 下注时间 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注时间')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {formatDateTime(item?.created)}
                </Text>
              </StartFlex>
            </BetweenFlex>
          </BetweenFlex>
          <StartFlex height="34px">
            <Text fontSize="14px" color="#6476a0">
              {t('投注号码')}
            </Text>
          </StartFlex>
          <Flex
            style={{
              height: '70px',
              padding: '10px',
              fontSize: '14px',
              fontWeight: 'bold',
              borderRadius: '10px',
              color: '#6476a0',
              wordBreak: 'break-all',
              border: '1px solid #E7EAF9',
              overflowX: 'hidden',
              overflowY: 'auto'
            }}
          >
            {item?.bet_content?.bet_content?.bet_content}
          </Flex>
        </Flex>
        {item?.status === 1 && Boolean(handleCancel) && (
          <CenterFlex
            width="336px"
            height="34px"
            bg="active"
            borderRadius="8px"
            color="#fff"
            fontSize="14px"
            margin="20px auto 0"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              handleCancel && handleCancel(item)
            }}
          >
            撤单
          </CenterFlex>
        )}
      </Flex>
    </div>
  )
}
//h5端彩票投注详情弹窗内容
export const MobileLottsDetails = ({ item, handleCancel }) => {
  const { t } = useTranslation()
  const rValue = item?.payout_amount
  const { hashGameMap } = useSelector(state => state.hash)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const handleToVerifyHash = value => {
    verifyBlockHash(
      value,
      hashGameMap[item.game_name] || lotteryGamesMap[item.game_name]
    )
  }
  const { lottery_numbers, winning_note_number } = formatLotteryDesc(item)
  return (
    <div
      style={{
        boxSizing: 'border-box',
        width: '100%',
        maxHeight: '80vh',
        overflowY: 'auto'
      }}
    >
      <Flex flexDirection="column">
        <Flex flexDirection="column" padding="10px" borderRadius="10px">
          <ColumnFlex height="auto" flexWrap="wrap">
            {/* 注单编号 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('注单编号')}
              </Text>
              <StartFlex
                width="auto"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  copyTextToClipboard(item?.id)
                  Toast.success('复制成功', 1.5)
                }}
              >
                <Text fontSize="14px" color="#575e71">
                  {item?.id}
                </Text>
                <Img
                  src={require('assets/agent/copy.png')}
                  width="12px"
                  height="auto"
                  ml="5px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 期号 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('期号')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71" width="48%">
                  {item?.periods?.slice?.(-10)}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 参与游戏 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('参与游戏')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {t(
                    t(
                      lotteryGamesMap?.[item?.game_name]?.alias ||
                        item?.game_name
                    )
                  )}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注类型 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注类型')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  页面投注
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注区域 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注区域')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="#575e71">
                  {t(item?.bet_content?.bet_content?.rule_full_name)}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 模式 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('模式')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="active">
                  {item?.bet_content?.mode}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 中奖情况 */}
            <BetweenFlex
              minHeight="36px"
              height="auto"
              borderBottom="1px solid #e7ebf9"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('中奖情况')}
              </Text>
              <CenterFlex width="auto" fontSize="14px" color="#575e71">
                {lottery_numbers ? `开奖号码：${lottery_numbers}` : ''}
                &nbsp;
                <LottTrend item={item} />
              </CenterFlex>
            </BetweenFlex>
            {/* 中奖注数 */}
            <BetweenFlex
              minHeight="36px"
              height="auto"
              borderBottom="1px solid #e7ebf9"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('中奖注数')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="active">
                  {winning_note_number ? `${winning_note_number}注` : ''}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注注数 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注注数')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="active">
                  {item?.bet_content?.bet_content?.bets_nums}
                  {t('注')}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注倍数 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注倍数')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="active">
                  {item?.bet_content?.bet_content?.multiple}
                  {t('倍')}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注金额 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注金额')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="active" fontWeight="500">
                  {item?.bet_amount}
                </Text>
                <CurrencyIcon
                  type={item.currency}
                  width="14px"
                  height="auto"
                  ml="5px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 返还金额 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('返还金额')}
              </Text>
              <StartFlex width="auto">
                <Text
                  fontSize="14px"
                  fontWeight="500"
                  color={rValue >= 0 ? '#24b3a2' : '#ff3636'}
                >
                  {rValue}
                </Text>
                <CurrencyIcon
                  type={item.currency}
                  width="14px"
                  height="auto"
                  ml="5px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 开奖区块 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('开奖区块')}
              </Text>
              <StartFlex
                width="auto"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  copyTextToClipboard(item?.block_num)
                  Toast.success('复制成功', 1.5)
                }}
              >
                <Text fontSize="14px" color={'#575e71'}>
                  {item?.block_num}
                </Text>
                <Img
                  src={require('assets/agent/copy.png')}
                  width="12px"
                  height="auto"
                  ml="10px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 区块哈希 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('区块哈希')}
              </Text>
              <StartFlex width="auto">
                <StartFlex
                  width="auto"
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    copyTextToClipboard(item?.block_hash)
                    Toast.success('复制成功', 1.5)
                  }}
                >
                  <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                    {item?.block_hash?.replace(
                      /^(.{3}).+(.{8})$/,
                      '$1......$2'
                    ) || '...'}
                  </Text>
                  <Img
                    src={require('assets/agent/copy.png')}
                    width="12px"
                    height="auto"
                    ml="10px"
                  />
                </StartFlex>
                <CenterFlex
                  ml="10px"
                  width="68px"
                  height="24px"
                  borderRadius="3px"
                  bg="#e1f1ff"
                  color="active"
                  style={{ cursor: 'pointer' }}
                  fontSize="12px"
                  onClick={() => {
                    handleToVerifyHash(item?.block_num)
                  }}
                >
                  {t('点击验证')}
                </CenterFlex>
              </StartFlex>
            </BetweenFlex>
            {/* 下注时间 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注时间')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {formatDateTime(item?.created)}
                </Text>
              </StartFlex>
            </BetweenFlex>
          </ColumnFlex>
          <StartFlex height="34px">
            <Text fontSize="14px" color="#6476a0">
              {t('投注号码')}
            </Text>
          </StartFlex>
          <Flex
            style={{
              height: '70px',
              padding: '10px',
              fontSize: '14px',
              fontWeight: 'bold',
              borderRadius: '10px',
              color: '#6476a0',
              wordBreak: 'break-all',
              border: '1px solid #E7EAF9',
              overflowX: 'hidden',
              overflowY: 'auto'
            }}
          >
            {item?.bet_content?.bet_content?.bet_content}
          </Flex>
        </Flex>
        {item?.status === 1 && Boolean(handleCancel) && (
          <CenterFlex
            width="336px"
            height="34px"
            bg="active"
            borderRadius="8px"
            color="#fff"
            fontSize="14px"
            margin="20px auto 0"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              handleCancel && handleCancel(item)
            }}
          >
            撤单
          </CenterFlex>
        )}
      </Flex>
    </div>
  )
}
// h5端彩票追号详情弹窗内容
export const MobileChaseDetails = ({ item, handleCancel, isTeam = false }) => {
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const { t } = useTranslation()
  const {
    loading,
    list,
    cancelList,
    cancelAmount,
    doneAmount,
    remainingList,
    columns
  } = useRecentlyChaseDetails({
    item,
    isTeam
  })
  return (
    <div
      style={{
        boxSizing: 'border-box',
        width: '100%',
        maxHeight: '80vh',
        overflowY: 'auto'
      }}
    >
      <Flex flexDirection="column">
        <Flex flexDirection="column" padding="10px" borderRadius="10px">
          <BetweenFlex height="auto" flexWrap="wrap">
            {/* 注单编号 */}
            <BetweenFlex height="32px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('注单编号')}
              </Text>
              <StartFlex
                width="auto"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  copyTextToClipboard(item?.id)
                  Toast.success('复制成功', 1.5)
                }}
              >
                <Text fontSize="14px" color="#575e71">
                  {item?.id}
                </Text>
                <Img
                  src={require('assets/agent/copy.png')}
                  width="12px"
                  height="auto"
                  ml="5px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 参与游戏 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('参与游戏')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {t(
                    lotteryGamesMap?.[item?.game_name]?.alias || item?.game_name
                  )}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注类型 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注类型')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  页面投注
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注区域 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注区域')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="#575e71">
                  {t(item?.rule_full_name)}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 中奖情况 */}
            <BetweenFlex
              minHeight="36px"
              height="36px"
              borderBottom="1px solid #e7ebf9"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('中奖情况')}
              </Text>
              <StartFlex width="auto" maxWidth="75%" justifyContent="flex-end">
                {item?.is_running ? (
                  <Text fontSize="14px" color="#575e71" ml="5px">
                    进行中
                  </Text>
                ) : (
                  <Text fontSize="14px" color="#6476a0" ml="5px">
                    已结束
                  </Text>
                )}
              </StartFlex>
            </BetweenFlex>
            {/* 完成金额 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('完成金额')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <CurrencyIcon type={item?.currency} width="14px" mr="5px" />
                <Text fontSize="14px" color="#575e71">
                  {doneAmount}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 取消期数 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('取消期数')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="#575e71">
                  {cancelList.length}
                </Text>
              </StartFlex>
            </BetweenFlex>

            {/* 取消金额 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('取消金额')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <CurrencyIcon type={item?.currency} width="14px" mr="5px" />
                <Text fontSize="14px" color="#575e71">
                  {cancelAmount}
                </Text>
              </StartFlex>
            </BetweenFlex>

            {/* 剩余期数 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('剩余期数')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71" fontWeight="500">
                  {remainingList.length}
                </Text>
              </StartFlex>
            </BetweenFlex>

            {/* 追号总金额 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('追号总金额')}
              </Text>
              <StartFlex width="auto">
                <CurrencyIcon type={item?.currency} width="14px" mr="5px" />
                <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                  {item?.bet_amount}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 返还金额 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('返还金额')}
              </Text>
              <StartFlex width="auto">
                <CurrencyIcon type={item?.currency} width="14px" mr="5px" />
                <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                  {item?.payout_amount}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 中奖终止 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('中奖终止')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                  {item?.win_auto_stop ? '是' : '否'}
                </Text>
              </StartFlex>
            </BetweenFlex>

            {/* 下注时间 */}
            <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
              <Text fontSize="14px" color="#6476a0">
                {t('下注时间')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {formatDateTime(item?.created)}
                </Text>
              </StartFlex>
            </BetweenFlex>
          </BetweenFlex>
          <StartFlex height="34px">
            <Text fontSize="14px" color="#6476a0">
              {t('投注号码')}
            </Text>
          </StartFlex>
          <Flex
            style={{
              height: '70px',
              padding: '10px',
              fontSize: '14px',
              fontWeight: 'bold',
              borderRadius: '10px',
              color: '#6476a0',
              wordBreak: 'break-all',
              border: '1px solid #E7EAF9',
              overflowX: 'hidden',
              overflowY: 'auto'
            }}
          >
            {item?.bet_content}
          </Flex>
          <BetweenFlex height="40px" borderBottom="1px dashed #e7ebf9">
            {columns.map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width={s.width}
                  fontSize="12px"
                  color="#575e71"
                >
                  {s.label}
                </CenterFlex>
              )
            })}
          </BetweenFlex>
          <div
            style={{
              height: '120px',
              width: '100%',
              overflow: 'auto',
              boxSizing: 'border-box',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <div
              style={{
                minWidth: '400px',
                width: '100%'
              }}
            >
              {list.length ? (
                list.map((item, index) => {
                  return (
                    <BetweenFlex key={index} minHeight="30px" height="auto">
                      {columns.map((s, i) => {
                        const { width, field, render } = s
                        return (
                          <CenterFlex key={i} width={width}>
                            {render ? (
                              render({
                                row: item,
                                index,
                                option: s
                              })
                            ) : (
                              <Text
                                color="#6476a0"
                                fontSize="16px"
                                lineHeight="20px"
                                textAlign="center"
                                style={{ wordBreak: 'break-all' }}
                              >
                                {item[field]}
                              </Text>
                            )}
                          </CenterFlex>
                        )
                      })}
                    </BetweenFlex>
                  )
                })
              ) : loading ? (
                <Loading color="#4080FF" />
              ) : (
                <NoData />
              )}
            </div>
          </div>
        </Flex>
        {item?.is_running && Boolean(handleCancel) && (
          <CenterFlex
            width="336px"
            height="34px"
            bg="active"
            borderRadius="8px"
            color="#fff"
            fontSize="14px"
            margin="20px auto 0"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              handleCancel && handleCancel(item)
            }}
          >
            撤单
          </CenterFlex>
        )}
      </Flex>
    </div>
  )
}

//pc端彩票追号详情弹窗内容
export const DesktopChaseDetails = ({ item, handleCancel, isTeam = false }) => {
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const { t } = useTranslation()
  const {
    loading,
    list,
    cancelList,
    cancelAmount,
    doneAmount,
    remainingList,
    columns
  } = useRecentlyChaseDetails({
    item,
    isTeam
  })
  return (
    <div
      style={{
        boxSizing: 'border-box',
        width: '100%',
        maxHeight: '80vh',
        overflowY: 'auto'
      }}
    >
      <Flex flexDirection="column" padding="10px">
        <Flex
          boxShadow="0 0 12px 0 #cfdff0"
          flexDirection="column"
          padding="10px"
          borderRadius="10px"
        >
          <BetweenFlex height="auto" flexWrap="wrap">
            {/* 注单编号 */}
            <BetweenFlex
              height="32px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('注单编号')}
              </Text>
              <StartFlex
                width="auto"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  copyTextToClipboard(item?.id)
                  Toast.success('复制成功', 1.5)
                }}
              >
                <Text fontSize="14px" color="#575e71">
                  {item?.id}
                </Text>
                <Img
                  src={require('assets/agent/copy.png')}
                  width="12px"
                  height="auto"
                  ml="5px"
                />
              </StartFlex>
            </BetweenFlex>
            {/* 参与游戏 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('参与游戏')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {t(
                    lotteryGamesMap?.[item?.game_name]?.alias || item?.game_name
                  )}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注类型 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注类型')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  页面投注
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 下注区域 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注区域')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="#575e71">
                  {t(item?.rule_full_name)}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 中奖情况 */}
            <BetweenFlex
              minHeight="36px"
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('中奖情况')}
              </Text>
              <StartFlex width="auto" maxWidth="75%" justifyContent="flex-end">
                {item?.is_running ? (
                  <Text fontSize="14px" color="#575e71" ml="5px">
                    进行中
                  </Text>
                ) : (
                  <Text fontSize="14px" color="#6476a0" ml="5px">
                    已结束
                  </Text>
                )}
              </StartFlex>
            </BetweenFlex>
            {/* 完成金额 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('完成金额')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <CurrencyIcon type={item?.currency} width="14px" mr="5px" />
                <Text fontSize="14px" color="#575e71">
                  {doneAmount}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 取消期数 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('取消期数')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <Text fontSize="14px" color="#575e71">
                  {cancelList.length}
                </Text>
              </StartFlex>
            </BetweenFlex>

            {/* 取消金额 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('取消金额')}
              </Text>
              <StartFlex width="auto" ml="5px">
                <CurrencyIcon type={item?.currency} width="14px" mr="5px" />
                <Text fontSize="14px" color="#575e71">
                  {cancelAmount}
                </Text>
              </StartFlex>
            </BetweenFlex>

            {/* 剩余期数 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('剩余期数')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71" fontWeight="500">
                  {remainingList.length}
                </Text>
              </StartFlex>
            </BetweenFlex>

            {/* 追号总金额 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('追号总金额')}
              </Text>
              <StartFlex width="auto">
                <CurrencyIcon type={item?.currency} width="14px" mr="5px" />
                <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                  {item?.bet_amount}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 返还金额 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('返还金额')}
              </Text>
              <StartFlex width="auto">
                <CurrencyIcon type={item?.currency} width="14px" mr="5px" />
                <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                  {item?.payout_amount}
                </Text>
              </StartFlex>
            </BetweenFlex>
            {/* 中奖终止 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('中奖终止')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
                  {item?.win_auto_stop ? '是' : '否'}
                </Text>
              </StartFlex>
            </BetweenFlex>

            {/* 下注时间 */}
            <BetweenFlex
              height="36px"
              borderBottom="1px solid #e7ebf9"
              width="48%"
            >
              <Text fontSize="14px" color="#6476a0">
                {t('下注时间')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {formatDateTime(item?.created)}
                </Text>
              </StartFlex>
            </BetweenFlex>
          </BetweenFlex>
          <StartFlex height="34px">
            <Text fontSize="14px" color="#6476a0">
              {t('投注号码')}
            </Text>
          </StartFlex>
          <Flex
            style={{
              height: '70px',
              padding: '10px',
              fontSize: '14px',
              fontWeight: 'bold',
              borderRadius: '10px',
              color: '#6476a0',
              wordBreak: 'break-all',
              border: '1px solid #E7EAF9',
              overflowX: 'hidden',
              overflowY: 'auto'
            }}
          >
            {item?.bet_content}
          </Flex>
          <BetweenFlex height="40px" borderBottom="1px dashed #e7ebf9">
            {columns.map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width={s.width}
                  fontSize="12px"
                  color="#575e71"
                >
                  {s.label}
                </CenterFlex>
              )
            })}
          </BetweenFlex>
          <div
            style={{
              overflowY: 'auto',
              height: '120px',
              width: '100%',
              boxSizing: 'border-box',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            {list.length ? (
              list.map((item, index) => {
                return (
                  <BetweenFlex key={index} minHeight="30px" height="auto">
                    {columns.map((s, i) => {
                      const { width, field, render } = s
                      return (
                        <CenterFlex key={i} width={width}>
                          {render ? (
                            render({
                              row: item,
                              index,
                              option: s
                            })
                          ) : (
                            <Text
                              color="#6476a0"
                              fontSize="16px"
                              lineHeight="20px"
                              textAlign="center"
                              style={{ wordBreak: 'break-all' }}
                            >
                              {item[field]}
                            </Text>
                          )}
                        </CenterFlex>
                      )
                    })}
                  </BetweenFlex>
                )
              })
            ) : loading ? (
              <Loading color="#4080FF" />
            ) : (
              <NoData />
            )}
          </div>
        </Flex>
        {item?.is_running && Boolean(handleCancel) && (
          <CenterFlex
            width="336px"
            height="34px"
            bg="active"
            borderRadius="8px"
            color="#fff"
            fontSize="14px"
            margin="20px auto 0"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              handleCancel && handleCancel(item)
            }}
          >
            撤单
          </CenterFlex>
        )}
      </Flex>
    </div>
  )
}

// pc段彩票追号 执行
export const DesktopChaseConfirm = ({
  item,
  handleCancel,
  isTeam = false,
  handleSubmit,
  hideClick
}) => {
  const [periods, setPeriods] = useState([])
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const { s = {} } = item
  const { strategies = {}, game_id } = s
  const betMultipleMap = strategies?.bet_multiple || {}

  //获取期号组
  const fetchStartPeriodOptions = useCallback(async () => {
    if (Object.keys(betMultipleMap).length === 0) return
    try {
      setLoading(true)
      const res = await dispatch(
        getLottPeriods({
          game_id,
          num_periods: Object.keys(betMultipleMap).length
        })
      )
      const _list = res.data || []
      setPeriods(_list)
      setLoading(false)
    } catch (error) {
      Toast.fail(error?.message, 2)
      hideClick && hideClick()
    }
  }, [dispatch, game_id, betMultipleMap, hideClick])

  console.log()

  const newBetMultiple = Object.keys(betMultipleMap).reduce(
    (acc, key, index) => {
      const newKey = periods[index]?.period

      if (newKey) {
        acc[newKey] = {
          ...betMultipleMap[key],
          periods: newKey
        }
      }

      return acc
    },
    {}
  )

  useEffect(() => {
    fetchStartPeriodOptions()
  }, [fetchStartPeriodOptions])

  const data = {
    cancel_expired_bets: s?.cancel_expired_bets,
    currency: s?.currency,
    game_id: s?.game_id,
    win_auto_stop: s?.win_auto_stop,
    strategies: {
      bet_contents: strategies?.bet_contents.map(item => {
        return {
          ...item,
          amount_unit: item.amount_unit / 1000000,
          bet_amount: item.bet_amount / 1000000
        }
      }),
      bet_multiple: newBetMultiple
    }
  }

  return (
    <ColumnCenterFlex>
      <Text fontSize="14px" color="#6476a0">
        根据注单【{item?.id}】自动进行下期相同玩法的投注？
      </Text>
      <BetweenFlex
        style={{
          gap: '10px'
        }}
      >
        <CenterFlex
          width="100%"
          height="34px"
          bg="#e1f1ff"
          borderRadius="8px"
          color="#4080FF"
          fontSize="14px"
          margin="20px auto 0"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          取消
        </CenterFlex>
        <CenterFlex
          width="100%"
          height="34px"
          bg="active"
          borderRadius="8px"
          color="#fff"
          fontSize="14px"
          margin="20px auto 0"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            if (loading) return
            handleSubmit && handleSubmit(data)
            hideClick && hideClick()
          }}
        >
          {loading ? '获取数据中...' : '确定'}
        </CenterFlex>
      </BetweenFlex>
    </ColumnCenterFlex>
  )
}
//哈希游戏注单详情弹窗内容
export const BetDetailsModel = props => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  return visible && type === 'BetDetailsModel' ? (
    <MessageModel
      mask={visible && type === 'BetDetailsModel'}
      model={visible && type === 'BetDetailsModel'}
      title={t('注单详情')}
      buttonShow={false}
      hideMaskClick={() => dispatch(setVisible(false))}
      hideClick={() => dispatch(setVisible(false))}
      Contents={BetDetailsCom}
      modelType={extra?.modelType}
      item={extra?.item}
      fetchData={extra?.fetchData}
      extraStyle={{
        padding: '0 10px'
      }}
      style={{
        width: '100%',
        height: 'auto',
        background: '#fff'
      }}
    />
  ) : null
}

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`
//哈希游戏详情页面
export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const dispatch = useDispatch()
  const { item = {}, modelType = 'web', isTeam = false } = location?.state

  const fetchData = useCallback(() => {
    const recordActions = modelType === 'transfer' ? fetchBets : fetchWebBets
    dispatch(
      recordActions({
        filters: {
          id: item.id
        }
      })
    ).then(res => {
      res.data?.[0] &&
        navigate(`/betDetails`, {
          state: { modelType, item: res.data?.[0], isTeam },
          replace: true
        })
    })
  }, [dispatch, item.id, modelType, isTeam])

  return (
    <Layout>
      <Header
        title={t('注单详情')}
        bgc={'white'}
        textColor={'#333'}
        serverColor={'#4080FF'}
      />
      <BetDetailsCom item={item} modelType={modelType} isTeam={isTeam} fetchData={fetchData} />
      <CancelLotteryBetModal fetchData={fetchData} />
    </Layout>
  )
}

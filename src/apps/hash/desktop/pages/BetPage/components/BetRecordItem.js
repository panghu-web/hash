import React from 'react'
import { useTranslation } from 'react-i18next'
// import { navigate } from '@reach/router'
import { STATUS_TEXT_COLORS, corlorMaps } from 'enum'
import { BetweenFlex, StartFlex, Text, CenterFlex, Img } from 'components/El'
import {
  formatDateTime,
  renderLastNumberHighlight,
  renderLastNumberCountHighlight,
  renderResultHighlight,
  renderNumberHighlight,
  gameResultblockhash,
  getBullPoints,
  verifyBlockHash
} from 'utils'
import Icon from 'components/IconFont'
import CurrencyIcon from 'components/CurrencyIcon'
import { setShowModal } from 'slices/ui'
import { useDispatch } from 'react-redux'
import Empty from 'components/Empty'

//牛牛玩法
const Niuniu = ({ item, handleToBlockDetails, handleToBetDetails }) => {
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  const platformPointStr = getBullPoints(item?.result?.platform)
  const userPointStr = getBullPoints(item?.result?.user)
  return (
    <BetweenFlex onClick={handleToBetDetails}>
      <StartFlex width="auto">
        <CurrencyIcon type={item.currency} width="20px" height="auto" />
        <CenterFlex
          flexDirection="column"
          width="auto"
          ml="10px"
          style={{ alignItems: 'flex-start' }}
        >
          <Text
            textAlign="center"
            height="14px"
            fontSize="12px"
            color="active"
            fontWeight="bold"
            style={{
              textDecoration: 'underline',
              wordBreak: 'break-all'
            }}
            onClick={handleToBlockDetails}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: renderResultHighlight(
                  gameResultblockhash(item),
                  String(item?.result?.platform_str + item?.result?.user_str)
                )
              }}
            />
          </Text>
          <StartFlex height="18px" width="auto" mt="2px">
            <Text color="#909fbb" fontSize="12px">
              {t('结果')}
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
                <Text color="#575e71" fontSize="12px" ml="3px">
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
          </StartFlex>
          <StartFlex height="18px" width="auto" mt="2px">
            <Text color="#909fbb" fontSize="12px">
              {t('投')}
            </Text>
            {item?.result?.user_bet && (
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                ml="5px"
                textAlign="center"
                borderRadius="50%"
                bg={corlorMaps[item?.result?.user_bet]}
              >
                {item?.result?.user_bet}
              </CenterFlex>
            )}
            <Text fontSize="12px" color="#575e71" ml="5px" fontWeight="bold">
              {item.bet_amount}
            </Text>
          </StartFlex>
        </CenterFlex>
      </StartFlex>
      <StartFlex width="auto">
        <CenterFlex
          flexDirection="column"
          width="auto"
          style={{ alignItems: 'flex-end' }}
          mr="5px"
        >
          <StartFlex width="auto">
            <Text color="#909fbb" fontSize="12px">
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

            <Text color="#909fbb" fontSize="12px" ml="10px">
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
          <Text
            textAlign="left"
            fontSize="12px"
            fontWeight="bold"
            mt="2px"
            color={rValue >= 0 ? '#24b3a2' : '#ff3636'}
          >
            {rValue >= 0 ? '+' : ''}
            {rValue}
          </Text>
          <Text color="#aab7cf" fontSize="12px" mt="4px">
            {formatDateTime(item.created)}
          </Text>
        </CenterFlex>
        <Icon
          className={'icon-fanhui'}
          color="#aab7cf"
          style={{ fontSize: '14px', transform: 'rotate(180deg)' }}
        />
      </StartFlex>
    </BetweenFlex>
  )
}
//幸运哈希
const Xyhx = ({ item, handleToBlockDetails, handleToBetDetails }) => {
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  return (
    <BetweenFlex onClick={handleToBetDetails}>
      <StartFlex width="auto">
        <CurrencyIcon type={item.currency} width="20px" height="auto" />
        <CenterFlex
          flexDirection="column"
          width="auto"
          ml="10px"
          style={{ alignItems: 'flex-start' }}
        >
          <Text
            textAlign="center"
            height="14px"
            fontSize="12px"
            color="active"
            fontWeight="bold"
            style={{
              textDecoration: 'underline',
              wordBreak: 'break-all'
            }}
            onClick={handleToBlockDetails}
          >
            {gameResultblockhash(item)?.slice(0, -item?.result?.result?.length)}
            <Text fontSize="12px" color="#ff3636" fontWeight="bold">
              {item?.result?.result}
            </Text>
          </Text>
          <StartFlex height="18px" width="auto" mt="1">
            <Text color="#909fbb" fontSize="12px">
              {t('投')}
            </Text>
            {item?.result?.user_bet && (
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                ml="5px"
                textAlign="center"
                borderRadius="50%"
                bg={corlorMaps[item?.result?.user_bet]}
              >
                {item?.result?.user_bet}
              </CenterFlex>
            )}
            <Text fontSize="12px" color="#575e71" ml="5px" fontWeight="bold">
              {item.bet_amount}
            </Text>
          </StartFlex>
        </CenterFlex>
      </StartFlex>
      <StartFlex width="auto">
        <CenterFlex
          flexDirection="column"
          width="auto"
          style={{ alignItems: 'flex-end' }}
          mr="5px"
        >
          <StartFlex width="auto">
            <Text color="#909fbb" fontSize="12px">
              {t('结果')}
            </Text>
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              ml="5px"
              textAlign="center"
              borderRadius="50%"
              bg={corlorMaps[item?.trend]}
            >
              {item?.trend}
            </CenterFlex>
            <Text
              textAlign="left"
              fontSize="12px"
              fontWeight="bold"
              ml="5px"
              color={rValue > 0 ? '#24b3a2' : '#ff3636'}
            >
              {rValue > 0 ? '+' : ''}
              {rValue}
            </Text>
          </StartFlex>
          <Text color="#aab7cf" fontSize="12px" mt="4px">
            {formatDateTime(item.created)}
          </Text>
        </CenterFlex>
        <Icon
          className={'icon-fanhui'}
          color="#aab7cf"
          style={{ fontSize: '14px', transform: 'rotate(180deg)' }}
        />
      </StartFlex>
    </BetweenFlex>
  )
}
//幸运庄闲
const Xyzx = ({ item, handleToBlockDetails, handleToBetDetails }) => {
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  return (
    <BetweenFlex onClick={handleToBetDetails}>
      <StartFlex width="auto">
        <CurrencyIcon type={item.currency} width="20px" height="auto" />
        <CenterFlex
          flexDirection="column"
          width="auto"
          ml="10px"
          style={{ alignItems: 'flex-start' }}
        >
          <Text
            textAlign="center"
            height="14px"
            fontSize="12px"
            color="active"
            fontWeight="bold"
            style={{
              textDecoration: 'underline',
              wordBreak: 'break-all'
            }}
            onClick={handleToBlockDetails}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight(
                  gameResultblockhash(item) || '',
                  '#ff3636',
                  '#4080FF'
                )
              }}
            />
          </Text>
          <StartFlex height="18px" width="auto" mt="1">
            <Text color="#909fbb" fontSize="12px">
              {t('投')}
            </Text>
            {item?.result?.user_bet && (
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                ml="5px"
                textAlign="center"
                borderRadius="50%"
                bg={corlorMaps[item?.result?.user_bet]}
              >
                {item?.result?.user_bet}
              </CenterFlex>
            )}
            <Text fontSize="12px" color="#575e71" ml="5px" fontWeight="bold">
              {item.bet_amount}
            </Text>
          </StartFlex>
        </CenterFlex>
      </StartFlex>
      <StartFlex width="auto">
        <CenterFlex
          flexDirection="column"
          width="auto"
          style={{ alignItems: 'flex-end' }}
          mr="5px"
        >
          <StartFlex width="auto">
            <Text color="#909fbb" fontSize="12px">
              {t('结果')}
            </Text>
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              ml="5px"
              textAlign="center"
              borderRadius="50%"
              bg={corlorMaps[item?.trend]}
            >
              {item?.trend}
            </CenterFlex>
            <Text
              textAlign="left"
              fontSize="12px"
              fontWeight="bold"
              ml="5px"
              color={rValue > 0 ? '#24b3a2' : '#ff3636'}
            >
              {rValue > 0 ? '+' : ''}
              {rValue}
            </Text>
          </StartFlex>
          <Text color="#aab7cf" fontSize="12px" mt="4px">
            {formatDateTime(item.created)}
          </Text>
        </CenterFlex>
        <Icon
          className={'icon-fanhui'}
          color="#aab7cf"
          style={{ fontSize: '14px', transform: 'rotate(180deg)' }}
        />
      </StartFlex>
    </BetweenFlex>
  )
}
//幸运单双
const Xyds = ({ item, handleToBlockDetails, handleToBetDetails }) => {
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  return (
    <BetweenFlex onClick={handleToBetDetails}>
      <StartFlex width="auto">
        <CurrencyIcon type={item.currency} width="20px" height="auto" />
        <CenterFlex
          flexDirection="column"
          width="auto"
          ml="10px"
          style={{ alignItems: 'flex-start' }}
        >
          <Text
            textAlign="center"
            height="14px"
            fontSize="12px"
            color="active"
            fontWeight="bold"
            style={{
              textDecoration: 'underline',
              wordBreak: 'break-all'
            }}
            onClick={handleToBlockDetails}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberCountHighlight(
                  gameResultblockhash(item) || '',
                  3,
                  '#ff3636',
                  '#4080FF'
                )
              }}
            />
          </Text>
          <StartFlex height="18px" width="auto" mt="1">
            <Text color="#909fbb" fontSize="12px">
              {t('投')}
            </Text>
            {item?.result?.user_bet && (
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                ml="5px"
                textAlign="center"
                borderRadius="50%"
                bg={corlorMaps[item?.result?.user_bet]}
              >
                {item?.result?.user_bet}
              </CenterFlex>
            )}
            <Text fontSize="12px" color="#575e71" ml="5px" fontWeight="bold">
              {item.bet_amount}
            </Text>
          </StartFlex>
        </CenterFlex>
      </StartFlex>
      <StartFlex width="auto">
        <CenterFlex
          flexDirection="column"
          width="auto"
          style={{ alignItems: 'flex-end' }}
          mr="5px"
        >
          <StartFlex width="auto">
            <Text color="#909fbb" fontSize="12px">
              {t('结果')}
            </Text>
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              ml="5px"
              textAlign="center"
              borderRadius="50%"
              bg={corlorMaps[item?.trend]}
            >
              {item?.trend}
            </CenterFlex>
            <Text
              textAlign="left"
              fontSize="12px"
              fontWeight="bold"
              ml="5px"
              color={rValue > 0 ? '#24b3a2' : '#ff3636'}
            >
              {rValue > 0 ? '+' : ''}
              {rValue}
            </Text>
          </StartFlex>
          <Text color="#aab7cf" fontSize="12px" mt="4px">
            {formatDateTime(item.created)}
          </Text>
        </CenterFlex>
        <Icon
          className={'icon-fanhui'}
          color="#aab7cf"
          style={{ fontSize: '14px', transform: 'rotate(180deg)' }}
        />
      </StartFlex>
    </BetweenFlex>
  )
}
//尾数单双
const Wsds = ({ item, handleToBlockDetails, handleToBetDetails }) => {
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  return (
    <BetweenFlex onClick={handleToBetDetails}>
      <StartFlex width="auto">
        <CurrencyIcon type={item.currency} width="20px" height="auto" />
        <CenterFlex
          flexDirection="column"
          width="auto"
          ml="10px"
          style={{ alignItems: 'flex-start' }}
        >
          <Text
            textAlign="center"
            height="14px"
            fontSize="12px"
            color="active"
            fontWeight="bold"
            style={{
              textDecoration: 'underline',
              wordBreak: 'break-all'
            }}
            onClick={handleToBlockDetails}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  gameResultblockhash(item),
                  '#ff3636',
                  '#4080ff'
                )
              }}
            />
          </Text>
          <StartFlex height="18px" width="auto" mt="1">
            <Text color="#909fbb" fontSize="12px">
              {t('投')}
            </Text>
            {item?.result?.user_bet && (
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                ml="5px"
                textAlign="center"
                borderRadius="50%"
                bg={corlorMaps[item?.result?.user_bet]}
              >
                {item?.result?.user_bet}
              </CenterFlex>
            )}
            <Text fontSize="12px" color="#575e71" ml="5px" fontWeight="bold">
              {item.bet_amount}
            </Text>
          </StartFlex>
        </CenterFlex>
      </StartFlex>
      <StartFlex width="auto">
        <CenterFlex
          flexDirection="column"
          width="auto"
          style={{ alignItems: 'flex-end' }}
          mr="5px"
        >
          <StartFlex width="auto">
            <Text color="#909fbb" fontSize="12px">
              {t('结果')}
            </Text>
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              ml="5px"
              textAlign="center"
              borderRadius="50%"
              bg={corlorMaps[item?.trend]}
            >
              {item?.trend}
            </CenterFlex>
            <Text
              textAlign="left"
              fontSize="12px"
              fontWeight="bold"
              ml="5px"
              color={rValue > 0 ? '#24b3a2' : '#ff3636'}
            >
              {rValue > 0 ? '+' : ''}
              {rValue}
            </Text>
          </StartFlex>
          <Text color="#aab7cf" fontSize="12px" mt="4px">
            {formatDateTime(item.created)}
          </Text>
        </CenterFlex>
        <Icon
          className={'icon-fanhui'}
          color="#aab7cf"
          style={{ fontSize: '14px', transform: 'rotate(180deg)' }}
        />
      </StartFlex>
    </BetweenFlex>
  )
}
//尾数大小
const Wsdx = ({ item, handleToBlockDetails, handleToBetDetails }) => {
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  return (
    <BetweenFlex onClick={handleToBetDetails}>
      <StartFlex width="auto">
        <CurrencyIcon type={item.currency} width="20px" height="auto" />
        <CenterFlex
          flexDirection="column"
          width="auto"
          ml="10px"
          style={{ alignItems: 'flex-start' }}
        >
          <Text
            textAlign="center"
            height="14px"
            fontSize="12px"
            color="active"
            fontWeight="bold"
            style={{
              textDecoration: 'underline',
              wordBreak: 'break-all'
            }}
            onClick={handleToBlockDetails}
          >
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  gameResultblockhash(item),
                  '#ff3636',
                  '#4080ff'
                )
              }}
            />
          </Text>
          <StartFlex height="18px" width="auto" mt="1">
            <Text color="#909fbb" fontSize="12px">
              {t('投')}
            </Text>
            {item?.result?.user_bet && (
              <CenterFlex
                fontSize="11px"
                color="white"
                width="18px"
                height="18px"
                lineHeight="18px"
                ml="5px"
                textAlign="center"
                borderRadius="50%"
                bg={corlorMaps[item?.result?.user_bet]}
              >
                {item?.result?.user_bet}
              </CenterFlex>
            )}
            <Text fontSize="12px" color="#575e71" ml="5px" fontWeight="bold">
              {item.bet_amount}
            </Text>
          </StartFlex>
        </CenterFlex>
      </StartFlex>
      <StartFlex width="auto">
        <CenterFlex
          flexDirection="column"
          width="auto"
          style={{ alignItems: 'flex-end' }}
          mr="5px"
        >
          <StartFlex width="auto">
            <Text color="#909fbb" fontSize="12px">
              {t('结果')}
            </Text>
            <CenterFlex
              fontSize="11px"
              color="white"
              width="18px"
              height="18px"
              lineHeight="18px"
              ml="5px"
              textAlign="center"
              borderRadius="50%"
              bg={corlorMaps[item?.trend]}
            >
              {item?.trend}
            </CenterFlex>
            <Text
              textAlign="left"
              fontSize="12px"
              fontWeight="bold"
              ml="5px"
              color={rValue > 0 ? '#24b3a2' : '#ff3636'}
            >
              {rValue > 0 ? '+' : ''}
              {rValue}
            </Text>
          </StartFlex>
          <Text color="#aab7cf" fontSize="12px" mt="4px">
            {formatDateTime(item.created)}
          </Text>
        </CenterFlex>
        <Icon
          className={'icon-fanhui'}
          color="#aab7cf"
          style={{ fontSize: '14px', transform: 'rotate(180deg)' }}
        />
      </StartFlex>
    </BetweenFlex>
  )
}
// 融合游戏投注记录组件 - 表格样式
const FusionGameItem = ({
  item,
  handleToBlockDetails,
  handleToBetDetails,
  fetchData
}) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
  const statusText = [0, 1].includes(item?.status)
    ? t('撤单')
    : rValue > 0
    ? `+${rValue}`
    : rValue
  const statusColor = [0, 1].includes(item?.status)
    ? '#ff9500'
    : rValue > 0
    ? '#24b3a2'
    : '#ff3636'

  return (
    <BetweenFlex height="40px" style={{ width: '100%' }}>
      {/* 下注区块 */}
      <Text
        width="20%"
        textAlign="center"
        fontSize="12px"
        color="#575E71"
        fontWeight="bold"
        onClick={e => {
          e.stopPropagation()
          handleToBlockDetails(e)
        }}
      >
        {item?.block_num}
      </Text>
      {/* 投注内容 */}
      <Text
        width="15%"
        textAlign="center"
        fontSize="12px"
        color="#575e71"
        fontWeight="bold"
      >
        {item?.result?.user_bet || item?.bet_content}
      </Text>
      {/* 币种 */}
      <CenterFlex width="20%">
        <CurrencyIcon type={item.currency} width="14px" height="auto" />
      </CenterFlex>
      {/* 中奖金额 */}
      <Text
        width="20%"
        textAlign="center"
        fontSize="12px"
        color="#575e71"
        fontWeight="bold"
      >
        {item?.bet_amount}
      </Text>
      {/* 输赢 */}
      <StartFlex
        onClick={e => {
          // 阻止事件冒泡，避免触发跳转详情
          e.stopPropagation()
          if (!['撤单'].includes(statusText)) return

          dispatch(
            setShowModal({
              type: 'CancelLotteryBetModal',
              extra: { item, fetchData }
            })
          )
        }}
        width="25%"
        justifyContent="center"
      >
        <Text
          textAlign="center"
          fontSize="12px"
          color={statusColor}
          fontWeight="bold"
        >
          {statusText}
        </Text>
        <Icon
          onClick={e => {
            e.stopPropagation()
            handleToBetDetails()
          }}
          className={'icon-fanhui'}
          color="#aab7cf"
          style={{
            fontSize: '10px',
            transform: 'rotate(180deg)',
            marginLeft: '4px'
          }}
        />
      </StartFlex>
    </BetweenFlex>
  )
}
const DetailMaps = {
  五张牛牛: Niuniu,
  牛牛玩法: Niuniu,
  幸运哈希: Xyhx,
  幸运庄闲: Xyzx,
  幸运单双: Xyds,
  尾数单双: Wsds,
  一分彩尾数单双: Wsds,
  三分彩尾数单双: Wsds,
  五分彩尾数单双: Wsds,
  尾数大小: Wsdx,
  //  融合游戏子游戏
  '6秒尾数单双': FusionGameItem,
  '6秒尾数大小': FusionGameItem,
  '9秒尾数单双': FusionGameItem,
  '9秒尾数大小': FusionGameItem,
  '15秒尾数单双': FusionGameItem,
  '15秒尾数大小': FusionGameItem,
  '30秒尾数单双': FusionGameItem,
  '30秒尾数大小': FusionGameItem
}
export default ({ item, modelType, fetchData }) => {
  const { game_name } = item
  const handleToBlockDetails = e => {
    verifyBlockHash(item?.block_num, { chain: 'tron' })
    e.stopPropagation()
  }
  const dispatch = useDispatch()
  const handleToBetDetails = () => {
    // navigate('/betDetails', { state: { item, modelType } })
    dispatch(
      setShowModal({
        type: 'BetDetailsModel',
        extra: {
          modelType,
          item,
          fetchData
        }
      })
    )
  }
  const DetailComponent = DetailMaps[game_name] || Empty
  return (
    <DetailComponent
      item={item}
      handleToBlockDetails={handleToBlockDetails}
      handleToBetDetails={handleToBetDetails}
      fetchData={fetchData}
    />
  )
}

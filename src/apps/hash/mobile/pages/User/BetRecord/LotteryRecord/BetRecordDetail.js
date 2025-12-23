import React, { useCallback } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { Header } from 'components/Header'
import {
  BetweenFlex,
  CenterFlex,
  Flex,
  Img,
  StartFlex,
  Text
} from 'components/El'
import { useSelector, useDispatch } from 'react-redux'
import {
  copyTextToClipboard,
  formatDateTime,
  formatLotteryDesc,
  verifyBlockHash
} from '../../../../../../../utils'
import { Toast } from 'antd-mobile'
import { setShowModal } from '../../../../../../../slices/ui'
import CurrencyIcon from '../../../../../../../components/CurrencyIcon'
import { LottTrend } from '../../../../../../../components/BetDetails'
import CancelLotteryBetModal from 'components/CancelLotteryBetModal'
import { fetchWebBets } from 'slices/hash'
import { navigate } from '@reach/router'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`
const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`
const ButtonCopy = styled.div`
  width: 120px;
  font-size: 14px;
  background-color: #4080ff;
  color: #fff;
  height: 34px;
  border-radius: 6px;
  text-align: center;
  line-height: 34px;
  margin-top: 10px;
`
const BetTypeMap = {
  transfer: '转账投注',
  web: '页面投注'
}
export const Com = ({ item, modelType, isTeam = false }) => {
  const { t } = useTranslation()
  const betType = t(BetTypeMap[modelType])
  const rValue = item?.payout_amount
  const { hashGameMap } = useSelector(state => state.hash)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const handleToVerifyHash = value => {
    verifyBlockHash(
      value,
      hashGameMap[item.game_name] || lotteryGamesMap[item.game_name]
    )
  }
  const dispatch = useDispatch()
  // dispatch(cancelLotteryBet()).catch(console.warn)

  const { lottery_numbers, winning_note_number } = formatLotteryDesc(item)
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
    >
      {/* 会员账号 */}
      {isTeam && (
        <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
          <Text fontSize="14px" color="#6476a0">
            {t('ID')}
          </Text>
          <StartFlex width="auto">
            <Text fontSize="14px" color="#575e71">
              {item?.user_id}
            </Text>
          </StartFlex>
        </BetweenFlex>
      )}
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
      {/* 期号 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('期号')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="14px" color="#575e71">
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
            {t(lotteryGamesMap?.[item?.game_name]?.alias || item?.game_name)}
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
      {/* 投注号码 */}
      <BetweenFlex
        minHeight="36px"
        height="36px"
        borderBottom="1px solid #e7ebf9"
      >
        <Text fontSize="14px" color="#6476a0">
          {t('投注号码')}
        </Text>
        <StartFlex
          width="auto"
          maxWidth="70%"
          justifyContent="flex-end"
          onClick={() => {
            // onBetting(item?.bet_content?.bet_content?.bet_content)
            dispatch(
              setShowModal({
                type: 'Message',
                extra: {
                  title: `投注内容`,
                  Custom: (
                    <CenterFlex
                      height="auto"
                      style={{ flexDirection: 'column' }}
                    >
                      <Flex
                        style={{
                          height: '150px',
                          padding: '10px 10px 0',
                          fontSize: '12px',
                          color: '#6476A0',
                          wordBreak: 'break-all',
                          border: '1px solid #6476A0',
                          overflowX: 'hidden',
                          overflowY: 'auto'
                        }}
                      >
                        {item?.bet_content?.bet_content?.bet_content}
                      </Flex>
                      <ButtonCopy
                        onClick={() => {
                          copyTextToClipboard(
                            item?.bet_content?.bet_content?.bet_content
                          )
                          Toast.success('复制成功', 1.5)
                        }}
                      >
                        复制
                      </ButtonCopy>
                    </CenterFlex>
                  )
                }
              })
            )
          }}
        >
          <Ellipsis fontSize="14px" color="#6476a0" style={{ flex: 1 }}>
            {item?.bet_content?.bet_content?.bet_content}
          </Ellipsis>
          <Img
            src={require('assets/icons/immediate.png')}
            width="14px"
            height="auto"
            ml="2px"
          />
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
          <Text fontSize="14px" color="#6476a0">
            {lottery_numbers ? `开奖号码：${lottery_numbers}` : ''}
          </Text>
          &nbsp;
          <LottTrend item={item} />
          {item?.status === 1 && !isTeam && (
            <CenterFlex
              width="34px"
              height="22px"
              borderRadius="4px"
              bg="#e1f1ff"
              color="active"
              fontSize="12px"
              ml="5px"
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'CancelLotteryBetModal',
                    extra: { item }
                  })
                )
              }}
            >
              {t('撤单')}
            </CenterFlex>
          )}
        </StartFlex>
      </BetweenFlex>
      {/* 中奖注数 */}
      <BetweenFlex
        minHeight="36px"
        height="36px"
        borderBottom="1px solid #e7ebf9"
      >
        <Text fontSize="14px" color="#6476a0">
          {t('中奖注数')}
        </Text>
        <StartFlex width="auto" maxWidth="75%" justifyContent="flex-end">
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
            type={item?.currency}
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
            type={item?.currency}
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
            {/* <HashBlock item={item} /> */}
            <Text fontSize="14px" fontWeight="500" color={'#575e71'}>
              {item?.block_hash?.replace(/^(.{3}).+(.{8})$/, '$1......$2') ||
                '...'}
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
    </StartFlex>
  )
}

export default () => {
  const location = useLocation()
  const { item, isTeam = false, modelType } = location?.state
  const dispatch = useDispatch()
  const fetchData = useCallback(() => {
    dispatch(
      fetchWebBets({
        filters: {
          id: item.id
        }
      })
    ).then(res => {
      res.data?.[0] &&
        navigate(`/user/betRecordDetail`, {
          state: { modelType, item: res.data?.[0], isTeam },
          replace: true
        })
    })
  }, [dispatch, item.id, modelType, isTeam])
  return (
    <Layout>
      <Header title={`注单详情`} right={<CenterFlex width="20px" />} />
      <Com item={item} modelType={modelType} isTeam={isTeam} />
      <CancelLotteryBetModal fetchData={fetchData} />
    </Layout>
  )
}

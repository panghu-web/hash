import React, { useCallback, useEffect, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { copyTextToClipboard, formatDateTime } from 'utils'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  Img,
  Flex
} from 'components/El'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal } from 'slices/ui'
import useRecentlyChaseDetails from 'hooks/useRecentlyChaseDetails'
import { fetchChaseLogs, cancelLottChase } from 'slices/lottery'
import { ListLoading } from 'components/Loading'
import IconFont from 'components/IconFont'
import { navigate } from '@reach/router'
import CurrencyIcon from 'components/CurrencyIcon'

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

const Com = ({ row = {}, isTeam = false }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [item, setItem] = useState(row)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const handleToDetails = () => {
    navigate('/user/chaseNumberBetDetailsList', {
      state: { item: row, isTeam }
    })
  }
  const {
    loading,
    cancelList,
    cancelAmount,
    doneAmount,
    remainingList,
    fetchList
  } = useRecentlyChaseDetails({
    item,
    isAutoFetch: false,
    isTeam
  })
  const pull = useCallback(() => {
    dispatch(fetchChaseLogs({ filters: { order_no: item.order_no } }))
      .then(res => {
        res.data[0] && setItem(res.data[0])
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
      .finally(() => {
        setTimeout(() => {
          fetchList()
        }, 20)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  useEffect(() => {
    pull()
  }, [pull])

  const handleCancel = item => {
    dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          message: `您是撤销追号订单？`,
          onConfirm: () => {
            dispatch(cancelLottChase(item.order_no))
              .then(res => {
                pull()
              })
              .catch(error => {
                error && Toast.fail(error.message, 2)
              })
          },
          onCancel: () => {}
        }
      })
    )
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
    >
      {loading && <ListLoading />}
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
            {t(lotteryGamesMap?.[item?.game_name]?.alias || item?.game_name)}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {/* 下注区域 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('下注区域')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="14px" color="#575e71">
            {t(item?.rule_full_name)}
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
            dispatch(
              setShowModal({
                type: 'Message',
                extra: {
                  title: `投注内容`,
                  Custom: (
                    <CenterFlex height="auto">
                      <Flex
                        style={{
                          height: '200px',
                          padding: '10px',
                          fontSize: '12px',
                          color: '#6476A0',
                          wordBreak: 'break-all',
                          border: '1px solid #6476A0',
                          overflowX: 'hidden',
                          overflowY: 'auto'
                        }}
                      >
                        {item?.bet_content}
                      </Flex>
                    </CenterFlex>
                  )
                }
              })
            )
          }}
        >
          <Ellipsis fontSize="14px" color="#6476a0" style={{ flex: 1 }}>
            {item?.bet_content}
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
        <StartFlex width="auto">
          {item?.is_running ? (
            <>
              <Text fontSize="12px" color="#575e71" ml="5px">
                进行中
              </Text>
              {!isTeam && (
                <CenterFlex
                  width="34px"
                  height="22px"
                  borderRadius="4px"
                  bg="#e1f1ff"
                  color="active"
                  fontSize="12px"
                  ml="5px"
                  onClick={e => {
                    e.stopPropagation()
                    handleCancel(item)
                  }}
                >
                  {t('撤单')}
                </CenterFlex>
              )}
            </>
          ) : (
            <Text fontSize="12px" color="#aab7cf" ml="5px">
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
        <StartFlex width="auto">
          <CurrencyIcon type={item?.currency} width="12px" mr="5px" />
          <Text fontSize="14px" color="#575e71" fontWeight="500">
            {doneAmount}
          </Text>
        </StartFlex>
      </BetweenFlex>

      {/* 取消期数 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('取消期数')}
        </Text>
        <StartFlex width="auto">
          <Text fontSize="14px" color="#575e71" fontWeight="500">
            {cancelList.length}
          </Text>
        </StartFlex>
      </BetweenFlex>

      {/* 取消金额 */}
      <BetweenFlex height="36px" borderBottom="1px solid #e7ebf9">
        <Text fontSize="14px" color="#6476a0">
          {t('取消金额')}
        </Text>
        <StartFlex width="auto">
          <CurrencyIcon type={item?.currency} width="12px" mr="5px" />
          <Text fontSize="14px" color="#575e71" fontWeight="500">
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
          <CurrencyIcon type={item?.currency} width="12px" mr="5px" />
          <Text fontSize="14px" color="#575e71" fontWeight="500">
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
          <CurrencyIcon type={item?.currency} width="12px" mr="5px" />
          <Text fontSize="14px" color="#575e71" fontWeight="500">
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

      {/* 追号详情 */}
      <BetweenFlex height="36px" onClick={handleToDetails}>
        <Text fontSize="14px" color="#6476a0">
          {t('追号详情')}
        </Text>
        <StartFlex width="auto">
          <IconFont
            className="icon-right"
            style={{ fontSize: '14px' }}
            color={'#aab7cf'}
          />
        </StartFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { item, isTeam = false } = location?.state
  return (
    <Layout>
      <Header title={t('追号详情')} right={<CenterFlex width="20px" />} />
      <Com row={item} isTeam={isTeam} />
    </Layout>
  )
}

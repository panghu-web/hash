import React, { useEffect, useMemo, useState } from 'react'
import {
  StartFlex,
  BetweenFlex,
  Text,
  CenterFlex,
  AnimatedF,
  ColumnFlex
} from 'components/El'
import NoData from 'components/NoData'
import IconFont from 'components/IconFont2'
import { useRecentlyBet, useRecentlyChase } from 'hooks/useRecentlyBet'
import { useTranslation } from 'react-i18next'
import { Circle } from 'styled-spinkit'
import {
  LottTrend,
  MobileChaseDetails,
  MobileLottsDetails
} from 'components/BetDetails'
import Icon from 'components/IconFont2'
import { addZero, copyTextToClipboard, formatDateTime } from 'utils'
import { Toast } from 'antd-mobile'
import { setShowModal } from 'slices/ui'
import { useDispatch } from 'react-redux'
import { navigate } from '@reach/router'

const Loading = ({ color }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column" style={{ gap: '10px' }}>
      <Circle size="40" color={color} />
      <Text color="#575e71" fontSize="12px">
        {t('加载中')}...
      </Text>
    </CenterFlex>
  )
}
// 近期投注列表
const RecentlyBetList = ({ publicState }) => {
  const { t } = useTranslation()
  const {
    list,
    loading,
    handleSubmit,
    handleCancel,
    lotteryGamesMap,
    fetchData
  } = useRecentlyBet({ publicState })
  const dispatch = useDispatch()
  const { data } = publicState
  useEffect(() => {
    fetchData()
  }, [fetchData])
  return (
    <ColumnFlex style={{ gap: '10px', maxHeight: '70vh', overflowY: 'auto' }}>
      {list?.length ? (
        list?.map((item, index) => {
          const {
            periods,
            id,
            game_name,
            payout_amount,
            bet_amount,
            bet_content
          } = item
          return (
            <ColumnFlex
              key={index}
              height="auto"
              border="1px solid #e5e7eb"
              borderRadius="8px"
              padding="10px"
              style={{
                gap: '10px'
              }}
            >
              <BetweenFlex>
                <StartFlex style={{ gap: '5px' }}>
                  <Text color="#111827">{t('期号')}:</Text>
                  <Text color="#111827">{periods?.slice?.(-10)}</Text>
                  <LottTrend item={item} />
                </StartFlex>
                <>
                  {item?.status === 1 ? (
                    <IconFont
                      className="icon-a-1"
                      color="#6476a0"
                      style={{ fontSize: '19px', cursor: 'pointer' }}
                      onClick={() => {
                        handleCancel(item)
                      }}
                    />
                  ) : (
                    <IconFont
                      className="icon-transcoding_fill"
                      color="#6476a0"
                      style={{ fontSize: '19px', cursor: 'pointer' }}
                      onClick={() => {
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
                      }}
                    />
                  )}
                </>
                <Icon
                  className="icon-right"
                  onClick={() => {
                    dispatch(
                      setShowModal({
                        type: 'Message',
                        extra: {
                          title: `${data.game_name}-投注记录`,
                          maxWidth: '760px',
                          Custom: (
                            <StartFlex height="auto">
                              <MobileLottsDetails
                                item={item}
                                handleCancel={handleCancel}
                              />
                            </StartFlex>
                          )
                        }
                      })
                    )
                  }}
                  fontSize="10px"
                  color="#9ca3af"
                />
              </BetweenFlex>
              <BetweenFlex>
                <CenterFlex width="auto" style={{ gap: '10px' }}>
                  <Text color="#111827">{id}</Text>
                  <Icon
                    className="icon-copy"
                    style={{ fontSize: '12px' }}
                    color="#6b7280"
                    onClick={() => {
                      copyTextToClipboard(id)
                      Toast.success('复制成功', 1.5)
                    }}
                  />
                </CenterFlex>
                <Text color="#111827">
                  {lotteryGamesMap?.[game_name]?.alias || game_name}
                </Text>
                {/* 返回金额 - 下注金额 当大于0时 显示红色 小于0时 显示绿色 */}
                <Text
                  color={payout_amount - bet_amount > 0 ? '#16a34a' : '#dc2626'}
                >
                  {addZero(payout_amount - bet_amount, 1)}
                </Text>
              </BetweenFlex>
              <BetweenFlex>
                <Text color="#6b7280" fontSize="12px">
                  {formatDateTime(item?.created)}
                </Text>
                <Text color="#6b7280" fontSize="12px">
                  {bet_content?.bet_content?.rule_full_name}
                </Text>
                <Text color="#6b7280" fontSize="12px">
                  {bet_amount}
                </Text>
              </BetweenFlex>
            </ColumnFlex>
          )
        })
      ) : loading ? (
        <Loading color="#4080FF" />
      ) : (
        <NoData />
      )}
    </ColumnFlex>
  )
}
// 近期追号列表
const RecentlyChaseList = ({ publicState }) => {
  const { t } = useTranslation()
  const {
    list,
    loading,
    handleCancel,
    lotteryGamesMap,
    fetchData
  } = useRecentlyChase({
    publicState
  })
  const dispatch = useDispatch()
  const { data } = publicState
  useEffect(() => {
    fetchData()
  }, [fetchData])
  return (
    <ColumnFlex style={{ gap: '10px', maxHeight: '70vh', overflowY: 'auto' }}>
      {list?.length ? (
        list?.map((item, index) => {
          const {
            id,
            game_name,
            payout_amount,
            bet_amount,
            rule_full_name
          } = item
          return (
            <ColumnFlex
              key={index}
              height="auto"
              border="1px solid #e5e7eb"
              borderRadius="8px"
              padding="10px"
              style={{
                gap: '10px'
              }}
            >
              <BetweenFlex>
                <StartFlex style={{ gap: '5px' }}>
                  <Text color="#111827">{game_name}</Text>
                  <LottTrend item={item} />
                </StartFlex>
                <>
                  {item?.is_running && (
                    <IconFont
                      className="icon-a-1"
                      color="#6476a0"
                      style={{ fontSize: '19px', cursor: 'pointer' }}
                      onClick={() => {
                        handleCancel(item)
                      }}
                    />
                  )}
                </>
                <Icon
                  className="icon-right"
                  onClick={() => {
                    dispatch(
                      setShowModal({
                        type: 'Message',
                        extra: {
                          title: `${t(data.game_name)}-投注记录`,
                          maxWidth: '760px',
                          Custom: (
                            <StartFlex height="auto">
                              <MobileChaseDetails
                                item={item}
                                handleCancel={handleCancel}
                              />
                            </StartFlex>
                          )
                        }
                      })
                    )
                  }}
                  fontSize="10px"
                  color="#9ca3af"
                />
              </BetweenFlex>
              <BetweenFlex>
                <CenterFlex width="auto" style={{ gap: '10px' }}>
                  <Text color="#111827">{id}</Text>
                  <Icon
                    className="icon-copy"
                    style={{ fontSize: '12px' }}
                    color="#6b7280"
                    onClick={() => {
                      copyTextToClipboard(id)
                      Toast.success('复制成功', 1.5)
                    }}
                  />
                </CenterFlex>
                <Text color="#111827">
                  {lotteryGamesMap?.[game_name]?.alias || game_name}
                </Text>
                {/* 返回金额 - 下注金额 当大于0时 显示红色 小于0时 显示绿色 */}
                <Text
                  color={payout_amount - bet_amount > 0 ? '#16a34a' : '#dc2626'}
                >
                  {addZero(payout_amount - bet_amount, 1)}
                </Text>
              </BetweenFlex>
              <BetweenFlex>
                <Text color="#6b7280" fontSize="12px">
                  {rule_full_name}
                </Text>
                <Text color="#6b7280" fontSize="12px">
                  {formatDateTime(item?.created)}
                </Text>

                <Text color="#6b7280" fontSize="12px">
                  {bet_amount}
                </Text>
              </BetweenFlex>
            </ColumnFlex>
          )
        })
      ) : loading ? (
        <Loading color="#4080FF" />
      ) : (
        <NoData />
      )}
    </ColumnFlex>
  )
}
const MAP = {
  loading: Loading,
  recentlyBetList: RecentlyBetList,
  recentlyChaseList: RecentlyChaseList
}
export const RecentlyBet = ({ closeModal, publicState, isExists }) => {
  const { t } = useTranslation()
  const tabData = useMemo(
    () => [
      {
        label: '近期投注',
        value: 'recentlyBetList'
      },
      {
        label: '近期追号',
        value: 'recentlyChaseList'
      }
    ],
    []
  )
  const [tab, setTab] = useState(tabData[0])
  const Com = MAP[tab.value]
  return (
    <AnimatedF
      isExists={isExists}
      animateType="slide"
      bg="#fff"
      boxShadow="0 0 12px 0 #cfdff0"
      borderRadius="10px 10px 0 0"
      flexDirection="column"
      height="auto"
      style={{
        position: 'fixed',
        maxWidth: '500px',
        bottom: 0,
        zIndex: '15',
        maxHeight: '70vh',
        minHeight: '40vh'
      }}
    >
      <BetweenFlex borderBottom="1px solid #e5e7eb" padding="10px">
        <StartFlex width="auto" style={{ gap: '10px' }}>
          {tabData.map((s, i) => {
            const active = s.value === tab.value
            return (
              <CenterFlex
                key={i}
                onClick={() => {
                  setTab(s)
                }}
              >
                <Text color={active ? 'active' : '#575e71'} fontSize="14px">
                  {t(s.label)}
                </Text>
              </CenterFlex>
            )
          })}
        </StartFlex>
        <CenterFlex width="auto" style={{ gap: '10px' }}>
          <Text
            onClick={() => {
              navigate(`/user/betRecord`)
            }}
            color="#575e71"
            fontSize="12px"
          >
            {t('更多')}
          </Text>
          <IconFont
            className="icon-close"
            color="#575e71"
            style={{ fontSize: '12px' }}
            onClick={() => {
              closeModal && closeModal()
            }}
          />
        </CenterFlex>
      </BetweenFlex>

      <ColumnFlex style={{ minHeight: '40vh' }} padding="10px">
        <Com publicState={publicState} />
      </ColumnFlex>
    </AnimatedF>
  )
}

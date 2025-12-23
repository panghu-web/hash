import React, { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BetweenFlex, StartFlex, Text, CenterFlex } from 'components/El'
import { NoData } from 'components/Filter'
import IconFont from 'components/IconFont'
import { setShowModal } from 'slices/ui'
import CancelLotteryBetModal from 'components/CancelLotteryBetModal'
import { GameBlockLayout } from '../../components/GameLayoutCom'
import Loading from 'components/Loading'
import { Toast } from 'antd-mobile'
import { betLongDragon } from 'slices/lottery'
import { DesktopLottsDetails, LottTrend } from 'components/BetDetails'
import CurrencyIcon from 'components/CurrencyIcon'
import { navigate } from '@reach/router'

export default props => {
  const {
    isBetLotteryLoading,
    ruleMap,
    lotteryGamesMap,
    loading
  } = useSelector(state => state.lottery)
  const { longDragonState = {} } = props
  const { refresh, recentlyBetLogsList = [] } = longDragonState
  const tabData = useMemo(
    () => [
      {
        label: '近期投注',
        value: 'bet'
      }
    ],
    []
  )
  const dispatch = useDispatch()
  const handleSubmit = item => {
    if (isBetLotteryLoading) return
    const _data = lotteryGamesMap?.[item?.game_name] || {}
    const _ruleMap = ruleMap[_data?.group_rule]
    dispatch(
      betLongDragon({
        bet_contents: [
          {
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
            game_id: _data?.game_id,
            currency: Number(item.currency),
            bet_multiple: [
              {
                bet_amount: item?.bet_amount,
                multiple: item?.bet_content?.bet_multiple?.multiple
              }
            ]
          }
        ]
      })
    )
      .then(res => {
        Toast.success('下注成功', 2)
        refresh()
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }

  const handleCancel = item => {
    dispatch(
      setShowModal({
        type: 'CancelLotteryBetModal',
        extra: { maxWidth: '500px', item }
      })
    )
  }

  const columns = [
    {
      label: '参与游戏',
      width: '12%',
      field: 'game_name',
      render: ({ item }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="16px"
            lineHeight="20px"
            textAlign="center"
            style={{ wordBreak: 'break-all' }}
          >
            {lotteryGamesMap?.[item?.game_name]?.alias || item?.game_name}
          </Text>
        )
      }
    },
    {
      label: '下注区域',
      width: '14%',
      render: ({ item }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="16px"
            lineHeight="20px"
            textAlign="center"
            style={{ wordBreak: 'break-all' }}
          >
            {item?.bet_content?.bet_content?.rule_full_name}
          </Text>
        )
      }
    },
    {
      label: '期号',
      width: '14%',
      render: ({ item }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="16px"
            lineHeight="20px"
            textAlign="center"
            style={{ wordBreak: 'break-all' }}
          >
            {item?.periods?.slice?.(-10)}
          </Text>
        )
      }
    },
    {
      label: '投注号码',
      width: '20%',
      render: ({ item }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="16px"
            lineHeight="20px"
            textAlign="center"
            // style={{ wordBreak: 'break-all' }}
            style={{
              //  wordBreak: 'break-all',
              whiteSpace: 'nowrap' /* 禁止换行 */,
              overflow: 'hidden' /* 隐藏溢出内容 */,
              textOverflow: 'ellipsis' /* 显示省略号 */
            }}
          >
            {item?.bet_content?.bet_content?.bet_content}
          </Text>
        )
      }
    },
    {
      label: '下注金额',
      width: '8%',
      render: ({ item, filters }) => {
        return (
          <>
            <CurrencyIcon type={item?.currency} width="12px" />
            <Text marginLeft="5px" fontSize="14px" color="active">
              {item?.bet_amount}
            </Text>
          </>
        )
      }
    },
    {
      label: '返还金额',
      width: '8%',
      render: ({ item, filters }) => {
        return (
          <>
            <CurrencyIcon type={item?.currency} width="12px" />
            <Text marginLeft="5px" fontSize="14px" color="active">
              {item?.payout_amount}
            </Text>
          </>
        )
      }
    },
    {
      label: '中奖情况',
      width: '12%',
      render: ({ item }) => {
        return <LottTrend item={item} />
      }
    },
    {
      label: '操作',
      width: '12%',
      render: ({ item }) => (
        <>
          <IconFont
            className="icon-xxx"
            color="#6476a0"
            style={{ fontSize: '16px', cursor: 'pointer' }}
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'Message',
                  extra: {
                    title: `${item.game_name}-投注记录`,
                    maxWidth: '740px',
                    Custom: (
                      <StartFlex height="auto">
                        <DesktopLottsDetails
                          item={item}
                          handleCancel={handleCancel}
                        />
                      </StartFlex>
                    )
                  }
                })
              )
            }}
            mr="3px"
          />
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
      )
    }
  ]
  return (
    <GameBlockLayout
      style={{
        marginTop: '10px',
        position: 'relative',
        width: '100%',
        height: 'auto',
        borderRadius: '0 0 6px 6px'
      }}
    >
      <CenterFlex
        height="40px"
        color="#575e71"
        fontSize="16px"
        borderBottom="solid 1px #e7ebf9"
        borderRadius="6px 6px 0 0"
        bg="#fff"
        style={{
          minHeight: '40px',
          position: 'sticky',
          top: 0
        }}
      >
        {tabData.map((s, i) => {
          const active = true
          return (
            <CenterFlex
              key={i}
              width="65px"
              color={active ? 'active' : '#6476a0'}
              fontSize="14px"
              margin="0 20px"
              borderBottom={
                active ? '3px solid #4080ff' : '3px solid transparent'
              }
            >
              {s.label}
            </CenterFlex>
          )
        })}
        <CenterFlex
          width="65px"
          color="#4080FF"
          fontSize="14px"
          style={{
            cursor: 'pointer',
            position: 'absolute',
            right: '5px',
            top: 0
          }}
          onClick={() => {
            navigate(`/user/betRecord`)
          }}
        >
          查看更多
        </CenterFlex>
      </CenterFlex>

      <StartFlex
        flexDirection="column"
        height="auto"
        minHeight="200px"
        padding="0 0 10px"
        bg="#fff"
        borderRadius="0 0 6px 6px"
        style={{
          position: 'relative',
          maxHeight: '440px',
          overflow: 'auto',
          scrollbarWidth: 'none',
          '-ms-overflow-style': 'none'
        }}
      >
        <BetweenFlex
          style={{
            minHeight: '40px',
            position: 'sticky',
            top: 0,
            background: '#fff'
          }}
          height="40px"
          borderBottom="1px dashed #e7ebf9"
        >
          {columns.map((s, i) => {
            return (
              <CenterFlex
                key={i}
                width={s.width}
                fontSize="16px"
                color="#575e71"
              >
                {s.label}
              </CenterFlex>
            )
          })}
        </BetweenFlex>
        {recentlyBetLogsList?.length ? (
          recentlyBetLogsList?.map((item, index) => {
            return (
              <BetweenFlex
                key={index}
                minHeight="40px"
                height="auto"
                padding="5px 0"
              >
                {columns.map((s, i) => {
                  const { width, field, render } = s
                  return (
                    <CenterFlex key={i} width={width}>
                      {render ? (
                        render({
                          item,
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
        <CancelLotteryBetModal fetchData={refresh} />
      </StartFlex>
    </GameBlockLayout>
  )
}

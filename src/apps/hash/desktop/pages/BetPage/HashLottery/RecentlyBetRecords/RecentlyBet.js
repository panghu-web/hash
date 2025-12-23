import React from 'react'
import { useDispatch } from 'react-redux'
import { BetweenFlex, StartFlex, Text, CenterFlex } from 'components/El'
import { NoData } from 'components/Filter'
import IconFont from 'components/IconFont'
import { setShowModal } from 'slices/ui'
import CancelLotteryBetModal from 'components/CancelLotteryBetModal'
import Loading from 'components/Loading'
import { DesktopLottsDetails, LottTrend } from 'components/BetDetails'
import CurrencyIcon from 'components/CurrencyIcon'
import { useRecentlyBet } from 'hooks/useRecentlyBet'

export default props => {
  const {
    list,
    loading,
    handleSubmit,
    handleCancel,
    lotteryGamesMap,
    fetchData
  } = useRecentlyBet(props)
  const dispatch = useDispatch()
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
    <StartFlex
      flexDirection="column"
      height="auto"
      minHeight="200px"
      padding="0 0 10px"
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
            <CenterFlex key={i} width={s.width} fontSize="16px" color="#575e71">
              {s.label}
            </CenterFlex>
          )
        })}
      </BetweenFlex>
      {list?.length ? (
        list?.map((item, index) => {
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
      <CancelLotteryBetModal fetchData={fetchData} />
    </StartFlex>
  )
}

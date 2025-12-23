import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Text } from 'components/El'
import { Toast } from 'antd-mobile'
import { fetchWebBetsTeam, fetchWebBets } from 'slices/hash'
import { formatDateTime } from 'utils'
import CurrencyIcon from 'components/CurrencyIcon'
import { LottTrend } from 'components/BetDetails'

export default ({ item, isAutoFetch = true, isTeam = false }) => {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()

  //完成金额
  const doneAmount = useMemo(
    () =>
      list
        .reduce(
          (pre, cur) =>
            pre +
            ([2, 3, 4].includes(cur.status) ? Number(cur?.bet_amount) : 0),
          0
        )
        ?.toFixed(2),
    [list]
  )
  //取消期数
  const cancelList = useMemo(
    () => list.filter(s => [5, 7].includes(s.status)),
    [list]
  )
  //取消金额
  const cancelAmount = useMemo(
    () =>
      cancelList
        .reduce((pre, cur) => pre + Number(cur?.bet_amount), 0)
        ?.toFixed(2),
    [cancelList]
  )
  //剩余期数
  const remainingList = useMemo(() => list.filter(s => s.status === 1), [list])

  const fetctAction = useMemo(
    () => (isTeam ? fetchWebBetsTeam : fetchWebBets),
    [isTeam]
  )

  const fetchList = useCallback(async () => {
    if (loading) return
    setLoading(true)
    try {
      const res = await dispatch(
        fetctAction({
          filters: { chase_order_no: item?.order_no },
          page: 1,
          limit: 299
        })
      )
      setList(res.data)
    } catch (error) {
      error && Toast.fail(error.message, 2)
    } finally {
      setLoading(false)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, item?.order_no])

  useEffect(() => {
    isAutoFetch && fetchList()
  }, [fetchList, isAutoFetch])

  const columns = [
    {
      label: '期号',
      width: '23%',
      render: ({ row }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="14px"
            lineHeight="20px"
            textAlign="center"
            style={{ wordBreak: 'break-all' }}
          >
            {row?.periods?.slice?.(-10)}
          </Text>
        )
      }
    },
    {
      label: '倍数',
      width: '18%',
      render: ({ row }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="14px"
            lineHeight="20px"
            textAlign="center"
            style={{ wordBreak: 'break-all' }}
          >
            {row?.bet_content?.bet_content?.multiple}
          </Text>
        )
      }
    },
    {
      label: '金额',
      width: '18%',
      render: ({ row, filters }) => {
        return (
          <>
            <CurrencyIcon type={row?.currency} width="12px" />
            <Text marginLeft="5px" fontSize="14px" color="active">
              {row?.bet_amount}
            </Text>
          </>
        )
      }
    },
    {
      label: '投注时间',
      width: '23%',
      render: ({ row }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="14px"
            lineHeight="20px"
            textAlign="center"
            style={{ wordBreak: 'break-all' }}
          >
            {formatDateTime(row?.created)}
          </Text>
        )
      }
    },
    {
      label: '中奖情况',
      width: '23%',
      render: ({ row }) => {
        return <LottTrend item={row} />
      }
    }
  ]

  return {
    loading,
    item,
    list,
    cancelList,
    cancelAmount,
    doneAmount,
    remainingList,
    columns,
    fetchList
  }
}

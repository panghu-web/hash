import React, { useEffect, useState, useCallback, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import InfiniteScroll from 'react-infinite-scroll-component'
import { Select, DatePicker, Radio } from 'antd'
import moment from 'moment'
import { lotteryQueryStatusList } from 'enum'
import { BetweenFlex, StartFlex, Text, CenterFlex } from 'components/El'
import { NoData, timeList, currencyDefaultList } from 'components/Filter'
import { fetchWebBets } from 'slices/hash'
import { setShowModal } from 'slices/ui'
import CancelLotteryBetModal from 'components/CancelLotteryBetModal'
import Loading from 'components/Loading'
import { Toast } from 'antd-mobile'
import { formatDateTime } from 'utils'
import { GameBlockLayout } from '../components/GameLayoutCom'
import { DesktopLottsDetails, LottTrend } from 'components/BetDetails'
import CurrencyIcon from 'components/CurrencyIcon'

const { RangePicker } = DatePicker
const { Option } = Select

export default props => {
  const { loading } = useSelector(state => state.lottery)
  const { publicState } = props
  const { data, updateCount, updateBetSlip } = publicState
  const [list, setList] = useState([])
  const dispatch = useDispatch()
  const columns = [
    { label: '注单编号', width: '7%', field: 'id' },
    { label: '参与游戏', width: '8%', field: 'game_name' },
    {
      label: '下注区域',
      width: '12%',
      render: ({ item }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="13px"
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
      width: '11%',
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
      label: '下注时间',
      width: '12%',
      render: ({ item }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="13px"
            lineHeight="20px"
            textAlign="center"
          >
            {formatDateTime(item?.created)}
          </Text>
        )
      }
    },
    {
      label: '倍数模式',
      width: '8%',
      render: ({ item }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="13px"
            lineHeight="20px"
            textAlign="center"
            style={{ wordBreak: 'break-all' }}
          >
            {item?.bet_content?.mode}
          </Text>
        )
      }
    },
    { label: '下注金额', width: '8%', field: 'bet_amount' },
    {
      label: '投注号码',
      width: '18%',
      render: ({ item }) => {
        return (
          <Text
            color="#6476a0"
            fontSize="13px"
            lineHeight="20px"
            textAlign="center"
            style={{ wordBreak: 'break-all' }}
          >
            {item?.bet_content?.bet_content?.bet_content}
          </Text>
        )
      }
    },
    { label: '返还金额', width: '8%', field: 'payout_amount' },
    {
      label: '中奖情况',
      width: '8%',
      render: ({ item }) => {
        return <LottTrend item={item} />
      }
    }
  ]
  const [filters, setFilters] = useState({ bet_time_dr: timeList[0]?.value })
  const reset = useCallback(() => {
    setList([])
    setPage(1)
  }, [])

  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
    reset()
  }
  const [status, setStatus] = useState(null)
  const [hasMore, setHasMore] = useState(true)
  const [page, setPage] = useState(1)

  const refresh = useCallback(() => {
    hasMore && setPage(p => p + 1)
  }, [hasMore])

  const fetchData = useCallback(
    async (type = 'load') => {
      try {
        const params = {
          page,
          limit: 15,
          filters: {
            ...{
              game_name: data.game_name
            },
            ...filters
          }
        }
        if ('refresh' === type) {
          params.page = 1
          params.limit = list.length
        }
        const res = await dispatch(fetchWebBets(params))
        console.log('=======res', res)
        if ('refresh' === type) {
          setList(arr => res.data)
        } else {
          const _list = list.concat(res.data)
          setList(_list)
          setHasMore(_list.length < res.count)
        }
      } catch (error) {
        error && Toast.fail(error.message || '错误', 2)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dispatch, data.game_name, page, filters]
  )

  const handleCancel = item => {
    dispatch(
      setShowModal({
        type: 'CancelLotteryBetModal',
        extra: { maxWidth: '500px', item, fetchData }
      })
    )
  }
  const debounceTimer = useRef(null)
  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current)
    debounceTimer.current = setTimeout(() => {
      fetchData('refresh')
    }, 1000)
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updateCount, updateBetSlip])

  useEffect(() => {
    fetchData()
  }, [fetchData])
  return (
    <GameBlockLayout
      style={{
        position: 'relative',
        padding: '10px',
        marginTop: '10px'
      }}
    >
      <StartFlex height="auto" pl="200px">
        <Select
          value={filters.currency || null}
          style={{ width: 200 }}
          onChange={v => {
            setFilterValue('currency', v)
          }}
        >
          {currencyDefaultList.map((s, i) => {
            return (
              <Option value={s.value} key={i}>
                {s.value !== undefined && s.value !== null && (
                  <CurrencyIcon type={s.value} width="14px" mr="4px" />
                )}
                {s.name}
              </Option>
            )
          })}
        </Select>
        <Select
          value={status}
          style={{ width: 200, marginLeft: '50px' }}
          onChange={v => {
            setStatus(v)
            const _v = v?.split ? v?.split(',')?.map(s => Number(s)) : v
            setFilterValue('status_in', _v)
          }}
        >
          {lotteryQueryStatusList.map((s, i) => {
            return (
              <Option value={s.value} key={i}>
                {s.name}
              </Option>
            )
          })}
        </Select>
      </StartFlex>
      <StartFlex height="auto" mt="10px" mb="10px">
        <StartFlex justifyContent="flex-end" width="200px">
          <Text color="#575e71" fontSize="13px" mr="10px">
            时间
          </Text>
        </StartFlex>
        <RangePicker
          onChange={(date, dateString) => {
            setFilterValue('bet_time_dr', dateString?.join('~'))
          }}
          allowClear={false}
          suffixIcon={<></>}
          value={filters?.bet_time_dr
            ?.split('~')
            .map(s => moment(s, 'YYYY-MM-DD'))}
          format={'YYYY-MM-DD'}
        />
        <Radio.Group
          value={filters?.bet_time_dr}
          style={{
            marginLeft: '50px'
          }}
          onChange={e => {
            setFilterValue('bet_time_dr', e.target.value)
          }}
        >
          {timeList.map((s, i) => {
            return (
              <Radio.Button value={s.value} key={i}>
                {s.label}
              </Radio.Button>
            )
          })}
        </Radio.Group>
      </StartFlex>
      <BetweenFlex
        height="40px"
        border="1px solid #6476A0"
        borderBottom="none"
        borderRadius="6px 6px 0 0"
        bg="#8BB6ED"
      >
        {columns.map((s, i) => {
          return (
            <CenterFlex key={i} width={s.width} fontSize="13px" color="#575e71">
              {s.label}
            </CenterFlex>
          )
        })}
      </BetweenFlex>

      {list?.length ? (
        <div
          style={{
            width: '100%',
            borderRadius: ' 0 0 6px 6px',
            borderLeft: '1px solid #6476A0',
            borderBottom: '1px solid #6476A0',
            borderRight: '1px solid #6476A0',
            boxSizing: 'border-box'
          }}
        >
          <InfiniteScroll
            dataLength={list?.length}
            next={refresh}
            hasMore={hasMore}
            loader={
              <CenterFlex
                height="80px"
                style={{
                  position: 'relative'
                }}
              >
                <Loading color="#4080FF" />
              </CenterFlex>
            }
            endMessage={<CenterFlex height="40px">没有更多数据了</CenterFlex>}
          >
            {list?.map((item, index) => {
              return (
                <BetweenFlex
                  key={index}
                  minHeight="40px"
                  height="auto"
                  padding="5px 0"
                  borderBottom={`1px solid #C5CEE0`}
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    dispatch(
                      setShowModal({
                        type: 'Message',
                        extra: {
                          title: `${data.game_name}-投注记录`,
                          maxWidth: '760px',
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
                            fontSize="13px"
                            lineHeight="20px"
                            textAlign="center"
                            style={{ wordBreak: 'break-all' }}
                          >
                            {item?.[field]}
                          </Text>
                        )}
                      </CenterFlex>
                    )
                  })}
                </BetweenFlex>
              )
            })}
          </InfiniteScroll>
        </div>
      ) : loading ? (
        <Loading color="#4080FF" />
      ) : (
        <NoData />
      )}
      <CancelLotteryBetModal fetchData={fetchData} />
    </GameBlockLayout>
  )
}

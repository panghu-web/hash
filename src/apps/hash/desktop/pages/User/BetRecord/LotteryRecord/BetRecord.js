import React, { useEffect, useState, useCallback, useMemo } from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, BetweenFlex, Text, Flex } from 'components/El'
import { CURRENCY_UNIT, lotteryQueryStatusList, resultColorMap } from 'enum'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { useTranslation } from 'react-i18next'
import { fetchWebBets, fetchWebBetTotal } from 'slices/hash'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import { copyTextToClipboard, formatTime } from 'utils'
import { NoData, desktopTimeOptions } from 'components/Filter'
import { betLottery } from 'slices/lottery'
import useSoundEffects from 'hooks/useSoundEffects'
import { DesktopLottsDetails, LottTrend } from 'components/BetDetails'
import CurrencyIcon from 'components/CurrencyIcon'
import useFetchList from 'hooks/useFetchList'
import { Pagination } from 'antd'
import IconFont from 'components/IconFont2'
import { setShowModal } from 'slices/ui'
import CancelLotteryBetModal from 'components/CancelLotteryBetModal'
import { Tooltip, Icon } from 'antd'
import {
  DesktopCurrency,
  DesktopLotteryGameSelect,
  DesktopBetStatus,
  DesktopBetNumber,
  DesktopDateSelect,
  DesktopActionButtons
} from '../../../../components/DesktopFilter'

const Container = styled(StartFlex)`
  flex-direction: column;
  height: auto;
  padding: 0 0 10px;
  .ant-calendar-range-picker-input {
    font-size: 12px;
    width: 46%;
  }
`
const columns = [
  {
    label: '注单编号',
    width: '12%',
    render: ({ item }) => {
      return (
        <CenterFlex
          onClick={() => {
            copyTextToClipboard(item?.id)
            Toast.success('复制成功', 1)
          }}
          style={{
            cursor: 'pointer'
          }}
        >
          <Text color="#575e71" fontSize="12px" mr="6px">
            {item?.id}
          </Text>
          <IconFont
            className={'icon-copy1'}
            color="active"
            style={{ fontSize: '12px' }}
          />
        </CenterFlex>
      )
    }
  },
  {
    label: '参与游戏',
    width: '12%',
    render: ({ item, lotteryGamesMap }) => {
      return (
        <CenterFlex>
          <Text color="#575e71" fontSize="12px">
            {lotteryGamesMap?.[item?.game_name]?.alias || item?.game_name}
          </Text>
        </CenterFlex>
      )
    }
  },
  {
    label: '下注区域',
    width: '14%',
    render: ({ item }) => {
      return (
        <Text fontSize="12px" color={'#575e71'}>
          {item?.bet_content?.bet_content?.rule_full_name}
        </Text>
      )
    }
  },
  {
    label: '中奖情况',
    width: '12%',
    render: ({ item }) => {
      return item?.status === 16 ? (
        <Tooltip title="注单因以太坊问题取消，已退还扣除派彩后的下注金额">
          <LottTrend item={item} />
          <Icon
            type="info-circle"
            style={{ fontSize: '14px', color: resultColorMap[item?.status] }}
          />
        </Tooltip>
      ) : (
        <LottTrend item={item} />
      )
    }
  },
  {
    label: '下注金额',
    width: '12%',
    render: ({ item }) => {
      return (
        <CenterFlex>
          <Text color="active" fontSize="12px" mr="6px">
            {item?.bet_amount}
          </Text>
          <CurrencyIcon type={item?.currency} />
        </CenterFlex>
      )
    }
  },
  {
    label: '返还金额',
    width: '12%',
    render: ({ item }) => {
      const rValue = item?.payout_amount
      return (
        <CenterFlex>
          <Text
            fontSize="12px"
            fontWeight="500"
            color={rValue >= 0 ? '#24b3a2' : '#ff3636'}
            mr="6px"
          >
            {rValue}
          </Text>
          <CurrencyIcon type={item?.currency} />
        </CenterFlex>
      )
    }
  },
  {
    label: '下注时间',
    width: '16%',
    render: ({ item }) => {
      return (
        <CenterFlex flexDirection="column">
          <Text color="#575e71" fontSize="12px">
            {formatTime(item?.created, 'YYYY-MM-DD')}
          </Text>
          <Text color="#575e71" fontSize="12px">
            {formatTime(item?.created, 'HH:mm:ss')}
          </Text>
        </CenterFlex>
      )
    }
  },
  {
    label: '操作',
    width: '10%',
    render: ({ item, dispatch, handleCancel, handleSubmit }) => {
      return (
        <CenterFlex>
          <IconFont
            className="icon-xxx"
            style={{ fontSize: '14px', cursor: 'pointer', marginRight: '6px' }}
            color={'#575e71'}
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
          />
          {item?.status === 1 ? (
            <IconFont
              className="icon-a-1"
              color="#575e71"
              style={{ fontSize: '18px', cursor: 'pointer' }}
              onClick={() => {
                handleCancel(item)
              }}
            />
          ) : (
            <IconFont
              className="icon-transcoding_fill"
              color="#575e71"
              style={{ fontSize: '18px', cursor: 'pointer' }}
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'Message',
                    extra: {
                      maxWidth: '500px',
                      message: `您是否要再来一注？`,
                      onConfirm: () => {
                        handleSubmit && handleSubmit(item)
                      },
                      onCancel: () => {}
                    }
                  })
                )
              }}
            />
          )}
        </CenterFlex>
      )
    }
  }
]

const ResultItem = ({ item, index, handleSubmit }) => {
  const dispatch = useDispatch()
  const handleCancel = item => {
    dispatch(
      setShowModal({
        type: 'CancelLotteryBetModal',
        extra: { maxWidth: '500px', item }
      })
    )
  }
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  return (
    <BetweenFlex height="40px">
      {columns.map((s, i) => {
        const { width, field, color, render } = s
        return (
          <CenterFlex key={i} width={width}>
            {render ? (
              render({
                item,
                index,
                option: s,
                dispatch,
                handleCancel,
                handleSubmit,
                lotteryGamesMap
              })
            ) : (
              <Text
                color={color || '#575e71'}
                fontSize="12px"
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
}

const Filter = props => {
  const { QueryTargetTab = null } = props
  return (
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex height="auto" margin="5px 0">
        {QueryTargetTab}
        <DesktopCurrency {...props} />
        <DesktopLotteryGameSelect {...props} />
      </BetweenFlex>
      <StartFlex height="auto">
        <DesktopBetStatus {...props} opctions={lotteryQueryStatusList} />
        <StartFlex width="15px" />
        <DesktopBetNumber {...props} />
      </StartFlex>
      <BetweenFlex height="auto" mt="5px">
        <DesktopDateSelect {...props} DateField="bet_time_dr" />
        <DesktopActionButtons {...props} DateField="bet_time_dr" />
      </BetweenFlex>
    </StartFlex>
  )
}

const Result = ({ res, handleSubmit }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} index={i} handleSubmit={handleSubmit} />
      ))}
    </>
  )
}

const Total = ({ total, filters }) => {
  const { t } = useTranslation()
  return (
    <StartFlex
      height="auto"
      flexDirection="column"
      padding="10px 0 10px 30px"
      borderRadius="8px"
      border="1px solid  #e7eaf9"
      mt="10px"
      bg="#f6f9fe"
    >
      {Object.keys(CURRENCY_UNIT).map(s => {
        const item = total.find(o => Number(o.currency) === Number(s)) || {}
        return (
          <BetweenFlex height="22px" key={s}>
            <StartFlex width="auto" minWidth="150px">
              <CurrencyIcon type={s} width="12px" height="auto" />
              <Text color="#575e71" fontSize="11px" fontWeight="500" ml="4px">
                {CURRENCY_UNIT[s]}
              </Text>
            </StartFlex>
            <StartFlex width="auto" minWidth="150px">
              <Text color="#6476a0" fontSize="11px">
                {t('总投注(单)')}
              </Text>
              <Text color="active" fontSize="11px" fontWeight="500" ml="4px">
                {item?.bet_num || 0}
              </Text>
            </StartFlex>
            <StartFlex width="auto" minWidth="150px">
              <Text color="#6476a0" fontSize="11px">
                {t('有效投注')}
              </Text>
              <Text color="active" fontSize="11px" fontWeight="500" ml="4px">
                {item?.bet_amount || 0}
              </Text>
            </StartFlex>
            <StartFlex width="auto" minWidth="150px">
              <Text color="#6476a0" fontSize="11px">
                {t('输赢总计')}
              </Text>
              <Text
                color={item?.net_amount > 0 ? '#25b3a2' : '#ff3636'}
                fontSize="11px"
                fontWeight="500"
                ml="4px"
              >
                {item?.net_amount > 0 ? '+' : ''}
                {item?.net_amount || 0}
              </Text>
            </StartFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}

export default ({ QueryTargetTab = null }) => {
  const { t } = useTranslation()
  const { lotteryGamesMap, isBetLotteryLoading, ruleMap } = useSelector(
    state => state.lottery
  )
  const game_name_in = useMemo(
    () => [...Object.keys(lotteryGamesMap).map(k => k)],
    [lotteryGamesMap]
  )
  const location = useLocation()
  const { game_name } = parse(location.search)
  const state = useFetchList({
    action: fetchWebBets,
    onError: e => {
      Toast.fail(e?.message, 1.5)
    },
    initialFilters: {
      game_name_in,
      bet_time_dr: desktopTimeOptions[0]?.value,
      limit: 10,
      page: 1,
      ...(game_name ? { game_name } : {})
    }
  })
  const { list, loading, filters, setFilterValue, fetchData } = state
  const [total, setTotal] = useState([])
  const dispatch = useDispatch()
  const fetchTotal = useCallback(() => {
    const params = {
      filters: {
        bet_time_dr: filters.bet_time_dr,
        game_name_in,
        ...(filters.game_name ? { game_name: filters.game_name } : {}),
        ...(filters.rule_full_name
          ? { rule_full_name: filters.rule_full_name }
          : {})
      }
    }
    dispatch(fetchWebBetTotal(params))
      .then(res => {
        setTotal(res.data || [])
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }, [filters, dispatch, game_name_in])
  useEffect(() => {
    fetchTotal()
  }, [fetchTotal])

  function onShowSizeChange(current, pageSize) {
    setFilterValue('limit', pageSize)
  }
  function onChange(page, pageSize) {
    setFilterValue('page', page)
  }

  const { playSound } = useSoundEffects()
  const handleSubmit = item => {
    if (isBetLotteryLoading) return
    const data = lotteryGamesMap[item.game_name]
    const _ruleMap = ruleMap[data?.group_rule]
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
        game_id: data?.game_id,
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
        fetchData && fetchData()
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }

  return (
    <Container>
      <Filter {...state} QueryTargetTab={QueryTargetTab} />
      <Total total={total} filters={filters} />
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {t('个人列表')}
        </Text>
      </BetweenFlex>
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        minHeight="442px"
        mb="10px"
        borderRadius="8px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#fff 0, #fff 40px, #f6f9fe 40px, #f6f9fe 80px)'
        }}
      >
        <BetweenFlex height="40px">
          {columns.map((s, i) => {
            return (
              <CenterFlex
                key={i}
                width={s.width}
                color="#6476a0"
                fontSize="14px"
                lineHeight="40px"
              >
                {s.label}
              </CenterFlex>
            )
          })}
        </BetweenFlex>
        <Result res={{ data: list }} handleSubmit={handleSubmit} />
        {list.length === 0 && !loading && <NoData />}
        {loading && <ListLoading relativeParent="absolute" />}
      </Flex>

      {state?.total > filters.limit && (
        <Pagination
          showSizeChanger
          onShowSizeChange={onShowSizeChange}
          onChange={onChange}
          current={filters.page}
          total={state?.total}
          pageSize={filters.limit}
        />
      )}
      <CancelLotteryBetModal
        fetchData={() => {
          fetchData()
        }}
      />
    </Container>
  )
}

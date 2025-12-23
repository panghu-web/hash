import React, { useEffect, useState, useCallback } from 'react'
import { CenterFlex, StartFlex, BetweenFlex, Text, Flex } from 'components/El'
import {
  CURRENCY_UNIT,
  CURRENCY_RECORD_FIELDS,
  THIRD_GAME_PLATFORM_MAP,
  resultColorMap
} from 'enum'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { useTranslation } from 'react-i18next'
import { fetchTeamGamingBets } from 'slices/games'
import { fetchUserTeamBetGamesTotal } from 'slices/bets'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import { copyTextToClipboard, formatTime } from 'utils'
import { NoData, desktopTimeOptions } from 'components/Filter'
import { GamingRecordDetailCom } from 'components/BetDetails'
import CurrencyIcon from 'components/CurrencyIcon'
import useFetchList from 'hooks/useFetchList'
import { Pagination } from 'antd'
import IconFont from 'components/IconFont2'
import { setShowModal } from 'slices/ui'
import {
  DesktopCurrency,
  DesktopGamingSelect,
  DesktopBetStatus,
  DesktopBetNumber,
  DesktopAccount,
  DesktopDateSelect,
  DesktopActionButtons
} from '../../../../components/DesktopFilter'

const statusMap = {
  0: '下注中',
  1: '下注成功',
  2: '赢',
  3: '和',
  4: '输',
  5: '取消',
  6: '过期',
  7: '追单取消',
  8: '无效',
  9: '拒绝'
}
const statusList = [
  { name: '全部状态', label: '全部', value: null },
  ...Object.keys(statusMap).map(s => ({
    label: statusMap[s],
    value: [s]
  }))
]

const DefaultColumns = [
  {
    label: '账号',
    width: '12.5%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="14px">
          {item?.username}
        </Text>
      )
    }
  },
  {
    label: '注单编号',
    width: '12.5%',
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
    label: '平台',
    width: '12.5%',
    field: 'platform',
    render: ({ item }) => {
      return (
        <Text>{THIRD_GAME_PLATFORM_MAP[item?.platform] || item?.platform}</Text>
      )
    }
  },
  {
    label: '参与游戏',
    width: '12.5%',
    field: 'game_name'
  },
  {
    label: '注单状态',
    width: '12.5%',
    render: ({ item }) => {
      return (
        <Text fontSize="14px" color={resultColorMap[item?.status]}>
          {statusMap[item?.status]}
        </Text>
      )
    }
  },
  {
    label: '下注金额',
    width: '12.5%',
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
    width: '12.5%',
    render: ({ item }) => {
      const rValue = item?.status === 2 ? item?.payout_amount : item?.net_amount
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
    width: '12.5%',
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
  }
]

const ColumnsMap = {
  // OB: OBColumns
}

const ResultItem = ({ item, index, columns }) => {
  const dispatch = useDispatch()
  return (
    <BetweenFlex
      height="40px"
      onClick={() => {
        dispatch(
          setShowModal({
            type: 'Message',
            extra: {
              title: `详情`,
              maxWidth: '500px',
              Custom: (
                <GamingRecordDetailCom
                  item={item}
                  modelType={'web'}
                  isTeam={true}
                />
              )
            }
          })
        )
      }}
    >
      {columns.map((s, i) => {
        const { width, field, color, render } = s
        return (
          <CenterFlex key={i} width={width}>
            {render ? (
              render({
                item,
                index,
                option: s,
                dispatch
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

const Filter = ({ ...props }) => {
  const { QueryTargetTab = null } = props
  return (
    <StartFlex flexDirection="column" height="auto">
      <BetweenFlex height="auto" margin="5px 0">
        {QueryTargetTab}
        <DesktopCurrency {...props} width={230} />
        <DesktopGamingSelect {...props} width={230} />
      </BetweenFlex>
      <BetweenFlex height="auto">
        <DesktopBetStatus {...props} width={230} opctions={statusList} />
        <DesktopBetNumber {...props} width={230} />
        <DesktopAccount {...props} width={230} />
      </BetweenFlex>
      <BetweenFlex height="auto" mt="5px">
        <DesktopDateSelect {...props} DateField="bet_time_dr" />
        <DesktopActionButtons {...props} DateField="bet_time_dr" />
      </BetweenFlex>
    </StartFlex>
  )
}

const Result = ({ res, columns }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} index={i} columns={columns} />
      ))}
    </>
  )
}

const Total = ({ total }) => {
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
      {Object.keys(CURRENCY_UNIT).map((s, i) => {
        return (
          <BetweenFlex height="22px" key={i}>
            <StartFlex width="auto" minWidth="150px">
              <CurrencyIcon type={s} width="12px" height="auto" />
              <Text color="#575e71" fontSize="11px" fontWeight="500" ml="3px">
                {CURRENCY_UNIT[s]}
              </Text>
            </StartFlex>
            <StartFlex width="auto" minWidth="150px">
              <Text color="#6476a0" fontSize="11px">
                {t('总投注(单)')}
              </Text>
              <Text color="active" fontSize="11px" fontWeight="500" ml="4px">
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.total_bets] || 0}
              </Text>
            </StartFlex>
            <StartFlex width="auto" minWidth="150px">
              <Text color="#6476a0" fontSize="11px">
                {t('有效投注')}
              </Text>
              <Text color="active" fontSize="11px" fontWeight="500" ml="4px">
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.valid_amount] || 0}
              </Text>
            </StartFlex>
            <StartFlex width="auto" minWidth="150px">
              <Text color="#6476a0" fontSize="11px">
                {t('输赢总计')}
              </Text>
              <Text
                color={
                  total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] > 0
                    ? '#25b3a2'
                    : '#ff3636'
                }
                fontSize="11px"
                fontWeight="500"
                ml="4px"
              >
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] > 0
                  ? '+'
                  : ''}
                {total?.[CURRENCY_RECORD_FIELDS?.[s]?.net_amount] || 0}
              </Text>
            </StartFlex>
          </BetweenFlex>
        )
      })}
    </StartFlex>
  )
}

const platform_in = Object.keys(THIRD_GAME_PLATFORM_MAP).map(s => s)

export default ({ QueryTargetTab = null }) => {
  const location = useLocation()
  const { game_name } = parse(location.search)
  const state = useFetchList({
    action: fetchTeamGamingBets,
    initialFilters: {
      platform_in,
      bet_time_dr: desktopTimeOptions[0]?.value,
      limit: 10,
      page: 1,
      ...(game_name ? { platform: game_name } : {})
    }
  })
  const { list, loading, filters, setFilterValue } = state
  const [total, setTotal] = useState({})
  const dispatch = useDispatch()
  const fetchTotal = useCallback(() => {
    const params = {
      filters: {
        date_dr: filters.bet_time_dr,
        game_name_in: platform_in,
        ...(filters.platform ? { game_name: filters.platform } : {})
      }
    }
    dispatch(fetchUserTeamBetGamesTotal(params))
      .then(res => {
        setTotal(res.data?.[0] || {})
      })
      .catch(e => {
        Toast.fail(e.message, 1.5)
      })
  }, [filters, dispatch])
  useEffect(() => {
    fetchTotal()
  }, [fetchTotal])

  function onShowSizeChange(current, pageSize) {
    setFilterValue('limit', pageSize)
  }
  function onChange(page, pageSize) {
    setFilterValue('page', page)
  }

  const columns = ColumnsMap[filters?.platform] || DefaultColumns

  return (
    <StartFlex flexDirection="column" padding="10px 0" height="auto">
      <Filter {...state} QueryTargetTab={QueryTargetTab} />
      <Total total={total} filters={filters} />
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        minHeight="442px"
        mb="10px"
        mt="12px"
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
        <Result res={{ data: list }} filters={filters} columns={columns} />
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
    </StartFlex>
  )
}

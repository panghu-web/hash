import React, { useState, useCallback, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { CURRENCY_UNIT, lotteryQueryStatusList } from 'enum'
import { StartFlex, Flex, CenterFlex, BetweenFlex, Text } from 'components/El'
import { formatDateTime } from 'utils'
import { fetchWebBetTotalTeam } from 'slices/hash'
import { setShowModal } from 'slices/ui'
import { fetchChaseLogsTeam, cancelLottChase, chaseLott } from 'slices/lottery'
import { useSelector, useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  CurrencyFilter,
  StatusFilter,
  TimeFilter,
  timeList,
  TeamFilter,
  useFilter,
  LotteryGameFilter,
  LotteryRuleFilter
} from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import CancelLotteryBetModal from 'components/CancelLotteryBetModal'
import IconFont from 'components/IconFont'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import { DesktopChaseConfirm } from 'components/BetDetails'
import useSoundEffects from 'hooks/useSoundEffects'

const ResultItem = ({
  item,
  handleCancel,
  handleToDetails,
  dispatch,
  handleSubmit
}) => {
  const { t } = useTranslation()
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  return (
    <BetweenFlex
      height="auto"
      padding="10px"
      borderBottom="1px solid #eaf1ff"
      onClick={() => {
        handleToDetails(item)
      }}
    >
      <Flex flexDirection="column" width="auto">
        <StartFlex height="30px">
          <Text color="#575e71" fontSize="14px" fontWeight="bold">
            {lotteryGamesMap?.[item?.game_name]?.alias || item?.game_name}
          </Text>
          {item?.is_running ? (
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
          ) : (
            <Text fontSize="12px" color="#aab7cf" ml="5px">
              已结束
            </Text>
          )}
          <CenterFlex
            width={'60px'}
            height="22px"
            borderRadius="6px"
            bg="#e1f1ff"
            color="active"
            fontSize="12px"
            ml="5px"
            onClick={e => {
              e.stopPropagation()
              dispatch(
                setShowModal({
                  type: 'Message',
                  extra: {
                    maxWidth: '500px',
                    // onConfirm: () => {
                    //   handleSubmit && handleSubmit(item)
                    // },
                    Custom: props => {
                      return (
                        <DesktopChaseConfirm
                          {...props}
                          item={item}
                          dispatch={dispatch}
                          handleSubmit={handleSubmit}
                        />
                      )
                    }

                    // onCancel: () => {}
                  }
                })
              )
            }}
          >
            {t('再次投注')}
          </CenterFlex>
        </StartFlex>
        <Text color="#aab7cf" fontSize="12px" lineHeight="22px">
          玩法：{item?.rule_full_name}
        </Text>
        <Text color="#aab7cf" fontSize="12px" lineHeight="22px">
          时间：{formatDateTime(item?.created)}
        </Text>
        <Text color="#aab7cf" fontSize="12px" lineHeight="22px">
          状态：
          {item?.is_running ? (
            <Text color="active" fontSize="12px" lineHeight="22px">
              进行中
            </Text>
          ) : (
            <Text color="#aab7cf" fontSize="12px" lineHeight="22px">
              已结束
            </Text>
          )}
        </Text>
      </Flex>
      <IconFont
        className="icon-right"
        style={{ fontSize: '14px' }}
        color={'#aab7cf'}
      />
    </BetweenFlex>
  )
}
const Filter = props => {
  const { QueryTargetTab = null } = props
  const [dropdownVisible, setDropdownVisible] = useState(false)
  const [currentType, setCurrentType] = useState('')
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      padding="0 10px"
      bg="#fff"
      maxWidth="500px"
      style={{ position: 'fixed', top: '101px', zIndex: 1 }}
    >
      <BetweenFlex height="auto">
        {QueryTargetTab}
        <CurrencyFilter
          {...props}
          top="130px"
          width="30%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
        <StatusFilter
          {...props}
          TYPE="status_in"
          top="130px"
          width="30%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
          statusList={lotteryQueryStatusList}
        />
        <TeamFilter
          {...props}
          top="130px"
          width="auto"
          accountField="sub_agent_name"
          isTeam={true}
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
      <BetweenFlex height="auto" padding="5px 0">
        <LotteryGameFilter
          {...props}
          top="164px"
          width="32%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
        <LotteryRuleFilter
          {...props}
          top="164px"
          width="32%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />

        <TimeFilter
          {...props}
          unit=" 00:00:00"
          timeFiled="created_dr"
          top="164px"
          width="32%"
          dropdownVisible={dropdownVisible}
          setDropdownVisible={setDropdownVisible}
          currentType={currentType}
          setCurrentType={setCurrentType}
        />
      </BetweenFlex>
    </StartFlex>
  )
}
const Result = ({
  res,
  handleCancel,
  handleToDetails,
  handleSubmit,
  dispatch
}) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem
          key={i}
          item={s}
          handleCancel={handleCancel}
          handleToDetails={handleToDetails}
          dispatch={dispatch}
          handleSubmit={handleSubmit}
        />
      ))}
    </>
  )
}
const Total = ({ total, filters }) => {
  const { t } = useTranslation()
  return (
    <StartFlex height="auto" flexDirection="column" padding="0 0 5px">
      <BetweenFlex height="16px">
        <StartFlex width="15%" pl="10px">
          <Text color="#6476a0" fontSize="11px">
            {t('币种')}
          </Text>
        </StartFlex>
        <CenterFlex width="35%">
          <Text color="#6476a0" fontSize="11px">
            {t('总投注(单)')}
          </Text>
        </CenterFlex>
        <CenterFlex width="35%">
          <Text color="#6476a0" fontSize="11px">
            {t('有效投注')}
          </Text>
        </CenterFlex>
        <StartFlex width="15%" justifyContent="flex-end">
          <Text color="#6476a0" fontSize="11px">
            {t('输赢总计')}
          </Text>
        </StartFlex>
      </BetweenFlex>
      {Object.keys(CURRENCY_UNIT).map(s => {
        const item = total.find(o => Number(o.currency) === Number(s)) || {}
        return (
          <BetweenFlex height="16px" key={s}>
            <StartFlex width="15%">
              <CurrencyIcon type={s} width="12px" height="auto" />
              <Text color="#575e71" fontSize="11px" fontWeight="500" ml="3px">
                {CURRENCY_UNIT[s]}
              </Text>
            </StartFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {item?.bet_num || 0}
              </Text>
            </CenterFlex>
            <CenterFlex width="35%">
              <Text color="active" fontSize="11px" fontWeight="500">
                {item?.bet_amount || 0}
              </Text>
            </CenterFlex>
            <StartFlex width="15%" justifyContent="flex-end">
              <Text
                color={item?.net_amount > 0 ? '#25b3a2' : '#ff3636'}
                fontSize="11px"
                fontWeight="500"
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
  const { lotteryGamesMap, loading } = useSelector(state => state.lottery)
  const game_name_in = useMemo(
    () => [...Object.keys(lotteryGamesMap).map(k => k)],
    [lotteryGamesMap]
  )
  const location = useLocation()
  const { game_name } = parse(location.search)
  const state = useFilter({
    action: fetchChaseLogsTeam,
    timeFiled: 'created_dr',
    initialFilters: {
      game_name_in,
      ...(game_name ? { game_name } : {}),
      created_dr: timeList[0]?.value
    }
  })
  const { list, isFetching, filters, fetchData } = state
  const [total, setTotal] = useState([])
  const dispatch = useDispatch()
  const fetchTotal = useCallback(() => {
    const params = {
      filters: {
        bet_time_dr: filters.created_dr,
        game_name_in,
        ...(filters.game_name ? { game_name: filters.game_name } : {}),
        ...(filters.rule_full_name
          ? { rule_full_name: filters.rule_full_name }
          : {})
      }
    }
    dispatch(fetchWebBetTotalTeam(params))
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

  const handleCancel = item => {
    dispatch(
      setShowModal({
        type: 'Message',
        extra: {
          message: `您是撤销追号订单？`,
          onConfirm: () => {
            dispatch(cancelLottChase(item.order_no))
              .then(res => {
                Toast.success('操作成功', 1)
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
  const handleToDetails = item => {
    navigate('/user/chaseNumberBetDetails', { state: { item, isTeam: true } })
  }
  const { playSound } = useSoundEffects()

  const handleSubmit = data => {
    dispatch(chaseLott(data))
      .then(res => {
        playSound('bet')
        Toast.success('下注成功', 2)
        fetchData && fetchData('refresh')
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }
  return (
    <>
      <Filter {...state} QueryTargetTab={QueryTargetTab} />
      <StartFlex flexDirection="column" padding="10px" height="auto" mt="110px">
        <Total total={total} filters={filters} />
        <StartFlex
          bg="#fff"
          padding="0 10px"
          borderRadius="8px"
          flexDirection="column"
          style={{
            boxShadow: '0 0 12px 0 #cfdff0'
          }}
        >
          <Result
            res={{ data: list }}
            handleCancel={handleCancel}
            handleToDetails={handleToDetails}
            handleSubmit={handleSubmit}
            dispatch={dispatch}
          />
        </StartFlex>
        {isFetching && (
          <CenterFlex height="100px" color="#aab7cf" fontSize="14px">
            {t('正在加载')}...
          </CenterFlex>
        )}
        {list.length === 0 && <NoData />}
        {(isFetching || loading) && <ListLoading />}
      </StartFlex>
      <CancelLotteryBetModal fetchData={fetchData} />
    </>
  )
}

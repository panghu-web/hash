import React, { useCallback, useMemo, useRef, useState, useEffect } from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import moment from 'moment'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex,
  Img,
  ColumnFlex
} from 'components/El'
import {
  NoData,
  currencyDefaultList,
  desktopTimeOptions
} from 'components/Filter'
// import { ListLoading } from 'components/Loading'
import CurrencyIcon from 'components/CurrencyIcon'
import { Select, Input, Tooltip, Pagination, Radio, DatePicker } from 'antd'
import IconFont from 'components/IconFont2'
import { Toast } from 'antd-mobile'
import {
  fetchTeamInfo,
  fetchAllTeamData,
  updateTeamVip,
  fetchTeamInfoDetail
} from 'slices/agent'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal, setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { useClickAway } from 'ahooks'
import { createRateArray, geneRateArray, isNullConvetZero } from 'utils'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'
import {
  // CURRENCY_BALANCE,
  CURRENCY_C_FLOW_BALANCE,
  // CURRENCY_UNIT,
  DAY_SALARY_RATE
} from 'enum'
import Transfer from '../Transfer'
import CommisionExchangeModal from 'components/Exchange/Commision'
import DropdownSelect from 'components/DropdownSelect'
import Decimal from 'decimal.js'
import useFetchList from 'hooks/useFetchList'
import useStartBehavior from 'hooks/useStartBehavior'
// import { setCurrency } from 'slices/wallet'

const { RangePicker } = DatePicker
const { Option } = Select

const ScrollView = styled.div`
  width: 100%;
  max-height: 520px;
  overflow-y: auto;
  overflow-x: hidden;
`
const HiddenView = styled(StartFlex)`
  flex-wrap: wrap;
  height: ${p => (p.visible ? 'auto' : '50px')};
  overflow: hidden;
  transition: height 0.5s ease-in-out;
  &.expanded {
    height: auto;
  }
`

const TooltipGlobalStyle = createGlobalStyle`
  .ant-tooltip-inner {
    background-color: #575E71 !important;
    color: white;
    border-radius: 6px;
    padding: 10px 14px;
    font-size: 13px;
  }

  
  .ant-tooltip-arrow {
    border-top-color: #575E71 !important;
  }
`

const Settings = ({ item, refresh, filters = {} }) => {
  const dispatch = useDispatch()
  const { currency } = useSelector(state => state.wallet)
  return (
    <IconFont
      className="icon-yxsz"
      style={{ fontSize: '16px', cursor: 'pointer' }}
      color="#324558"
      ml="4px"
      onClick={() => {
        dispatch(
          fetchTeamInfoDetail({
            user_id: item.user_id,
            currency: filters?.currency || currency
          })
        )
          .then(res => {
            dispatch(
              setShowModal({
                type: 'SetRealtimeModal',
                extra: { item: res?.data || {}, refresh }
              })
            )
          })
          .catch(error => {
            Toast.fail(error.message || '获取失败')
          })
      }}
    />
  )
}
const Details = ({ item, refresh, filters = {} }) => {
  const dispatch = useDispatch()
  const { currency } = useSelector(state => state.wallet)
  return (
    <IconFont
      className="icon-Group"
      style={{ fontSize: '16px', cursor: 'pointer' }}
      color="#324558"
      ml="4px"
      onClick={() => {
        dispatch(
          fetchTeamInfoDetail({
            user_id: item.user_id,
            currency: filters?.currency || currency
          })
        )
          .then(res => {
            dispatch(
              setShowModal({
                type: 'VipDetailsModal',
                extra: { item: res?.data || {}, refresh, filters }
              })
            )
          })
          .catch(error => {
            Toast.fail(error.message || '获取失败')
          })
      }}
    />
  )
}

const Exchange = ({ item, refresh, filters = {} }) => {
  const { currency } = filters
  const user_id = item?.username
  return (
    <IconFont
      className="icon-duihuan"
      style={{ fontSize: '16px' }}
      color="#324558"
      ml="4px"
      onClick={() => {
        navigate('/user/envelope?tabIndex=Transfer', {
          state: { user_id, currency }
        })
      }}
    />
  )
}
// 团队整体汇总结果
const TeamSummary = ({ data = {} }) => {
  const { t } = useTranslation()
  const columns = useMemo(() => {
    return [
      { label: '充值', value: data.recharge_amount || '0' },
      { label: '提款', value: data.withdrawal_amount || '0' },
      {
        label: '总投注',
        value: data.valid_amount || '0',
        tooltip: `哈希${data.hash_valid_amount || '0'}
        /彩票${data.lott_valid_amount || '0'}
        /电子${data.slot_valid_amount || '0'}
        /百家乐${data.live_valid_amount || '0'}
        /体育${data.sport_valid_amount || '0'}
        /竞技${data.esport_valid_amount || '0'}
        `
      },
      {
        label: '总有效流水',
        value: data.valid_flow || '0',
        tooltip: `哈希${data.hash_valid_flow || '0'}
        /彩票${data.lott_valid_flow || '0'}
        /电子${data.slot_valid_flow || '0'}
        /百家乐${data.live_valid_flow || '0'}
        /体育${data.sport_valid_flow || '0'}
        /竞技${data.esport_valid_flow || '0'}
        `
      },
      {
        label: '总盈亏',
        value: data.real_net_amount || '0',
        tooltip: `哈希${data.hash_real_net_amount || '0'}
        /彩票${data.lott_real_net_amount || '0'}
        /电子${data.slot_real_net_amount || '0'}
        /百家乐${data.live_real_net_amount || '0'}
        /体育${data.sport_real_net_amount || '0'}
        /竞技${data.esport_real_net_amount || '0'}
        /活动${data.job_amount || '0'}
        `
      },
      {
        label: '总派奖',
        value: data.payout_amount || '0'
      },
      {
        label: '日结工资',
        value: data.day_fee_amount || '0',
        tooltip: `哈希${data.hash_flow_day_fee_amount || '0'}
        /彩票${data.lott_flow_day_fee_amount || '0'}
        /电子${data.day_fee_slot_amount || '0'}
        /百家乐${data.day_fee_live_amount || '0'}
        /体育${data.day_fee_sport_amount || '0'}
        /竞技${data.day_fee_esport_amount || '0'}`
      },
      {
        label: '实时工资',
        value: data.real_flow_amount || '0',
        tooltip: `哈希${data.hash_real_flow_amount ||
          '0'}/彩票${data.lott_real_flow_amount || '0'}`
      },
      {
        label: '赔率差额',
        value: data.odds_diff_amount || '0',
        tooltip: `哈希${data.hash_odds_diff_amount ||
          '0'}/彩票${data.lott_odds_diff_amount || '0'}`
      },
      { label: '活动', value: data.activity_amount || '0' },
      { label: '新增人数', value: data.level_1_diff_users || '0' }
    ]
  }, [data])
  return (
    <>
      <BetweenFlex borderLeft="3px solid #4080FF" padding="0 5px">
        <Text fontSize="20px" fontWeight="600" color="#575E71">
          {t('团队整体汇总结果')}
        </Text>
      </BetweenFlex>
      <StartFlex
        flexWrap="wrap"
        height="auto"
        bg="#f6f9fe"
        padding="6px 10px"
        borderRadius="8px"
        mt="10px"
      >
        {columns.map((item, index) => (
          <CenterFlex
            flexDirection="column"
            width={index >= 6 ? '20%' : '16.666666666666667%'}
            height="auto"
            padding="6px 0"
            key={index}
          >
            <Tooltip title={item.tooltip || ''}>
              <Text color="#909FBB" fontSize="13px">
                {t(item.label)}
              </Text>
            </Tooltip>
            <Text color="#575E71" fontSize="14px">
              {item.value}
            </Text>
          </CenterFlex>
        ))}
      </StartFlex>
    </>
  )
}
export const Total = ({
  real_flow_amount = '0.00',
  real_rate = 0,
  setShowBalanceModal,
  setShowCommisionModal,
  filters = {}
}) => {
  const { account_c } = useSelector(state => state.user)

  const { t } = useTranslation()
  const { currency } = filters
  const commissionBalance =
    account_c?.[CURRENCY_C_FLOW_BALANCE[currency]] || '0.00'

  const { startWithdrawToWallet } = useStartBehavior()
  const dispatch = useDispatch()
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      bg="#f6f9fe"
      padding="10px 15px"
      // boxShadow="0 0 12px 0 #cfdff0"
      borderRadius="8px"
      mt="10px"
      style={{
        gap: '15px'
      }}
    >
      <BetweenFlex height="auto">
        <StartFlex width="auto" style={{ gap: '10px' }}>
          <StartFlex
            style={{
              minWidth: '80px'
            }}
          >
            <Text color="#909FBB" fontSize="20px">
              {t('我的佣金')}
            </Text>
          </StartFlex>
          <StartFlex height="auto">
            <CurrencyIcon type={currency} width="18px" />

            <Text color="#575E71" fontSize="20px" ml="10px">
              {commissionBalance}
            </Text>
          </StartFlex>
        </StartFlex>

        <Text
          onClick={() => {
            navigate('/user/fund_details?tabIndex=withdrawal')
          }}
          color="#5180F6"
          fontSize="14px"
        >
          {t('提现明细')} &gt;
        </Text>
      </BetweenFlex>

      <BetweenFlex
        style={{
          gap: '10px'
        }}
      >
        <Button
          background="#24B3A2"
          onClick={() => {
            dispatch(
              setShowModal({
                type: 'SecurityLockTips',
                extra: {
                  current: '转为游戏余额',
                  affterSuccess: () => {
                    setShowBalanceModal(true)
                  }
                }
              })
            )
          }}
        >
          <Text color="#fff" fontSize="14px">
            {t('转为游戏余额')}
          </Text>
        </Button>
        <Button
          background="#5180F6"
          onClick={() => {
            startWithdrawToWallet()
          }}
        >
          <Text color="#fff" fontSize="14px">
            {t('提现至钱包')}
          </Text>
        </Button>
        {currency !== '0' && (
          <Button
            background="#D43030"
            onClick={() => {
              setShowCommisionModal(true)
            }}
          >
            <Text color="#fff" fontSize="14px">
              {t('兑换')}
            </Text>
          </Button>
        )}
      </BetweenFlex>
    </StartFlex>
  )
}

const SetRealtimeModalContent = ({ hideClick, extra = {} }) => {
  const { item = {}, f = () => {} } = extra

  const {
    agent_user_id,
    commission_fee_conf_id,
    commission_fee_hash_conf_id,
    agent_sub_rate,
    agent_sub_slot_rate,
    agent_sub_sport_rate,
    agent_sub_fish_rate,
    agent_sub_esport_rate,
    agent_sub_live_rate,
    agent_sub_poker_rate,
    agent_sub_lottery_rate,
    agent_sub_lott_rate,
    lott_odds,
    hash_odds
  } = item

  const {
    real_rate,
    loading,
    cfc_id,
    agent_commission_fee_confs,
    agent_commission_fee_confs_map,
    lott_odds: my_lott_odds,
    hash_odds: my_hash_odds,
    rate,
    hash_agent_commission_fee_confs,
    hash_agent_commission_fee_confs_map,
    hash_cfc_id
  } = useSelector(state => state.agent)

  const odds = useMemo(
    () => geneRateArray(lott_odds, my_lott_odds)?.reverse(),
    [lott_odds, my_lott_odds]
  )

  const hashOdds = useMemo(
    () => geneRateArray(hash_odds, my_hash_odds)?.reverse(),
    [hash_odds, my_hash_odds]
  )

  // 三方默认
  // const default_rates = [
  //   undefined,
  //   ...createRateArray(0.001, 0.01, 0.001).map(Number)
  // ]
  // 电竞
  const esport_rates = [
    undefined,
    ...createRateArray(0.001, rate.esport_rate, 0.001).map(Number)
  ]
  // 三方体育
  const sport_rates = [
    undefined,
    ...createRateArray(0.001, rate.sport_rate, 0.001).map(Number)
  ]
  const initialFilters = {
    lott_odds: lott_odds,
    hash_odds: hash_odds,
    sub_agent_id: agent_user_id,
    cfc_id: commission_fee_conf_id,
    hash_cfc_id: commission_fee_hash_conf_id,
    rate: agent_sub_rate,
    slot_rate: agent_sub_slot_rate,
    sport_rate: agent_sub_sport_rate,
    fish_rate: agent_sub_fish_rate,
    esport_rate: agent_sub_esport_rate,
    live_rate: agent_sub_live_rate,
    poker_rate: agent_sub_poker_rate,
    lottery_rate: agent_sub_lottery_rate,
    lott_rate: agent_sub_lott_rate
  }
  const [filters, setFilters] = useState(initialFilters)
  const setFilterValue = (field, value) => {
    if (value === undefined) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
  }

  const cfcIdRefDropdown = useRef(null)
  const [cfcIdVisible, setCfcIdVisible] = useState(false)
  useClickAway(() => {
    setCfcIdVisible(false)
  }, [cfcIdRefDropdown])
  const _agent_commission_fee_confs = useMemo(
    () => [
      {
        id: undefined
      },
      ...agent_commission_fee_confs
    ],
    [agent_commission_fee_confs]
  )
  const hashCfcIdRefDropdown = useRef(null)
  const [hashCfcIdVisible, setHashCfcIdVisible] = useState(false)
  useClickAway(() => {
    setHashCfcIdVisible(false)
  }, [hashCfcIdRefDropdown])

  const _hash_agent_commission_fee_confs = useMemo(
    () => [
      {
        id: undefined
      },
      ...hash_agent_commission_fee_confs
    ],
    [hash_agent_commission_fee_confs]
  )
  const cfcIdItem = useMemo(
    () => _agent_commission_fee_confs?.find(s => s.id === filters?.cfc_id),
    [_agent_commission_fee_confs, filters.cfc_id]
  )
  const hashCfcIdItem = useMemo(
    () =>
      _hash_agent_commission_fee_confs?.find(
        s => s.id === filters?.hash_cfc_id
      ),
    [_hash_agent_commission_fee_confs, filters.hash_cfc_id]
  )

  const dispatch = useDispatch()
  const handleSubmit = useCallback(async () => {
    if (loading) return
    // if (!filters.rate) {
    //   Toast.fail('请设置实时工资比列', 1)
    //   return
    // }
    try {
      const res = await dispatch(updateTeamVip(filters))
      await f()
      Toast.success(res.data?.message, 1)
      hideClick()
    } catch (e) {
      Toast.fail(e?.message, 2)
      hideClick()
    }
  }, [loading, dispatch, filters, f, hideClick])
  const listItem = useMemo(
    () => agent_commission_fee_confs?.find(s => s.id === filters?.cfc_id),
    [agent_commission_fee_confs, filters.cfc_id]
  )

  const isTopLevel = ['merchant'].includes(rate.user_type)
  return (
    <StartFlex flexDirection="column" height="auto" padding="0 10px">
      {Boolean(real_rate) && (
        <>
          <StartFlex color="#575e71" lineHeight="34px">
            哈希实时工资比例
          </StartFlex>
          <DropdownSelect
            marginBottom="0"
            options={[
              undefined,
              ...createRateArray(
                0.001,
                isTopLevel
                  ? new Decimal(real_rate).minus(new Decimal(0.001)).toNumber()
                  : real_rate,
                0.001
              ).map(Number)
            ]}
            selectedValue={filters.rate}
            setSelectedValue={e => {
              setFilterValue('rate', e)
            }}
            minValue={agent_sub_rate}
            name="哈希实时工资比例"
            labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
          />
        </>
      )}
      {Boolean(hash_cfc_id) && (
        <>
          <StartFlex color="#575e71" lineHeight="34px">
            哈希日结工资比例
            <Tooltip
              title={
                <>
                  团队有在七天内进行过充值，且当日在任一币种的投注额超过1000为有效人数
                </>
              }
            >
              <IconFont
                className="icon-wwc"
                color="active"
                style={{
                  fontSize: '12px',
                  marginLeft: '5px',
                  cursor: 'pointer'
                }}
              />
            </Tooltip>
          </StartFlex>
          <div
            ref={hashCfcIdRefDropdown}
            style={{
              width: '100%',
              position: 'relative'
            }}
          >
            <BetweenFlex
              height="34px"
              borderRadius="8px"
              border="1px solid #e7ebf9"
              bg="#f6f9fe"
              padding="10px"
              onClick={() => {
                setHashCfcIdVisible(!hashCfcIdVisible)
              }}
            >
              <StartFlex width="auto">
                {Boolean(hashCfcIdItem?.id) ? (
                  <Text color="#575e71" fontSize="12px" fontWeight="500">
                    哈希日结工资比例：{' '}
                    {DAY_SALARY_RATE[hashCfcIdItem?.rate]?.person}人{' '}
                    {hashCfcIdItem?.amount / 10000}万有效投注-
                    {(hashCfcIdItem?.rate * 100)?.toFixed(2)}%
                  </Text>
                ) : (
                  <Text color="#575e71" fontSize="12px" fontWeight="500">
                    哈希日结工资比例：未设置
                  </Text>
                )}
              </StartFlex>
              <Img
                src={require('assets/agent/sjx.png')}
                width="10px"
                height="auto"
                style={{
                  transform: `rotate(${hashCfcIdVisible ? '180deg' : '0deg'})`
                }}
              />
            </BetweenFlex>
            {hashCfcIdVisible && (
              <div
                style={{
                  // borderRadius: '6px',
                  background: '#f6f9fe',
                  border: '1px solid #e7ebf9',
                  height: 'auto',
                  width: '100%',
                  boxSizing: 'border-box',
                  position: 'absolute',
                  top: '35px',
                  left: '0',
                  zIndex: 1,
                  padding: '10px',
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}
              >
                {_hash_agent_commission_fee_confs
                  .filter(s =>
                    initialFilters?.hash_cfc_id
                      ? s.rate >=
                        hash_agent_commission_fee_confs_map[
                          initialFilters?.hash_cfc_id
                        ]?.rate
                      : true
                  )
                  .map((s, i) => {
                    const active = hashCfcIdItem?.id === s.id
                    return (
                      <BetweenFlex
                        key={i}
                        height="34px"
                        bg={active ? 'active' : 'transparent'}
                        padding="0 10px"
                        borderRadius="8px"
                        onClick={() => {
                          setHashCfcIdVisible(false)
                          setFilterValue('hash_cfc_id', s.id)
                        }}
                      >
                        <StartFlex width="auto">
                          <Text
                            color={active ? '#fff' : '#575e71'}
                            fontSize="12px"
                          >
                            {s.id === undefined
                              ? '哈希日结工资比例：未设置'
                              : `最低 ${
                                  DAY_SALARY_RATE[s?.rate]?.person
                                }人${s?.amount / 10000}万有效投注-${(
                                  s?.rate * 100
                                )?.toFixed(2)}%`}
                          </Text>
                        </StartFlex>
                      </BetweenFlex>
                    )
                  })}
              </div>
            )}
          </div>
        </>
      )}
      {Boolean(rate.lott_real_rate) && (
        <>
          <StartFlex color="#575e71" lineHeight="34px">
            彩票实时工资比例
          </StartFlex>
          <DropdownSelect
            marginBottom="0"
            options={[
              undefined,
              ...createRateArray(
                0.001,
                isTopLevel
                  ? new Decimal(rate.lott_real_rate)
                      .minus(new Decimal(0.001))
                      .toNumber()
                  : rate.lott_real_rate,
                0.001
              ).map(Number)
            ]}
            selectedValue={filters.lott_rate}
            setSelectedValue={e => {
              setFilterValue('lott_rate', e)
            }}
            minValue={agent_sub_lott_rate}
            name="彩票实时工资比例"
            labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
          />
        </>
      )}
      {Boolean(cfc_id) && (
        <>
          <StartFlex color="#575e71" lineHeight="34px">
            彩票日结工资比例
            <Tooltip
              title={
                <>
                  团队有在七天内进行过充值，且当日在任一币种的投注额超过1000为有效人数
                </>
              }
            >
              <IconFont
                className="icon-wwc"
                color="active"
                style={{
                  fontSize: '12px',
                  marginLeft: '5px',
                  cursor: 'pointer'
                }}
              />
            </Tooltip>
          </StartFlex>

          <div
            ref={cfcIdRefDropdown}
            style={{ width: '100%', position: 'relative' }}
          >
            <BetweenFlex
              height="40px"
              borderRadius="8px"
              border="1px solid #e7ebf9"
              bg="#f6f9fe"
              padding="10px"
              onClick={() => {
                // if (
                //   Math.max(...agent_commission_fee_confs.map(s => s.rate)) ===
                //   agent_commission_fee_confs_map[initialFilters?.cfc_id]?.rate
                // ) {
                //   return
                // }
                setCfcIdVisible(!cfcIdVisible)
              }}
            >
              <StartFlex width="auto">
                {Boolean(listItem) ? (
                  <Text color="#575e71" fontSize="12px" fontWeight="500">
                    彩票日结工资比例：最低
                    {DAY_SALARY_RATE[cfcIdItem?.rate]?.person}人{' '}
                    {cfcIdItem?.amount / 10000}万有效投注-
                    {(cfcIdItem?.rate * 100)?.toFixed(2)}%
                  </Text>
                ) : (
                  <Text color="#575e71" fontSize="12px" fontWeight="500">
                    彩票日结工资比例：未设置
                  </Text>
                )}
              </StartFlex>
              <Img
                src={require('assets/agent/sjx.png')}
                width="10px"
                height="auto"
                style={{
                  transform: `rotate(${cfcIdVisible ? '180deg' : '0deg'})`
                }}
              />
            </BetweenFlex>
            {cfcIdVisible && (
              <div
                style={{
                  // borderRadius: '6px',
                  background: '#f6f9fe',
                  border: '1px solid #e7ebf9',
                  height: 'auto',
                  width: '100%',
                  boxSizing: 'border-box',
                  position: 'absolute',
                  top: '45px',
                  left: '0',
                  zIndex: 1,
                  padding: '10px',
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}
              >
                {agent_commission_fee_confs
                  .filter(s =>
                    initialFilters?.cfc_id
                      ? s.rate >=
                        agent_commission_fee_confs_map[initialFilters?.cfc_id]
                          ?.rate
                      : true
                  )
                  .map((s, i) => {
                    const active = listItem?.id === s.id
                    return (
                      <BetweenFlex
                        key={i}
                        height="40px"
                        bg={active ? 'active' : 'transparent'}
                        padding="0 10px"
                        borderRadius="8px"
                        onClick={() => {
                          setCfcIdVisible(false)

                          setFilterValue('cfc_id', s.id)
                        }}
                      >
                        <StartFlex width="auto">
                          <Text
                            color={active ? '#fff' : '#575e71'}
                            fontSize="12px"
                          >
                            {s.id === undefined
                              ? '彩票日结工资比例：未设置'
                              : `最低 ${
                                  DAY_SALARY_RATE[s?.rate]?.person
                                }人${s?.amount / 10000}万有效投注-${(
                                  s?.rate * 100
                                )?.toFixed(2)}%`}
                          </Text>
                        </StartFlex>
                      </BetweenFlex>
                    )
                  })}
              </div>
            )}
          </div>
        </>
      )}

      {Boolean(rate.slot_rate) && (
        <>
          <StartFlex color="#575e71" lineHeight="34px">
            电子日结工资比例
          </StartFlex>
          <DropdownSelect
            marginBottom="0"
            options={[
              undefined,
              ...createRateArray(0.001, rate.slot_rate, 0.001).map(Number)
            ]}
            selectedValue={filters.slot_rate}
            setSelectedValue={e => {
              setFilterValue('slot_rate', e)
            }}
            minValue={agent_sub_slot_rate}
            name="电子日结工资比例"
            labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
          />
        </>
      )}
      {Boolean(rate.live_rate) && (
        <>
          <StartFlex color="#575e71" lineHeight="34px">
            百家乐日结工资比例
          </StartFlex>
          <DropdownSelect
            marginBottom="0"
            options={[
              undefined,
              ...createRateArray(0.001, rate.live_rate, 0.001).map(Number)
            ]}
            selectedValue={filters.live_rate}
            setSelectedValue={e => {
              setFilterValue('live_rate', e)
            }}
            name="百家乐日结工资比例"
            labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
            minValue={agent_sub_live_rate}
            maxValue={rate.live_rate}
          />
        </>
      )}

      <StartFlex color="#575e71" lineHeight="34px">
        体育日结工资比例
      </StartFlex>
      <DropdownSelect
        marginBottom="0"
        options={sport_rates}
        selectedValue={filters.sport_rate}
        setSelectedValue={e => {
          setFilterValue('sport_rate', e)
        }}
        name="体育日结工资比例"
        labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        minValue={agent_sub_sport_rate}
      />
      <StartFlex color="#575e71" lineHeight="34px">
        竞技日结工资比例
      </StartFlex>
      <DropdownSelect
        marginBottom="0"
        options={esport_rates}
        selectedValue={filters.esport_rate}
        setSelectedValue={e => {
          setFilterValue('esport_rate', e)
        }}
        name="竞技日结工资比例"
        labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        minValue={agent_sub_esport_rate}
      />

      <StartFlex color="#575e71" lineHeight="34px">
        彩票赔率
      </StartFlex>
      <DropdownSelect
        marginBottom="0"
        options={odds}
        selectedValue={filters.lott_odds}
        setSelectedValue={e => {
          setFilterValue('lott_odds', e)
        }}
        minValue={lott_odds}
        name="彩票赔率"
        labelFormatter={rate => rate}
      />

      <StartFlex color="#575e71" lineHeight="34px">
        哈希赔率
      </StartFlex>
      <DropdownSelect
        marginBottom="0"
        options={hashOdds}
        selectedValue={filters.hash_odds}
        setSelectedValue={e => {
          setFilterValue('hash_odds', e)
        }}
        minValue={hash_odds}
        name="哈希赔率"
        labelFormatter={rate => rate}
      />

      {/* 
      <StartFlex color="#575e71" lineHeight="34px">
        捕鱼日结工资比例
      </StartFlex>
      <DropdownSelect
        marginBottom="0"
        options={default_rates}
        selectedValue={filters.fish_rate}
        setSelectedValue={e => {
          setFilterValue('fish_rate', e)
        }}
        name="捕鱼日结工资比例"
        labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        minValue={agent_sub_fish_rate}
      />
      

      <StartFlex color="#575e71" lineHeight="34px">
        棋牌日结工资比例
      </StartFlex>
      <DropdownSelect
        marginBottom="0"
        options={default_rates}
        selectedValue={filters.poker_rate}
        setSelectedValue={e => {
          setFilterValue('poker_rate', e)
        }}
        name="棋牌日结工资比例"
        labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        minValue={agent_sub_poker_rate}
      />

      <StartFlex color="#575e71" lineHeight="34px">
        娱乐彩票工资比例
      </StartFlex>

      <DropdownSelect
        marginBottom="0"
        options={default_rates}
        selectedValue={filters.lottery_rate}
        setSelectedValue={e => {
          setFilterValue('lottery_rate', e)
        }}
        name="娱乐彩票工资比例"
        labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
        minValue={agent_sub_lottery_rate}
      /> */}

      <StartFlex style={{ marginTop: '10px' }}>
        <Text color="active" fontSize="12px">
          温馨提示：
        </Text>
        <Text color="#575e71" fontSize="12px">
          工资比例、赔率只允许上调，不得下调，请谨慎设置。
        </Text>
      </StartFlex>
      <CenterFlex
        width="35%"
        height="34px"
        color="#fff"
        bg="active"
        borderRadius="8px"
        mt="10px"
        onClick={handleSubmit}
      >
        确定
      </CenterFlex>
    </StartFlex>
  )
}
const SetRealtimeModal = ({ f }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'SetRealtimeModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`设置会员`)}
      buttonShow={false}
      extra={{ ...extra, f }}
      Contents={SetRealtimeModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        maxHeight: '90%',
        height: 'auto',
        width: '90%',
        overflowY: 'auto'
      }}
    />
  ) : null
}

const VipDetailsModalContent = ({ extra = {} }) => {
  const { item, filters = {} } = extra
  const {
    balance = 0,
    team_balance = 0,
    team_user_count = 0,
    agent_user_id = 0,
    agent_sub_rate = 0,
    agent_sub_lott_rate = 0,
    agent_sub_slot_rate = 0,
    agent_sub_live_rate = 0,
    agent_sub_sport_rate = 0,
    // agent_sub_poker_rate = 0,
    // agent_sub_lottery_rate = 0,
    commission_fee_conf_id = 0,
    commission_fee_hash_conf_id = 0,
    // agent_sub_fish_rate = 0,
    agent_sub_esport_rate = 0,
    lott_odds = 0,
    hash_odds = 0
  } = item

  const {
    agent_commission_fee_confs,
    rate,
    hash_agent_commission_fee_confs
  } = useSelector(state => state.agent)

  const _agent_commission_fee_confs = useMemo(
    () => [
      {
        id: undefined
      },
      ...agent_commission_fee_confs
    ],
    [agent_commission_fee_confs]
  )
  const _hash_agent_commission_fee_confs = useMemo(
    () => [
      {
        id: undefined
      },
      ...hash_agent_commission_fee_confs
    ],
    [hash_agent_commission_fee_confs]
  )
  const cfcIdItem = useMemo(
    () =>
      _agent_commission_fee_confs?.find(s => s.id === commission_fee_conf_id),
    [_agent_commission_fee_confs, commission_fee_conf_id]
  )
  const hashCfcIdItem = useMemo(
    () =>
      _hash_agent_commission_fee_confs?.find(
        s => s.id === commission_fee_hash_conf_id
      ),
    [_hash_agent_commission_fee_confs, commission_fee_hash_conf_id]
  )

  const { currency } = filters

  const ShowTooltipContent = type => {
    const map = {
      彩票: {
        data: _agent_commission_fee_confs.reduce((acc, item) => {
          const isCurrent = item.rate === cfcIdItem?.rate
          if (item.rate < cfcIdItem?.rate || isCurrent) {
            acc.push({
              ...item,
              isCurrent
            })
          }
          return acc
        }, [])
      },
      哈希: {
        data: hash_agent_commission_fee_confs.reduce((acc, item) => {
          const isCurrent = item.rate === hashCfcIdItem?.rate
          if (item.rate < hashCfcIdItem?.rate || isCurrent) {
            acc.push({
              ...item,
              isCurrent
            })
          }
          return acc
        }, [])
      }
    }
    const currentyItem = map[type].data.find(item => item.isCurrent)
    return useMemo(
      () => (
        <>
          投注满足:
          <br />
          {map[type].data
            .filter(item => !item.isCurrent)
            .map((item, index) => {
              return (
                <React.Fragment key={index}>
                  {index + 1}级工资:团队{type}当天投注满足{item.amount / 10000}
                  万投注; 有效人数满足:{DAY_SALARY_RATE[item.rate]?.person}
                  人+
                  {item.rate * 100}%;
                  <br />
                </React.Fragment>
              )
            })}
          当前工资条件:团队{type}当天投注满足{currentyItem.amount / 10000}
          万投注; 有效人数满足:{DAY_SALARY_RATE[currentyItem.rate]?.person}
          人+
          {currentyItem.rate * 100}%
          <br />
          (有效人数：7天内有充值且当日投注≥1千的人数)
          当日可获得有效投注对应比例的日结工资
        </>
      ),
      [currentyItem.amount, currentyItem.rate, map, type]
    )
  }

  const keyColor = '#6476A0'
  const valueColor = '#575E71'
  return (
    <ColumnFlex padding="10px" height="auto">
      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>ID</Text>
        <Text color={valueColor}>{agent_user_id}</Text>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>余额</Text>
        <CenterFlex width="auto">
          <Text color={valueColor}>{balance || '0'}</Text>
          <CurrencyIcon type={currency} ml="5px" width="14px" />
        </CenterFlex>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>团队余额</Text>
        <CenterFlex width="auto">
          <Text color={valueColor}>{team_balance || '0'}</Text>
          <CurrencyIcon type={currency} ml="5px" width="14px" />
        </CenterFlex>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>团队人数</Text>
        <Text color={valueColor}>{team_user_count || '0'}</Text>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>彩票赔率</Text>
        <Text color={valueColor}>{lott_odds}</Text>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>哈希赔率</Text>
        <Text color={valueColor}>{hash_odds}</Text>
      </BetweenFlex>

      {rate.user_type !== 'free' && hashCfcIdItem && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>哈希工资日结比例</Text>

          <CenterFlex width="auto">
            <Tooltip title={ShowTooltipContent('哈希')}>
              <Text
                color="active"
                cursor="pointer"
                style={{
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px'
                }}
              >
                {(hashCfcIdItem?.rate * 100)?.toFixed(2)}%
              </Text>
            </Tooltip>
          </CenterFlex>
        </BetweenFlex>
      )}

      {Boolean(rate.real_rate) && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>哈希实时工资比例</Text>
          <Text color={valueColor}>
            {isNullConvetZero((agent_sub_rate * 100)?.toFixed(2))}%
          </Text>
        </BetweenFlex>
      )}
      {rate.user_type !== 'free' && cfcIdItem && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>彩票工资日结比例</Text>

          <CenterFlex width="auto">
            <CenterFlex width="auto">
              <Tooltip title={ShowTooltipContent('彩票')}>
                <Text
                  color="active"
                  cursor="pointer"
                  style={{
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px'
                  }}
                >
                  {(cfcIdItem?.rate * 100)?.toFixed(2)}%
                </Text>
              </Tooltip>
            </CenterFlex>
          </CenterFlex>
        </BetweenFlex>
      )}
      {Boolean(rate.lott_real_rate) && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>彩票实时工资比例</Text>
          <Text color={valueColor}>
            {isNullConvetZero((agent_sub_lott_rate * 100)?.toFixed(2))}%
          </Text>
        </BetweenFlex>
      )}

      {Boolean(rate.slot_rate) && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>电子日结工资比例</Text>

          <Text color={valueColor}>
            {isNullConvetZero((agent_sub_slot_rate * 100)?.toFixed(2))}%
          </Text>
        </BetweenFlex>
      )}

      {Boolean(rate.live_rate) && (
        <BetweenFlex
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
          height="auto"
          padding="5px"
        >
          <Text color={keyColor}>百家乐日结工资比例</Text>
          <Text color={valueColor}>
            {isNullConvetZero((agent_sub_live_rate * 100)?.toFixed(2))}%
          </Text>
        </BetweenFlex>
      )}
      {Boolean(rate.sport_rate) && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>体育日结工资比例</Text>
          <Text color={valueColor}>
            {isNullConvetZero((agent_sub_sport_rate * 100)?.toFixed(2))}%
          </Text>
        </BetweenFlex>
      )}
      {Boolean(rate.esport_rate) && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>竞技日结工资比例</Text>
          <Text color={valueColor}>
            {isNullConvetZero((agent_sub_esport_rate * 100)?.toFixed(2))}%
          </Text>
        </BetweenFlex>
      )}

      {/* 
      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>捕鱼日结工资比例</Text>
        <Text color={valueColor}>
          {isNullConvetZero((agent_sub_fish_rate * 100)?.toFixed(2))}%
        </Text>
      </BetweenFlex>
      <BetweenFlex
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
        height="auto"
        padding="5px"
      >
        <Text color={keyColor}>棋牌日结工资比例</Text>
        <Text color={valueColor}>
          {isNullConvetZero((agent_sub_poker_rate * 100)?.toFixed(2))}%
        </Text>
      </BetweenFlex>

      <BetweenFlex height="auto" padding="5px">
        <Text color={keyColor}>娱乐彩票工资比例</Text>
        <Text color={valueColor}>
          {isNullConvetZero((agent_sub_lottery_rate * 100)?.toFixed(2))}%
        </Text>
      </BetweenFlex> */}
    </ColumnFlex>
  )
}
const VipDetailsModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'VipDetailsModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`会员详情`)}
      buttonShow={false}
      extra={extra}
      Contents={VipDetailsModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '90%'
      }}
    />
  ) : null
}

const TeamResultItem = ({ item, index, refresh, filters }) => {
  const { t } = useTranslation()
  const [visible, setVisible] = useState(false)
  const columns = useMemo(() => {
    return [
      { label: '充值', value: item.recharge_amount || '0' },
      { label: '提款', value: item.withdrawal_amount || '0' },
      {
        label: '总投注',
        value: item.valid_amount || '0',
        tooltip: `哈希${item.hash_valid_amount || '0'}
        /彩票${item.lott_valid_amount || '0'}
        /电子${item.slot_valid_amount || '0'}
        /百家乐${item.live_valid_amount || '0'}
        /体育${item.sport_valid_amount || '0'}
        /竞技${item.esport_valid_amount || '0'}
        `
      },
      {
        label: '总有效流水',
        value: item.valid_flow || '0',
        tooltip: `哈希${item.hash_valid_flow || '0'}
        /彩票${item.lott_valid_flow || '0'}
        /电子${item.slot_valid_flow || '0'}
        /百家乐${item.live_valid_flow || '0'}
        /体育${item.sport_valid_flow || '0'}
        /竞技${item.esport_valid_flow || '0'}
        `
      },
      {
        label: '总盈亏',
        value: item.real_net_amount || '0',
        tooltip: `哈希${item.hash_real_net_amount || '0'}
        /彩票${item.lott_real_net_amount || '0'}
        /电子${item.slot_real_net_amount || '0'}
        /百家乐${item.live_real_net_amount || '0'}
        /体育${item.sport_real_net_amount || '0'}
        /竞技${item.esport_real_net_amount || '0'}
        /活动${item.job_amount || '0'}
        `
      },
      { label: '总派奖', value: item.payout_amount || '0' },
      {
        label: '日结工资',
        value: item.day_fee_amount || '0',
        tooltip: `哈希${item.hash_flow_day_fee_amount || '0'}
        /彩票${item.lott_flow_day_fee_amount || '0'}
        /电子${item.day_fee_slot_amount || '0'}
        /百家乐${item.day_fee_live_amount || '0'}
        /体育${item.day_fee_sport_amount || '0'}
        /竞技${item.day_fee_esport_amount || '0'}`
      },
      {
        label: '实时工资',
        value: item.real_flow_amount || '0',
        tooltip: `哈希${item.hash_real_flow_amount ||
          '0'}/彩票${item.lott_real_flow_amount || '0'}`
      },
      {
        label: '赔率差额',
        value: item.odds_diff_amount || '0',
        tooltip: `哈希${item.hash_odds_diff_amount ||
          '0'}/彩票${item.lott_odds_diff_amount || '0'}`
      },
      { label: '活动', value: item.activity_amount || '0' },
      { label: '新增人数', value: item.level_1_diff_users || '0' }
    ]
  }, [item])
  return (
    <StartFlex
      position="relative"
      flexDirection="column"
      height="auto"
      mb="15px"
      key={item.user_id || index}
    >
      <BetweenFlex
        height="auto"
        padding="5px 10px"
        borderBottom="1px solid #e7ebf9"
      >
        <StartFlex height="auto">
          <Text fontSize="14px" color="active">
            {t('账号：')}
          </Text>
          <Text fontSize="14px" color="active">
            {item?.username}
          </Text>
        </StartFlex>
        <StartFlex width="auto" style={{ gap: '5px' }}>
          {!item?.isMine && item?.isLevelLower && (
            <Settings item={item} refresh={refresh} filters={filters} />
          )}
          <Details item={item} refresh={refresh} filters={filters} />
          {!item?.isMine && (
            <Exchange filters={filters} item={item} refresh={refresh} />
          )}
          {!item?.isMine && (
            <IconFont
              className="icon-right"
              style={{ fontSize: '14px', cursor: 'pointer' }}
              color="#aab7cf"
              ml="8px"
              onClick={() => {
                navigate(
                  `/user/promote?tabIndex=MyTeam&sub_agent_name=${item.username}`
                )
              }}
            />
          )}
        </StartFlex>
      </BetweenFlex>
      <StartFlex
        flexWrap="wrap"
        height="auto"
        padding="6px 10px 0 10px"
        bg="#f6f9fe"
        borderRadius="8px"
        mt="10px"
      >
        <HiddenView visible={visible}>
          {columns.map((item, index) => (
            <CenterFlex
              flexDirection="column"
              width={index >= 6 ? '20%' : '16.666666666666667%'}
              height="auto"
              padding="6px 0"
              key={index}
            >
              <Tooltip title={item.tooltip || ''}>
                <Text color="#909FBB" fontSize="13px">
                  {t(item.label)}
                </Text>
              </Tooltip>
              <Text color="#575E71" fontSize="14px">
                {item.value}
              </Text>
            </CenterFlex>
          ))}
        </HiddenView>
        <CenterFlex
          height="30px"
          borderTop="1px solid #e7ebf9"
          style={{ cursor: 'pointer' }}
          onClick={() => setVisible(!visible)}
        >
          <IconFont
            className={
              visible
                ? 'icon-chevron_down_double_fill'
                : 'icon-chevron_top_double_fill'
            }
            style={{ fontSize: '14px', color: '909FBB' }}
          />
        </CenterFlex>
      </StartFlex>
    </StartFlex>
  )
}

const Result = ({ res, s_sub_agent_name, userData = {}, refresh, filters }) => {
  const { data = [] } = res
  const user = useSelector(state => state.user) || {}
  const { id } = user

  // 自身数据
  const displayData = useMemo(() => {
    const dataList = data.map(i => ({
      ...i,
      isLevelLower: i.agent_id === id
    }))
    const newData = [...dataList]
    newData.unshift({
      ...userData,
      agent_username: s_sub_agent_name || userData?.username,
      username: s_sub_agent_name || userData?.username,
      isMine: userData?.user_id === id,
      isLevelLower: userData?.agent_id === id,
      agent_user_id: id
    })
    return newData
  }, [data, id, s_sub_agent_name, userData])

  return (
    <ScrollView>
      {displayData.map((s, i) => (
        <TeamResultItem
          filters={filters}
          refresh={refresh}
          key={s.username || i}
          item={s}
          index={i}
        />
      ))}
    </ScrollView>
  )
}
const Filter = ({
  setSubAgentName,
  filters,
  setFilterValue,
  onSearch,
  onReset
}) => {
  // const dispatch = useDispatch()
  return (
    <Flex flexDirection="column" height="auto">
      <BetweenFlex height="auto">
        <StartFlex width="auto">
          <Text color="#575e71" fontSize="13px" mr="15px">
            币种
          </Text>
          <Select
            value={filters.currency || null}
            style={{ width: 120 }}
            onChange={v => {
              setFilterValue('currency', v)
              // dispatch(setCurrency(v))
            }}
          >
            {currencyDefaultList
              .filter(s => s.value)
              .map((s, i) => (
                <Option value={s.value} key={i}>
                  {s.value !== undefined && s.value !== null && (
                    <CurrencyIcon type={s.value} width="14px" mr="4px" />
                  )}
                  {s.name}
                </Option>
              ))}
          </Select>

          <Text color="#575e71" fontSize="13px" ml="15px" mr="15px">
            账号/ID查询
          </Text>
          <Input
            className="custom-input"
            style={{ width: 'auto' }}
            placeholder="请输入账号/ID"
            // value={filters.sub_agent_name} // 绑定 filters.username
            onBlur={e => {
              setSubAgentName(e.target.value)
              setFilterValue('sub_agent_name', e.target.value)
            }}
          />

          {/* <Text color="#575e71" fontSize="13px" ml="15px" mr="15px">
            ID查询
          </Text>
          <Input
            className="custom-input"
            style={{ width: 'auto' }}
            placeholder="输入ID"
            value={filters.user_id}
            onChange={e => setFilterValue('user_id', e.target.value)}
          /> */}
        </StartFlex>

        <StartFlex width="20%" ml="15px">
          <Button width="100%" height="32px" bg="active" onClick={onSearch}>
            <Text color="#fff" fontSize="14px">
              查询
            </Text>
          </Button>
          <Button
            width="100%"
            height="32px"
            background="#d9d9d9"
            ml="10px"
            onClick={onReset} // 调用 onReset 方法
          >
            <Text color="#fff" fontSize="14px">
              重置
            </Text>
          </Button>
        </StartFlex>
      </BetweenFlex>
      <StartFlex height="auto" mt="10px">
        <Text color="#575e71" fontSize="13px" width="60px">
          选择日期
        </Text>
        <RangePicker
          onChange={(date, dateString) => {
            setFilterValue('date', dateString?.join('~'))
          }}
          style={{
            width: 220
          }}
          allowClear={false}
          suffixIcon={<></>}
          // locale={locale}
          value={filters?.date?.split('~').map(s => moment(s, 'YYYY-MM-DD'))}
          format={'YYYY-MM-DD'}
        />
        <Radio.Group
          value={filters?.date}
          style={{
            marginLeft: '15px'
          }}
          onChange={e => {
            setFilterValue('date', e.target.value)
          }}
        >
          {desktopTimeOptions.map((s, i) => {
            return (
              <Radio.Button value={s.value} key={i}>
                {s.label}
              </Radio.Button>
            )
          })}
        </Radio.Group>
      </StartFlex>
    </Flex>
  )
}
// main
const RechargeLog = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const location = useLocation()
  const { sub_agent_name: s_sub_agent_name = '' } = parse(location.search)
  const { currency } = useSelector(state => state.wallet)
  const [teamTotalData, setTeamTotalData] = useState({})
  const [showBalanceModal, setShowBalanceModal] = useState(false) //佣金转余额
  const [showCommisionModal, setShowCommisionModal] = useState(false) //佣金转余额
  const [sub_agent_name, setSubAgentName] = useState(s_sub_agent_name)
  const state = useFetchList({
    action: fetchAllTeamData,
    isFiltersFileds: false,
    initialFilters: {
      team_type: '',
      // sub_agent_name: sub_agent_name || '',
      date: desktopTimeOptions[0]?.value,
      currency: currency === 4 ? '0' : currency === 5 ? '3' : currency,
      limit: 10,
      page: 1
    }
  })
  const {
    list,
    loading,
    total,
    filters,
    fetchData,
    setFilters,
    resetFilters
  } = state
  const fetchTeamData = () => {
    dispatch(fetchTeamInfo(filters))
      .then(res => {
        setTeamTotalData(res)
      })
      .catch(error => {})
  }
  const fetchThirdTeamData = () => {
    fetchTeamData()
    fetchData()
  }

  const setFilterValue = (field, value) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [field]: value
    }))
  }
  useEffect(() => {
    fetchTeamData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  useEffect(() => {
    if (s_sub_agent_name) {
      setSubAgentName(s_sub_agent_name || '')
      setFilterValue('sub_agent_name', s_sub_agent_name || '')
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s_sub_agent_name])

  function onShowSizeChange(current, pageSize) {
    setFilterValue('limit', pageSize)
  }
  function onChange(page, pageSize) {
    setFilterValue('page', page)
  }
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      height="auto"
      style={{
        gap: '10px'
      }}
    >
      <TooltipGlobalStyle />
      {/* 团队整体汇总结果 */}
      <TeamSummary data={teamTotalData?.team_data} />
      <BetweenFlex borderLeft="3px solid #4080FF" padding="0 5px">
        <Text fontSize="20px" fontWeight="600" color="#575E71">
          {t('团队会员')}
        </Text>
      </BetweenFlex>
      <Filter
        {...state}
        sub_agent_name={sub_agent_name}
        setSubAgentName={setSubAgentName}
        onSearch={() => {
          fetchTeamData()
          fetchData()
        }}
        onReset={() => {
          setSubAgentName('')
          resetFilters()
          if (s_sub_agent_name) {
            navigate(`/user/promote?tabIndex=MyTeam`)
          }
        }}
      />

      {showBalanceModal && (
        <Transfer
          showBalanceModal={showBalanceModal}
          setShowBalanceModal={setShowBalanceModal}
        />
      )}
      {showCommisionModal && (
        <CommisionExchangeModal
          currency={currency}
          show={showCommisionModal}
          setShow={setShowCommisionModal}
        />
      )}

      <Flex flexDirection="column" minHeight="442px" mb="10px">
        <Result
          filters={filters}
          res={{ data: list }}
          userData={teamTotalData?.user_data}
          s_sub_agent_name={s_sub_agent_name || sub_agent_name}
          refresh={fetchThirdTeamData}
        />
        {list?.length === 0 && !loading && <NoData />}
      </Flex>
      <SetRealtimeModal f={fetchThirdTeamData} />
      <VipDetailsModal />

      {total > filters.limit && (
        <Pagination
          showSizeChanger
          onShowSizeChange={onShowSizeChange}
          onChange={onChange}
          current={filters.page}
          total={total}
          pageSize={filters.limit}
        />
      )}
    </StartFlex>
  )
}
export default RechargeLog

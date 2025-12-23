import React, { useCallback, useEffect, useState, useMemo, useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { DatePicker, Toast, Pagination } from 'antd-mobile'
import IconFont from 'components/IconFont'
import IconFont2 from 'components/IconFont2'
import { dayjsWithTZ } from 'utils/timezone'
import {
  ColumnFlex,
  CenterFlex,
  Flex,
  BetweenFlex,
  Text,
  StartFlex,
  Img,
  Button
} from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import MessageModel from 'components/MessageModel'
import DropdownSelect from 'components/DropdownSelect'
import { useClickAway } from 'ahooks'
import { useSelector, useDispatch } from 'react-redux'
import Dropdown from 'components/Dropdown'
import {
  fetchTeamInfo,
  fetchAllTeamData,
  updateTeamVip,
  fetchTeamInfoDetail
} from 'slices/agent'
import { ListLoading } from 'components/Loading'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { navigate } from '@reach/router'
import { toDayAndTomorrowTimeList, fmt, tomorrow } from 'components/Filter'
import { setShowModal, setVisible } from 'slices/ui'
import { createRateArray, geneRateArray, isNullConvetZero } from 'utils'
import { DAY_SALARY_RATE } from 'enum'
import Decimal from 'decimal.js'
import { Tooltip } from 'antd'

const Container = styled(Flex)`
  flex-direction: column;
  height: auto;
  margin-top: 20px;
  .am-pagination {
    width: 60%;
  }
  .am-button {
    width: auto;
    height: auto;
    padding: 0;
    margin: 0;
    border: 0;
    line-height: normal;
    background-color: transparent;
  }
`

const Input = styled.input`
  width: 120px;
  height: 28px;
  line-height: 28px;
  font-size: 12px;
  padding-left: 10px;
  border: 1px solid #e7ebf9;
  border-right: none;
  box-sizing: border-box;
  border-radius: 4px 0 0 4px;
  ::placeholder {
    padding-left: 15px;
    color: #aab7cf;
    font-size: 12px;
  }
`
const Buttons = styled(Button)`
  height: 28px;
  line-height: 28px;
  padding: 0 10px;
  font-size: 12px;
  border: 0;
`
const ShowTooltipText = (item, type) => {
  if (type === 'valid_amount') {
    // 总投注
    return `哈希${item.hash_valid_amount || '0'}
        /彩票${item.lott_valid_amount || '0'}
        /电子${item.slot_valid_amount || '0'}
        /百家乐${item.live_valid_amount || '0'}
        /体育${item.sport_valid_amount || '0'}
        /竞技${item.esport_valid_amount || '0'}
        `
  }
  if (type === 'valid_flow') {
    // 总流水
    return `哈希${item.hash_valid_flow || '0'}
        /彩票${item.lott_valid_flow || '0'}
        /电子${item.slot_valid_flow || '0'}
        /百家乐${item.live_valid_flow || '0'}
        /体育${item.sport_valid_flow || '0'}
        /竞技${item.esport_valid_flow || '0'}
        `
  }
  if (type === 'real_net_amount') {
    // 总盈亏
    return `哈希${item.hash_real_net_amount || '0'}
        /彩票${item.lott_real_net_amount || '0'}
        /电子${item.slot_real_net_amount || '0'}
        /百家乐${item.live_real_net_amount || '0'}
        /体育${item.sport_real_net_amount || '0'}
        /竞技${item.esport_real_net_amount || '0'}
        /活动${item.job_amount || '0'}
        `
  }
  if (type === 'day_fee_amount') {
    // 日结工资
    return `哈希${item.hash_flow_day_fee_amount || '0'}
    /彩票${item.lott_flow_day_fee_amount || '0'}
    /电子${item.day_fee_slot_amount || '0'}
    /百家乐${item.day_fee_live_amount || '0'}
    /体育${item.day_fee_sport_amount || '0'}
    /竞技${item.day_fee_esport_amount || '0'}`
  }

  if (type === 'real_flow_amount') {
    // 日结工资
    return `哈希${item.hash_real_flow_amount ||
      '0'}/彩票${item.lott_real_flow_amount || '0'}`
  }
  if (type === 'odds_diff_amount') {
    // 赔率差额
    return `哈希${item.hash_odds_diff_amount ||
      '0'}/彩票${item.lott_odds_diff_amount || '0'}`
  }
}
const TeamTotal = ({ team_data = {}, sub_agent_name, rate = {}, isDay }) => {
  const { t } = useTranslation()
  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {Boolean(sub_agent_name) ? sub_agent_name : ''}
          {t('团队整体汇总结果')}
        </Text>
      </BetweenFlex>
      <StartFlex
        flexDirection="column"
        height="auto"
        bg="#fff"
        padding="0 10px"
        boxShadow="0 0 12px 0 #cfdff0"
        borderRadius="8px"
      >
        <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              总投注
            </Text>
            <Tooltip title={ShowTooltipText(team_data, 'valid_amount')}>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.valid_amount}
              </Text>
            </Tooltip>
          </BetweenFlex>
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              总有效流水
            </Text>
            <Tooltip title={ShowTooltipText(team_data, 'valid_flow')}>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.valid_flow}
              </Text>
            </Tooltip>
          </BetweenFlex>
        </BetweenFlex>
        <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              总盈亏
            </Text>
            <Tooltip title={ShowTooltipText(team_data, 'real_net_amount')}>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.real_net_amount || 0}
              </Text>
            </Tooltip>
          </BetweenFlex>
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              总派奖
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {team_data?.payout_amount}
            </Text>
          </BetweenFlex>
        </BetweenFlex>
        <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              充值
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {team_data?.recharge_amount}
            </Text>
          </BetweenFlex>
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              提款
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {team_data?.withdrawal_amount}
            </Text>
          </BetweenFlex>
        </BetweenFlex>
        <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              日结工资
            </Text>
            <Tooltip title={ShowTooltipText(team_data, 'day_fee_amount')}>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.day_fee_amount}
              </Text>
            </Tooltip>
          </BetweenFlex>
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              实时工资
            </Text>
            <Tooltip title={ShowTooltipText(team_data, 'real_flow_amount')}>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.real_flow_amount}
              </Text>
            </Tooltip>
          </BetweenFlex>
        </BetweenFlex>
        <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              赔率差额
            </Text>
            <Tooltip title={ShowTooltipText(team_data, 'odds_diff_amount')}>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.odds_diff_amount}
              </Text>
            </Tooltip>
          </BetweenFlex>
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              活动
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {team_data?.job_amount}
            </Text>
          </BetweenFlex>
        </BetweenFlex>
        <BetweenFlex height="36px">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              新增人数
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {team_data?.level_1_diff_users}
            </Text>
          </BetweenFlex>
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}

const Item = ({ item, refresh, rate = {}, isDay }) => {
  const dispatch = useDispatch()
  const { currency } = useSelector(state => state.wallet)
  const [active, setActive] = useState(false)
  return (
    <StartFlex
      bg="#fff"
      borderRadius="8px"
      height="auto"
      padding="0 10px"
      flexDirection="column"
      boxShadow="0 0 12px 0 #cfdff0"
      mb="10px"
    >
      <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
        <Text lineHeight="36px" color="#6476a0" fontSize="14px">
          {item?.username}
        </Text>
        <CenterFlex width="auto">
          {!item?.isMine && item?.isLevelLower && (
            <IconFont
              className="icon-yxsz"
              style={{ fontSize: '16px' }}
              color="#324558"
              ml="8px"
              onClick={() => {
                dispatch(
                  fetchTeamInfoDetail({ user_id: item.user_id, currency })
                )
                  .then(res => {
                    dispatch(
                      setShowModal({
                        type: 'SetVipModal',
                        extra: { item: res?.data || {}, refresh }
                      })
                    )
                  })
                  .catch(error => {
                    Toast.fail(error.message || '获取失败')
                  })
              }}
            />
          )}
          <IconFont
            className="icon-Group"
            style={{ fontSize: '16px' }}
            color="#324558"
            ml="8px"
            onClick={() => {
              dispatch(fetchTeamInfoDetail({ user_id: item.user_id, currency }))
                .then(res => {
                  dispatch(
                    setShowModal({
                      type: 'DetailsRealtimeModal',
                      extra: { item: res?.data || {}, refresh }
                    })
                  )
                })
                .catch(error => {
                  Toast.fail(error.message || '获取失败')
                })
            }}
          />
          {!item?.isMine && (
            <IconFont
              className="icon-duihuan"
              style={{ fontSize: '16px' }}
              color="#324558"
              ml="8px"
              onClick={() => {
                navigate('/user/envelope?tabIndex=Transfer', {
                  state: { user_name: item.username, currency }
                })
              }}
            />
          )}
          {!item?.isMine && (
            <IconFont2
              className="icon-right"
              style={{ fontSize: '14px' }}
              color="#aab7cf"
              ml="8px"
              onClick={() => {
                navigate(
                  `/user/promote?tabIndex=MyTeam&sub_agent_name=${item.username}`
                )
              }}
            />
          )}
        </CenterFlex>
      </BetweenFlex>
      <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
        <BetweenFlex width="49%">
          <Text lineHeight="36px" color="#6476a0" fontSize="12px">
            总投注
          </Text>
          <Tooltip title={ShowTooltipText(item, 'valid_amount')}>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {item?.valid_amount}
            </Text>
          </Tooltip>
        </BetweenFlex>
        <BetweenFlex width="49%">
          <Text lineHeight="36px" color="#6476a0" fontSize="12px">
            总有效流水
          </Text>
          <Tooltip title={ShowTooltipText(item, 'valid_flow')}>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {item?.valid_flow}
            </Text>
          </Tooltip>
        </BetweenFlex>
      </BetweenFlex>
      <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
        <BetweenFlex width="49%">
          <Text lineHeight="36px" color="#6476a0" fontSize="12px">
            总盈亏
          </Text>
          <Tooltip title={ShowTooltipText(item, 'real_net_amount')}>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {item?.real_net_amount || 0}
            </Text>
          </Tooltip>
        </BetweenFlex>
        <BetweenFlex width="49%">
          <Text lineHeight="36px" color="#6476a0" fontSize="12px">
            总派奖
          </Text>
          <Text lineHeight="36px" color="#575e71" fontSize="14px">
            {item?.payout_amount}
          </Text>
        </BetweenFlex>
      </BetweenFlex>
      {active && (
        <>
          <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                充值
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {item?.recharge_amount}
              </Text>
            </BetweenFlex>
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                提款
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {item?.withdrawal_amount}
              </Text>
            </BetweenFlex>
          </BetweenFlex>
          <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                日结工资
              </Text>
              <Tooltip title={ShowTooltipText(item, 'day_fee_amount')}>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.day_fee_amount}
                </Text>
              </Tooltip>
            </BetweenFlex>
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                实时工资
              </Text>
              <Tooltip title={ShowTooltipText(item, 'real_flow_amount')}>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.real_flow_amount}
                </Text>
              </Tooltip>
            </BetweenFlex>
          </BetweenFlex>
          <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                赔率差额
              </Text>
              <Tooltip title={ShowTooltipText(item, 'odds_diff_amount')}>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.odds_diff_amount}
                </Text>
              </Tooltip>
            </BetweenFlex>
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                活动
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {item?.job_amount}
              </Text>
            </BetweenFlex>
          </BetweenFlex>
          <BetweenFlex height="36px">
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                新增人数
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {item?.level_1_diff_users}
              </Text>
            </BetweenFlex>
          </BetweenFlex>
        </>
      )}
      <CenterFlex
        height="36px"
        onClick={() => {
          setActive(!active)
        }}
      >
        <IconFont
          className={
            active
              ? 'icon-chevron_down_double_fill'
              : 'icon-chevron_top_double_fill'
          }
          style={{ fontSize: '20px' }}
          color="#dce5f5"
        />
      </CenterFlex>
    </StartFlex>
  )
}
const NoData = () => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column" height="300px">
      <Img
        src={require('assets/agent/noData.png')}
        width="70px"
        height="auto"
      />
      <Text color="#aab7cf" fontSize="12px" mt="5px">
        {t('暂无数据')}
      </Text>
    </CenterFlex>
  )
}

const SetVipModalContent = ({ hideClick, extra = {} }) => {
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
const SetVipModal = ({ f }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'SetVipModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`会员设置`)}
      buttonShow={false}
      extra={{ ...extra, f }}
      Contents={SetVipModalContent}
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
const DetailsVipModalContent = ({ extra = {} }) => {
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
const DetailsRealtimeModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)

  const show = visible && type === 'DetailsRealtimeModal'

  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`会员详情`)}
      buttonShow={false}
      extra={extra}
      Contents={DetailsVipModalContent}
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
export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { sub_agent_name: s_sub_agent_name = '' } = parse(location.search)
  const [res, setRes] = useState({})
  const [teamData, setTeamData] = useState({})
  const { id } = useSelector(state => state.user)
  const { currency } = useSelector(state => state.wallet)
  const { loading } = useSelector(state => state.agent)
  const { rate } = useSelector(state => state.agent)

  const initialFilters = {
    team_type: '',
    // sub_agent_name: s_sub_agent_name || '',
    date: toDayAndTomorrowTimeList[0]?.value,
    currency: currency === 4 ? '0' : currency === 5 ? '3' : currency,
    limit: 10,
    page: 1
  }
  //time
  const [date, setDate] = useState(initialFilters.date)
  const [customDate, setCustomDate] = useState(null)
  const [customVisible, setCustomVisible] = useState(false)
  const [start, setS] = useState({
    visible: false,
    date: new Date()
  })
  const [end, setE] = useState({
    visible: false,
    date: tomorrow
  })

  //ID
  const [sub_agent_name, setSubAgentName] = useState(s_sub_agent_name)
  const [filters, setFilters] = useState(initialFilters)
  const setFilterValue = (field, value) => {
    if (value === null || value === '') {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
  }
  const setMultipleFilterValues = values => {
    setFilters(prev => {
      const newFilters = { ...prev }

      for (const [field, value] of Object.entries(values)) {
        if (value === null) {
          delete newFilters[field]
        } else {
          newFilters[field] = value
        }
      }

      return newFilters
    })
  }
  const onChange = page => {
    setFilterValue('page', page)
  }
  useEffect(() => {
    setFilterValue('currency', currency)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency])

  useEffect(() => {
    setFilterValue('date', customDate || date)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, customDate])
  // const isDay = filters.date === toDayAndTomorrowTimeList[0].value

  const dispatch = useDispatch()

  const f = useCallback(() => {
    const params = JSON.parse(JSON.stringify(filters))
    dispatch(fetchTeamInfo(params))
      .then(res => {
        setRes(res)
      })
      .catch(error => {
        setRes({})
        error && Toast.fail(error?.message, 1.5)
      })
    dispatch(fetchAllTeamData(params))
      .then(res => {
        setTeamData(res)
      })
      .catch(error => {
        setTeamData({})
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, JSON.stringify(filters)])

  useEffect(() => {
    f()
  }, [f])

  useEffect(() => {
    if (s_sub_agent_name) {
      setSubAgentName(s_sub_agent_name || '')
      setFilterValue('sub_agent_name', s_sub_agent_name || '')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s_sub_agent_name])

  const updatedList = useMemo(() => {
    const user_data = res?.user_data || {}
    const teamDataList = teamData?.data || []
    const dataList = teamDataList.map(i => ({
      ...i,
      isLevelLower: i.agent_id === id
    }))
    const newData = [...dataList]

    newData.unshift({
      ...user_data,
      agent_username: s_sub_agent_name || user_data?.username,
      username: s_sub_agent_name || user_data?.username,
      isMine: user_data?.user_id === id,
      isLevelLower: user_data?.agent_id === id,
      agent_user_id: id
    })
    return newData
  }, [id, res.user_data, s_sub_agent_name, teamData.data])

  return (
    <Container>
      <BetweenFlex
        bg="#fff"
        height="auto"
        padding="5px 10px 5px"
        maxWidth="500px"
        style={{
          position: 'fixed',
          top: '84px',
          zIndex: 1,
          left: '50%',
          transform: 'translateX(-50%)'
        }}
      >
        {toDayAndTomorrowTimeList.map((s, i) => {
          const active = date === s.value && !customVisible
          return (
            <CenterFlex
              key={i}
              width="48px"
              height="28px"
              borderRadius="4px"
              fontSize="12px"
              bg="#f2f7ff"
              color={active ? 'active' : '#aab7cf'}
              onClick={() => {
                setCustomVisible(false)
                setDate(s.value)
                setCustomDate(null)
              }}
            >
              {s.label}
            </CenterFlex>
          )
        })}
        <CenterFlex
          width="90px"
          height="28px"
          borderRadius="4px"
          bg="#f2f7ff"
          flexDirection="column"
          onClick={() => {
            setCustomVisible(true)
          }}
        >
          {customDate ? (
            <>
              <Text
                fontSize="12px"
                lineHeight="12px"
                color={customDate ? 'active' : '#aab7cf'}
              >
                {customDate.split('~')[0]}
              </Text>
              <Text
                fontSize="12px"
                lineHeight="12px"
                color={customDate ? 'active' : '#aab7cf'}
              >
                {customDate.split('~')[1]}
              </Text>
            </>
          ) : (
            <Text fontSize="12px" color={customVisible ? 'active' : '#aab7cf'}>
              {t('自定义')}
            </Text>
          )}
        </CenterFlex>
        <StartFlex
          width="auto"
          height="28px"
          style={{
            position: 'relative'
          }}
        >
          <Input
            value={sub_agent_name}
            onChange={e => {
              setSubAgentName(e.target.value)
            }}
            onBlur={e => {
              setMultipleFilterValues({
                sub_agent_name: e.target.value || null,
                sub_agent_id: e.target.value || null
              })
            }}
            placeholder="请输入账号/ID"
          />
          {sub_agent_name === '' ? (
            <Img
              src={require('assets/agent/search.png')}
              width="14px"
              height="auto"
              style={{
                position: 'absolute',
                left: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 0
              }}
            />
          ) : (
            <Img
              src={require('assets/agent/clear.png')}
              width="14px"
              height="auto"
              onClick={() => {
                setSubAgentName('')
                setMultipleFilterValues({
                  sub_agent_name: null,
                  sub_agent_id: null
                })
                navigate(`/user/promote?tabIndex=MyTeam`)
              }}
              style={{
                position: 'absolute',
                right: '46px',
                top: '50%',
                transform: 'translateY(-50%)'
              }}
            />
          )}
          <CenterFlex
            width="36px"
            bg="#e1f1ff"
            color="active"
            borderRadius="0 4px 4px 0"
            fontSize="12px"
            onClick={() => {
              navigate(
                `/user/promote?tabIndex=MyTeam&sub_agent_name=${sub_agent_name}`
              )
            }}
          >
            {t('查找')}
          </CenterFlex>
        </StartFlex>
        <Dropdown
          top="140px"
          dropdownState={{
            visible: customVisible,
            setVisible: setCustomVisible
          }}
          content={
            <>
              <BetweenFlex height="35px" bg="white" padding="0 10px 5px">
                <CenterFlex
                  height="30px"
                  color="#aab7cf"
                  fontSize="12px"
                  width="46%"
                  bg="#f6f9fe"
                  borderRadius="4px"
                  onClick={() => {
                    setS({ ...start, visible: true })
                  }}
                >
                  {dayjsWithTZ(start.date).format(fmt)} 开始
                </CenterFlex>
                <CenterFlex
                  height="30px"
                  color="#aab7cf"
                  fontSize="12px"
                  width="auto"
                  padding="0 10px"
                >
                  ~
                </CenterFlex>
                <CenterFlex
                  height="30px"
                  color="#aab7cf"
                  fontSize="12px"
                  width="46%"
                  bg="#f6f9fe"
                  borderRadius="4px"
                  onClick={() => {
                    setE({ ...end, visible: true })
                  }}
                >
                  {dayjsWithTZ(end.date).format(fmt)} 结束
                </CenterFlex>
              </BetweenFlex>
              <BetweenFlex height="38px">
                <CenterFlex
                  width="50%"
                  fontSize="12px"
                  color="#6476a0"
                  bg="#e7ebf9"
                  onClick={() => {
                    setS({ ...start, date: new Date() })
                    setE({ ...end, date: tomorrow })
                  }}
                >
                  {t('重置')}
                </CenterFlex>
                <CenterFlex
                  width="50%"
                  fontSize="12px"
                  color="white"
                  bg="active"
                  onClick={() => {
                    setCustomDate(
                      `${dayjsWithTZ(start.date).format(fmt)}~${dayjsWithTZ(
                        end.date
                      ).format(fmt)}`
                    )
                    setCustomVisible(false)
                    setDate(null)
                  }}
                >
                  {t('确定')}
                </CenterFlex>
              </BetweenFlex>
              <DatePicker
                visible={start.visible}
                mode="date"
                title="选择开始时间"
                value={start.date}
                maxDate={new Date()}
                onOk={val => {
                  setS({
                    visible: false,
                    date: val
                  })
                }}
                onDismiss={() => {
                  setS({ ...start, visible: false })
                }}
              />
              <DatePicker
                visible={end.visible}
                value={end.date}
                mode="date"
                title="选择结束时间"
                maxDate={tomorrow}
                onOk={val => {
                  setE({
                    visible: false,
                    date: val
                  })
                }}
                onDismiss={() => {
                  setE({ ...end, visible: false })
                }}
              />
            </>
          }
        />
      </BetweenFlex>
      <Flex height="auto" flexDirection="column" padding="20px 10px 0 10px">
        {loading && <ListLoading />}
        <TeamTotal
          // isDay={isDay}
          rate={rate}
          team_data={res?.team_data || {}}
          sub_agent_name={filters.sub_agent_name}
        />
        <div style={{ width: '100%' }}>
          <BetweenFlex
            height="auto"
            margin="10px 0"
            pl="6px"
            borderLeft="3px solid #4080FF"
          >
            <Text fontSize="14px" fontWeight="bold" color="#575e71">
              团队会员
            </Text>
          </BetweenFlex>
          {updatedList?.length > 0 &&
            updatedList?.map((item, index) => (
              <Item
                // isDay={isDay}
                key={index.toString()}
                item={item}
                rate={rate}
                refresh={f}
                sub_agent_name={sub_agent_name}
                setSubAgentName={setSubAgentName}
                setFilterValue={setFilterValue}
              />
            ))}
        </div>
        {updatedList?.length === 0 && !loading && <NoData />}
        {teamData?.count > filters.limit && (
          <CenterFlex height="auto">
            <Pagination
              total={
                teamData?.count ? Math.ceil(teamData?.count / filters.limit) : 0
              }
              current={filters?.page}
              locale={{
                prevText: <Buttons>上一页</Buttons>,
                nextText: <Buttons>下一页</Buttons>
              }}
              onChange={onChange}
            />
          </CenterFlex>
        )}
        <SetVipModal f={f} />
        <DetailsRealtimeModal />
      </Flex>
    </Container>
  )
}

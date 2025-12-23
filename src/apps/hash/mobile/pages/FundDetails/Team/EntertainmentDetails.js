import React, { useCallback, useEffect, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { DatePicker, Toast, Pagination } from 'antd-mobile'
import IconFont from 'components/IconFont'
import {
  CenterFlex,
  Flex,
  BetweenFlex,
  Text,
  StartFlex,
  Img,
  Button
} from 'components/El'
import { useSelector, useDispatch } from 'react-redux'
import Dropdown from 'components/Dropdown'
import { fetchThirdTeamDataDetails, fetchEntertainmentInfo } from 'slices/agent'
import { ListLoading } from 'components/Loading'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { navigate } from '@reach/router'
import { isNoZeroOrNull } from 'utils'
import { toDayAndTomorrowTimeList, fmt, tomorrow } from 'components/Filter'
import { dayjsWithTZ } from 'utils/timezone'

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
const TeamTotal = ({ team_data = {}, sub_agent_name, rate, isDay }) => {
  const { t } = useTranslation()
  const {
    // esport_rate,
    // fish_rate,
    live_rate,
    // lottery_rate,
    // poker_rate,
    slot_rate
    // sport_rate
  } = rate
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
              有效投注
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {team_data?.valid_flow}
            </Text>
          </BetweenFlex>
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              盈亏
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {team_data?.real_net_amount || 0}
            </Text>
          </BetweenFlex>
        </BetweenFlex>
        <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              中奖
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {team_data?.payout_amount}
            </Text>
          </BetweenFlex>
          {isNoZeroOrNull(slot_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                {isDay ? '预计可得电子工资' : '电子工资'}
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.team_flow_day_fee_slot_amount}
              </Text>
            </BetweenFlex>
          )}
        </BetweenFlex>
        <BetweenFlex height="36px">
          {isNoZeroOrNull(live_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                {isDay ? '预计可得百家乐工资' : '百家乐工资'}
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.team_flow_day_fee_live_amount}
              </Text>
            </BetweenFlex>
          )}
          {/* {isNoZeroOrNull(esport_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                电竞工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.team_flow_day_fee_esport_amount}
              </Text>
            </BetweenFlex>
          )} */}
        </BetweenFlex>
        {/* <BetweenFlex height="36px">
          {isNoZeroOrNull(fish_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                捕鱼工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.team_flow_day_fee_fish_amount}
              </Text>
            </BetweenFlex>
          )}
          {isNoZeroOrNull(poker_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                棋牌工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.team_flow_day_fee_poker_amount}
              </Text>
            </BetweenFlex>
          )}
        </BetweenFlex>
        <BetweenFlex height="36px">
          {isNoZeroOrNull(sport_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                体育工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.team_flow_day_fee_sport_amount}
              </Text>
            </BetweenFlex>
          )}
          {isNoZeroOrNull(lottery_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                娱乐彩票工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {team_data?.team_flow_day_fee_lottery_amount}
              </Text>
            </BetweenFlex>
          )}
        </BetweenFlex> */}
      </StartFlex>
    </div>
  )
}
const UserInfo = ({ user_data = {}, sub_agent_name, rate = {}, isDay }) => {
  const { t } = useTranslation()
  const {
    // esport_rate,
    // fish_rate,
    live_rate,
    // lottery_rate,
    // poker_rate,
    slot_rate
    // sport_rate
  } = rate
  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="auto"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {Boolean(sub_agent_name)
            ? `${user_data?.username || sub_agent_name}的收益`
            : t('我的收益')}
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
        {/* <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <Text lineHeight="36px" color="#6476a0" fontSize="12px">
            用户名
          </Text>
          <Text lineHeight="36px" color="active" fontSize="14px">
            {user_data?.username}
          </Text>
        </BetweenFlex> */}
        <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              有效投注
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {user_data?.valid_flow}
            </Text>
          </BetweenFlex>
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              盈亏
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {user_data?.real_net_amount}
            </Text>
          </BetweenFlex>
        </BetweenFlex>

        <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
          <BetweenFlex width="49%">
            <Text lineHeight="36px" color="#6476a0" fontSize="12px">
              中奖
            </Text>
            <Text lineHeight="36px" color="#575e71" fontSize="14px">
              {user_data?.payout_amount}
            </Text>
          </BetweenFlex>
          {isNoZeroOrNull(slot_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                {isDay ? '预计可得电子工资' : '电子工资'}
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {user_data?.team_flow_day_fee_slot_amount}
              </Text>
            </BetweenFlex>
          )}
        </BetweenFlex>
        <BetweenFlex height="36px">
          {isNoZeroOrNull(live_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                {isDay ? '预计可得百家乐工资' : '百家乐工资'}
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {user_data?.team_flow_day_fee_live_amount}
              </Text>
            </BetweenFlex>
          )}
          {/* {isNoZeroOrNull(sport_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                体育工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {user_data?.team_flow_day_fee_sport_amount}
              </Text>
            </BetweenFlex>
          )} */}
        </BetweenFlex>
        {/* <BetweenFlex height="36px">
          {isNoZeroOrNull(fish_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                捕鱼工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {user_data?.team_flow_day_fee_fish_amount}
              </Text>
            </BetweenFlex>
          )}
          {isNoZeroOrNull(poker_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                棋牌工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {user_data?.team_flow_day_fee_poker_amount}
              </Text>
            </BetweenFlex>
          )}
        </BetweenFlex>
        <BetweenFlex height="36px">
          {isNoZeroOrNull(esport_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                电竞工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {user_data?.team_flow_day_fee_esport_amount}
              </Text>
            </BetweenFlex>
          )}
          {isNoZeroOrNull(lottery_rate) && (
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                娱乐彩票工资
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {user_data?.team_flow_day_fee_lottery_amount}
              </Text>
            </BetweenFlex>
          )}
        </BetweenFlex> */}
      </StartFlex>
    </div>
  )
}

const Item = ({ item, setSubAgentName, setFilterValue, rate = {}, isDay }) => {
  const [active, setActive] = useState(false)
  const {
    // esport_rate,
    // fish_rate,
    live_rate,
    // lottery_rate,
    // poker_rate,
    slot_rate
    // sport_rate
  } = rate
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
        <StartFlex
          width="auto"
          onClick={() => {
            navigate(
              `/user/fund_details?tabIndex=TeamDetails&sub_agent_id=${item?.sub_agent_id}&username=${item?.username}`
            )
          }}
        >
          <Text lineHeight="36px" color="#6476a0" fontSize="12px" mr="4px">
            查看下一级
          </Text>
          <IconFont
            className="icon-right"
            style={{ fontSize: '12px' }}
            color="#dce5f5"
          />
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
        <BetweenFlex width="49%">
          <Text lineHeight="36px" color="#6476a0" fontSize="12px">
            有效投注
          </Text>
          <Text lineHeight="36px" color="#575e71" fontSize="14px">
            {item?.valid_flow}
          </Text>
        </BetweenFlex>
        <BetweenFlex width="49%">
          <Text lineHeight="36px" color="#6476a0" fontSize="12px">
            盈亏
          </Text>
          <Text lineHeight="36px" color="#575e71" fontSize="14px">
            {item?.net_amount}
          </Text>
        </BetweenFlex>
      </BetweenFlex>
      {active && (
        <>
          <BetweenFlex height="36px" borderBottom="1px  solid #e7ebf9">
            <BetweenFlex width="49%">
              <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                中奖
              </Text>
              <Text lineHeight="36px" color="#575e71" fontSize="14px">
                {item?.payout_amount}
              </Text>
            </BetweenFlex>
            {isNoZeroOrNull(slot_rate) && (
              <BetweenFlex width="49%">
                <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                  {isDay ? '预计可得电子工资' : '电子工资'}
                </Text>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.team_flow_day_fee_slot_amount}
                </Text>
              </BetweenFlex>
            )}
          </BetweenFlex>
          <BetweenFlex height="36px">
            {isNoZeroOrNull(live_rate) && (
              <BetweenFlex width="49%">
                <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                  {isDay ? '预计可得百家乐工资' : '百家乐工资'}
                </Text>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.team_flow_day_fee_live_amount}
                </Text>
              </BetweenFlex>
            )}
            {/* {isNoZeroOrNull(sport_rate) && (
              <BetweenFlex width="49%">
                <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                  体育工资
                </Text>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.team_flow_day_fee_sport_amount}
                </Text>
              </BetweenFlex>
            )} */}
          </BetweenFlex>
          {/* <BetweenFlex height="36px">
            {isNoZeroOrNull(fish_rate) && (
              <BetweenFlex width="49%">
                <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                  捕鱼工资
                </Text>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.team_flow_day_fee_fish_amount}
                </Text>
              </BetweenFlex>
            )}
            {isNoZeroOrNull(poker_rate) && (
              <BetweenFlex width="49%">
                <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                  棋牌工资
                </Text>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.team_flow_day_fee_poker_amount}
                </Text>
              </BetweenFlex>
            )}
          </BetweenFlex>
          <BetweenFlex height="36px">
            {isNoZeroOrNull(esport_rate) && (
              <BetweenFlex width="49%">
                <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                  电竞工资
                </Text>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.team_flow_day_fee_esport_amount}
                </Text>
              </BetweenFlex>
            )}
            {isNoZeroOrNull(lottery_rate) && (
              <BetweenFlex width="49%">
                <Text lineHeight="36px" color="#6476a0" fontSize="12px">
                  娱乐彩票工资
                </Text>
                <Text lineHeight="36px" color="#575e71" fontSize="14px">
                  {item?.team_flow_day_fee_lottery_amount}
                </Text>
              </BetweenFlex>
            )}
          </BetweenFlex> */}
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
export default () => {
  const { t } = useTranslation()
  const [res, setRes] = useState({})
  const { rate } = useSelector(state => state.agent)

  const [teamData, setTeamData] = useState({})
  const { currency } = useSelector(state => state.wallet)
  const { loading } = useSelector(state => state.agent)
  const initialFilters = {
    date: toDayAndTomorrowTimeList[0]?.value,
    currency,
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
  const location = useLocation()
  const { username: s_sub_agent_name } = parse(location.search)

  //ID
  const [sub_agent_name, setSubAgentName] = useState('')
  const [filters, setFilters] = useState(initialFilters)
  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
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

  const dispatch = useDispatch()
  const isDay = filters.date === toDayAndTomorrowTimeList[0].value

  const f = useCallback(() => {
    const params = JSON.parse(JSON.stringify(filters))
    dispatch(fetchEntertainmentInfo(params))
      .then(res => {
        setRes(res)
      })
      .catch(error => {
        setRes({})
        error && Toast.fail(error?.message, 1.5)
      })
    dispatch(fetchThirdTeamDataDetails(params))
      .then(res => {
        setTeamData(res)
      })
      .catch(error => {
        setTeamData({})
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filters])

  useEffect(() => {
    f()
  }, [f])

  useEffect(() => {
    setSubAgentName(s_sub_agent_name || '')
    setFilterValue('sub_agent_name', s_sub_agent_name || null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s_sub_agent_name])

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
  return (
    <Container>
      <BetweenFlex
        bg="#fff"
        height="auto"
        padding="5px 10px 5px"
        maxWidth="500px"
        style={{
          position: 'fixed',
          top: '102px',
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
                navigate(`/user/fund_details?tabIndex=TeamDetails`)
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
                `/user/fund_details?tabIndex=TeamDetails&sub_agent_name=${sub_agent_name}`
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
      <Flex height="auto" flexDirection="column" padding="0 10px">
        {loading && <ListLoading />}
        <TeamTotal
          team_data={res?.team_data || {}}
          sub_agent_name={filters.sub_agent_name}
          rate={rate}
          isDay={isDay}
        />
        <UserInfo
          user_data={res?.user_data || {}}
          sub_agent_name={filters.sub_agent_name}
          rate={rate}
          isDay={isDay}
        />
        <div style={{ width: '100%' }}>
          <BetweenFlex
            height="auto"
            margin="10px 0"
            pl="6px"
            borderLeft="3px solid #4080FF"
          >
            <Text fontSize="14px" fontWeight="bold" color="#575e71">
              {!Boolean(filters.sub_agent_name)
                ? '直属下级'
                : `${filters.sub_agent_name}团队`}
            </Text>
          </BetweenFlex>
          {teamData?.data?.length > 0 &&
            teamData?.data?.map((item, index) => (
              <Item
                isDay={isDay}
                rate={rate}
                key={index.toString()}
                item={item}
                setSubAgentName={setSubAgentName}
                setFilterValue={setFilterValue}
              />
            ))}
        </div>
        {teamData?.data?.length === 0 && !loading && <NoData />}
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
      </Flex>
    </Container>
  )
}

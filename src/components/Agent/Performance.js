import React, { useCallback, useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { DatePicker, Toast } from 'antd-mobile'
import { dayjsWithTZ } from 'utils/timezone'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import Dropdown from 'components/Dropdown'
import { fetchPerformanceInquiry } from 'slices/agent'
import { useDispatch, useSelector } from 'react-redux'
import Icon from 'components/IconFont'
import { ListLoading } from 'components/Loading'
import { setShowModal } from 'slices/ui'
import { toDayAndTomorrowTimeList, fmt, tomorrow } from 'components/Filter'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 100px 0 0;
`
const AgentTeamLayout = styled.div`
  position: relative;
  display: flex;
  width: 100%;
  height: calc(100vh - 250px);
  padding-right: 10px;
  box-sizing: border-box;
  touch-action: none;
`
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
const DirectMember = ({ res = {}, handleJump, loading }) => {
  const { data = [] } = res
  const { t } = useTranslation()
  return (
    <BetweenFlex padding="10px" height="auto" flexDirection="column" pb="40px">
      {data.length === 0 && <NoData />}
      {loading ? (
        <ListLoading />
      ) : (
        data.map((s, i) => {
          return (
            <StartFlex
              key={i}
              padding="10px"
              flexDirection="column"
              height="98px"
              bg="white"
              mb="10px"
              borderRadius="8px"
              boxShadow="0 0 12px 0 #cfdff0"
            >
              <BetweenFlex height="20px">
                <StartFlex width="auto">
                  <Text fontSize="12px" color="#575e71">
                    ID
                  </Text>
                  <Text fontSize="12px" color="active" ml="3px">
                    {s.user_id}
                  </Text>
                </StartFlex>
                <StartFlex width="auto">
                  <StartFlex width="auto">
                    <Text fontSize="12px" color="#909fbb">
                      {t('返佣占比')}
                    </Text>
                    <Text fontSize="12px" color="active">
                      {(s?.c_flow_rate * 100).toFixed(2)}%
                    </Text>
                  </StartFlex>
                  {s.is_agent && (
                    <StartFlex
                      width="auto"
                      ml="10px"
                      onClick={() => {
                        handleJump(s)
                      }}
                    >
                      <Text fontSize="12px" color="#909fbb" mr="3px">
                        {t('团队')}
                      </Text>
                      <Text fontSize="12px" color="active" mr="3px">
                        {s.team_user_count}
                      </Text>
                      <Text fontSize="12px" color="#909fbb" mr="3px">
                        {t('人')}
                      </Text>
                      <Icon
                        className={'icon-fanhui'}
                        color="#909fbb"
                        style={{
                          fontSize: '10px',
                          transform: 'rotate(180deg)'
                        }}
                      />
                    </StartFlex>
                  )}
                </StartFlex>
              </BetweenFlex>
              <BetweenFlex
                height="50px"
                bg="#f6f9fe"
                borderRadius="8px"
                mt="8px"
              >
                <CenterFlex flexDirection="column">
                  <Text color="#575e71" fontSize="12px" fontWeight="500">
                    {s.total_commission}
                  </Text>
                  <Text color="#909fbb" fontSize="12px" mt="5px">
                    {t('返佣金额')}
                  </Text>
                </CenterFlex>
                <CenterFlex width="1px" height="18px" bg="#e7ebf9"></CenterFlex>
                <CenterFlex flexDirection="column">
                  <Text color="#575e71" fontSize="12px" fontWeight="500">
                    {s.bet_amount}
                  </Text>
                  <Text color="#909fbb" fontSize="12px" mt="5px">
                    {t('投注金额')}
                  </Text>
                </CenterFlex>
                <CenterFlex width="1px" height="18px" bg="#e7ebf9"></CenterFlex>
                <CenterFlex flexDirection="column">
                  <Text color="#575e71" fontSize="12px" fontWeight="500">
                    {s.valid_flow || 0}
                  </Text>
                  <Text color="#909fbb" fontSize="12px" mt="5px">
                    {t('有效流水')}
                  </Text>
                </CenterFlex>
              </BetweenFlex>
            </StartFlex>
          )
        })
      )}
    </BetweenFlex>
  )
}

const AgentTeam = ({ res, handleJump, setFilterValue, loading }) => {
  const { max_level, data = [], midd_users = {}, relatively_level } = res
  const { t } = useTranslation()
  const lineList = Object.keys(midd_users)
  const maxLevelList = Array.from(Array(max_level), (v, k) => k)
  return (
    <AgentTeamLayout>
      <StartFlex
        width="80px"
        padding="0 10px"
        flexDirection="column"
        style={{ overflowY: 'auto', overflowX: 'hidden' }}
      >
        <div>
          {lineList.length
            ? [...lineList, lineList.length + 1].map((s, i) => {
                const active = i === lineList.length
                const midd = midd_users[i + 1]
                return (
                  <CenterFlex
                    key={i}
                    width="55px"
                    height={midd ? '50px' : '32px'}
                    borderRadius="8px"
                    bg={active ? 'active' : '#fff'}
                    boxShadow="0 0 12px 0 #cfdff0"
                    flexDirection="column"
                    onClick={() => {
                      handleJump({ user_id: midd })
                    }}
                    mb="10px"
                  >
                    <Text color={active ? 'white' : '#575e71'} fontSize="12px">
                      {s}级
                    </Text>
                    {midd && (
                      <Text
                        color={active ? 'white' : '#575e71'}
                        fontSize="12px"
                      >
                        {midd}
                      </Text>
                    )}
                  </CenterFlex>
                )
              })
            : maxLevelList.map((item, i) => {
                const active = i + 1 === relatively_level
                const midd = midd_users[i + 1]
                return (
                  <CenterFlex
                    key={i}
                    width="55px"
                    height={midd ? '42px' : '32px'}
                    borderRadius="8px"
                    bg={active ? 'active' : '#fff'}
                    boxShadow="0 0 12px 0 #cfdff0"
                    flexDirection="column"
                    onClick={() => {
                      setFilterValue('level', i + 1)
                    }}
                    mb="10px"
                  >
                    <Text color={active ? 'white' : 'active'} fontSize="12px">
                      {i + 1}级
                    </Text>
                    {midd && (
                      <Text color={active ? 'white' : 'active'} fontSize="12px">
                        {midd}
                      </Text>
                    )}
                  </CenterFlex>
                )
              })}
        </div>
      </StartFlex>
      <StartFlex flexDirection="column" style={{ overflow: 'auto' }}>
        <div style={{ width: '100%', paddingBottom: '40px' }}>
          {data.length === 0 && <NoData />}
          {loading ? (
            <ListLoading />
          ) : (
            data.map((s, i) => {
              return (
                <StartFlex
                  key={i}
                  padding="10px"
                  flexDirection="column"
                  height="98px"
                  bg="white"
                  mb="10px"
                  borderRadius="8px"
                  boxShadow="0 0 12px 0 #cfdff0"
                >
                  <BetweenFlex height="20px">
                    <StartFlex width="auto">
                      <Text fontSize="12px" color="#575e71">
                        ID
                      </Text>
                      <Text fontSize="12px" color="active" ml="3px">
                        {s.user_id}
                      </Text>
                    </StartFlex>
                    <StartFlex width="auto">
                      <StartFlex width="auto">
                        <Text fontSize="12px" color="#909fbb">
                          {t('返佣占比')}
                        </Text>
                        <Text fontSize="12px" color="active">
                          {(s?.c_flow_rate * 100).toFixed(2)}%
                        </Text>
                      </StartFlex>
                      {s.is_agent && (
                        <StartFlex
                          width="auto"
                          ml="10px"
                          onClick={() => {
                            handleJump(s)
                          }}
                        >
                          <Text fontSize="12px" color="#909fbb" mr="3px">
                            {t('团队')}
                          </Text>
                          <Text fontSize="12px" color="active" mr="3px">
                            {s.team_user_count}
                          </Text>
                          <Text fontSize="12px" color="#909fbb" mr="3px">
                            {t('人')}
                          </Text>
                          <Icon
                            className={'icon-fanhui'}
                            color="#909fbb"
                            style={{
                              fontSize: '10px',
                              transform: 'rotate(180deg)'
                            }}
                          />
                        </StartFlex>
                      )}
                    </StartFlex>
                  </BetweenFlex>
                  <BetweenFlex
                    height="50px"
                    bg="#f6f9fe"
                    borderRadius="8px"
                    mt="8px"
                  >
                    <CenterFlex flexDirection="column">
                      <Text color="#575e71" fontSize="12px" fontWeight="500">
                        {s.total_commission}
                      </Text>
                      <Text color="#909fbb" fontSize="12px" mt="5px">
                        {t('团队返佣')}
                      </Text>
                    </CenterFlex>
                    <CenterFlex
                      width="1px"
                      height="18px"
                      bg="#e7ebf9"
                    ></CenterFlex>
                    <CenterFlex flexDirection="column">
                      <Text color="#575e71" fontSize="12px" fontWeight="500">
                        {s.bet_amount}
                      </Text>
                      <Text color="#909fbb" fontSize="12px" mt="5px">
                        {t('团队投注金额')}
                      </Text>
                    </CenterFlex>
                    <CenterFlex
                      width="1px"
                      height="18px"
                      bg="#e7ebf9"
                    ></CenterFlex>
                    <CenterFlex flexDirection="column">
                      <Text color="#575e71" fontSize="12px" fontWeight="500">
                        {s.valid_amount}
                      </Text>
                      <Text color="#909fbb" fontSize="12px" mt="5px">
                        {t('团队有效投注')}
                      </Text>
                    </CenterFlex>
                  </BetweenFlex>
                </StartFlex>
              )
            })
          )}
        </div>
      </StartFlex>
    </AgentTeamLayout>
  )
}
const Input = styled.input`
  width: 100px;
  height: 28px;
  line-height: 28px;
  font-size: 12px;
  padding-left: 10px;
  padding-right: 30px;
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
const MAP = {
  user: DirectMember,
  team: AgentTeam
}

const Performance = () => {
  const { t } = useTranslation()
  const [res, setRes] = useState({})
  const { currency } = useSelector(state => state.wallet)
  const tabData = [
    { label: `${t('直属会员')}(${res?.level_1_users || 0})`, value: 'user' },
    { label: `${t('代理团队')}(${res?.team_users || 0})`, value: 'team' }
  ]

  const initialFilters = {
    date: toDayAndTomorrowTimeList[0]?.value,
    currency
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
  const [sub_agent_id, setSubAgentId] = useState('')
  //币种
  const [tabIndex, setTabIndex] = useState(0)
  const tab = tabData[tabIndex]
  const query_type = useMemo(() => {
    return tab.value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabIndex])
  const [filters, setFilters] = useState(initialFilters)
  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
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
  const [loading, setLoading] = useState(false)
  const f = useCallback(() => {
    setLoading(true)
    const params = JSON.parse(JSON.stringify(filters))
    if (query_type === 'user' || params.sub_agent_id) {
      delete params.level
    }
    params.query_type = query_type
    dispatch(fetchPerformanceInquiry(params))
      .then(res => {
        setRes(res)
      })
      .catch(error => {
        setRes({})
        const message = error.message
        if ('当前非代理,请先升级为代理' === message) {
          dispatch(
            setShowModal({
              type: 'SHARE'
            })
          )
        } else {
          error && Toast.fail(error.message, 1.5)
        }
      })
      .finally(() => {
        setLoading(false)
      })
  }, [dispatch, filters, query_type])
  useEffect(() => {
    f()
  }, [f])

  const handleJump = ({ user_id }) => {
    setTabIndex(1)
    setSubAgentId(user_id)
    setFilterValue('sub_agent_id', user_id)
  }
  const Component = MAP[query_type]

  return (
    <Layout>
      <StartFlex
        height="auto"
        flexDirection="column"
        style={{
          position: 'fixed',
          top: '84px',
          zIndex: 1,
          maxWidth: '500px'
        }}
      >
        <StartFlex
          bg="white"
          padding="5px 10px"
          height="auto"
          flexDirection="column"
        >
          {/* TAB */}
          <BetweenFlex bg="#f2f7ff" borderRadius="6px" height="28px">
            {tabData.map((s, i) => {
              const active = i === tabIndex
              return (
                <CenterFlex
                  key={i}
                  borderRadius="6px"
                  width="50%"
                  bg={active ? 'active' : 'transparent'}
                  color={active ? 'white' : '#575e71'}
                  fontSize="12px"
                  onClick={() => {
                    setTabIndex(i)
                    setSubAgentId('')
                    setFilterValue('sub_agent_id', null)
                  }}
                >
                  {s.label}
                </CenterFlex>
              )
            })}
          </BetweenFlex>
          {/* 日期输入ID */}
          <BetweenFlex mt="5px">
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
                <Text
                  fontSize="12px"
                  color={customVisible ? 'active' : '#aab7cf'}
                >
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
                value={sub_agent_id}
                onChange={e => {
                  setSubAgentId(e.target.value)
                }}
                onBlur={e => {
                  setFilterValue('sub_agent_id', e.target.value || null)
                }}
                placeholder="输入ID"
              />
              {sub_agent_id === '' ? (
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
                    setSubAgentId('')
                    setFilterValue('sub_agent_id', null)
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
                  setFilterValue('sub_agent_id', sub_agent_id || null)
                }}
              >
                {t('查找')}
              </CenterFlex>
            </StartFlex>
            <Dropdown
              top="155px"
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
        </StartFlex>
        {/* 统计 */}
        <BetweenFlex height="30px" padding="0 10px" bg="#f7f9ff">
          <Text color="#575e71" fontSize="12px">
            {t('收益')}
          </Text>
          <StartFlex width="auto">
            <Text color="#909fbb" fontSize="12px" mr="5px">
              {t('直属')}
            </Text>
            <Text color="active" fontSize="12px" mr="10px">
              {res?.user_commission}
            </Text>
            <Text color="#909fbb" fontSize="12px" mr="5px">
              {t('团队')}
            </Text>
            <Text color="active" fontSize="12px">
              {res?.team_commission}
            </Text>
          </StartFlex>
        </BetweenFlex>
      </StartFlex>
      <StartFlex flexDirection="column">
        {/* 列表 */}
        <Component
          res={res}
          handleJump={handleJump}
          setFilterValue={setFilterValue}
          loading={loading}
        />
      </StartFlex>
    </Layout>
  )
}
export default Performance

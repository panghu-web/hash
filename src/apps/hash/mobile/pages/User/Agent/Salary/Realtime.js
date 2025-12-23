import React, { useCallback, useEffect, useState, useRef } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { DatePicker, Toast } from 'antd-mobile'
import IconFont from 'components/IconFont'
import { dayjsWithTZ } from 'utils/timezone'
import {
  CenterFlex,
  Flex,
  BetweenFlex,
  Text,
  StartFlex,
  Img
} from 'components/El'
import { useSelector, useDispatch } from 'react-redux'
import Dropdown from 'components/Dropdown'
import { fetchRealtimeInfo, changeRealRate } from 'slices/agent'
import { CURRENCY_UNIT } from 'enum'
import CurrencyIcon from 'components/CurrencyIcon'
import MessageModel from 'components/MessageModel'
import { setShowModal, setVisible } from 'slices/ui'
import { useClickAway } from 'ahooks'
import { geneRateConfig } from 'utils'
import { ListLoading } from 'components/Loading'
import { toDayAndTomorrowTimeList, fmt, tomorrow } from 'components/Filter'

const Input = styled.input`
  width: 100px;
  height: 28px;
  line-height: 28px;
  font-size: 12px;
  padding-left: 10px;
  /* padding-right: 30px; */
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

export const Total = ({ real_flow_amount = '0.00', real_rate = 0 }) => {
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)
  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      bg="#fff"
      padding="10px 15px"
      boxShadow="0 0 12px 0 #cfdff0"
      borderRadius="8px"
      mt="10px"
    >
      <BetweenFlex height="auto">
        <StartFlex width="auto">
          <Text color="#909fbb" fontSize="12px" mr="3px" lineHeight="12px">
            {t('已得工资')}
          </Text>
          <CurrencyIcon type={currency} width="12px" />
          <Text color="#909fbb" fontSize="12px" ml="2px">
            {CURRENCY_UNIT[currency]}
          </Text>
        </StartFlex>

        {/* <StartFlex
          width="auto"
          onClick={() => {
            navigate(`/user/promote?tabIndex=RealtimeDesc`)
          }}
        >
          <Text color="active" fontSize="12px">
            实时工资说明
          </Text>
          <IconFont
            className="icon-right"
            style={{ fontSize: '10px' }}
            color={'active'}
            ml="4px"
          />
        </StartFlex> */}
      </BetweenFlex>
      <StartFlex height="20px">
        <Text color="#909fbb" fontSize="12px">
          (我的工资比例：{(real_rate * 100)?.toFixed(2)}%)
        </Text>
      </StartFlex>
      <BetweenFlex height="auto">
        <StartFlex width="auto">
          <Text color="#575e71" fontSize="30px">
            {real_flow_amount}
          </Text>
        </StartFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

const SetRealtimeModalContent = ({ hideClick, extra }) => {
  const { item, refresh } = extra
  const rateRefDropdown = useRef(null)
  const [rateVisible, setRateVisible] = useState(false)
  useClickAway(() => {
    setRateVisible(false)
  }, [rateRefDropdown])

  const { real_rate, loading } = useSelector(state => state.agent)
  const rates = geneRateConfig(real_rate)
  const initialFilters = {
    ...(item?.agent_sub_rate ? { rate: item?.agent_sub_rate } : {}),
    sub_agent_id: item.user_id
  }
  const [filters, setFilters] = useState(initialFilters)
  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
  }
  const dispatch = useDispatch()
  const handleSubmit = useCallback(async () => {
    if (loading) return
    // if (!filters.rate) {
    //   Toast.fail('请设置实时工资比例', 1)
    //   return
    // }
    try {
      const res = await dispatch(changeRealRate(filters))
      setTimeout(refresh, 100)
      Toast.success(res.data?.message, 1)
      hideClick()
    } catch (e) {
      Toast.fail(e?.message, 2)
    }
  }, [filters, dispatch, loading, hideClick, refresh])

  return (
    <StartFlex flexDirection="column" height="auto" padding="10px">
      <StartFlex color="#575e71" lineHeight="40px">
        实时工资比例
      </StartFlex>
      <div
        ref={rateRefDropdown}
        style={{ width: '100%', position: 'relative' }}
      >
        <BetweenFlex
          height="40px"
          borderRadius="8px"
          border="1px solid #e7ebf9"
          bg="#f6f9fe"
          padding="10px"
          onClick={() => {
            if (initialFilters?.rate === rates[rates.length - 1]) {
              return
            }
            setRateVisible(!rateVisible)
          }}
        >
          <StartFlex width="auto">
            {filters.rate ? (
              <Text color="#575e71" fontSize="12px" fontWeight="500">
                实时工资比例：{(filters.rate * 100)?.toFixed(2)}%
              </Text>
            ) : (
              <Text color="#575e71" fontSize="12px" fontWeight="500">
                未设置
              </Text>
            )}
          </StartFlex>
          <Img
            src={require('assets/agent/sjx.png')}
            width="10px"
            height="auto"
            style={{
              transform: `rotate(${rateVisible ? '180deg' : '0deg'})`
            }}
          />
        </BetweenFlex>
        {rateVisible && (
          <div
            style={{
              borderRadius: '6px',
              background: '#f6f9fe',
              border: '1px solid #e7ebf9',
              height: 'auto',
              width: '100%',
              boxSizing: 'border-box',
              position: 'absolute',
              top: '45px',
              left: '0',
              zIndex: 1,
              padding: '10px 10px',
              maxHeight: '200px',
              overflowY: 'auto'
            }}
          >
            {!filters.rate && (
              <BetweenFlex
                height="40px"
                bg={!filters.rate ? 'active' : 'transparent'}
                padding="0 10px"
                borderRadius="8px"
                onClick={() => {
                  setRateVisible(false)
                  setFilterValue('rate', null)
                }}
              >
                <StartFlex width="auto">
                  <Text
                    color={!filters.rate ? '#fff' : '#575e71'}
                    fontSize="12px"
                  >
                    未设置
                  </Text>
                </StartFlex>
              </BetweenFlex>
            )}
            {rates?.length ? (
              rates
                .filter(s =>
                  initialFilters?.rate ? s > initialFilters?.rate : true
                )
                .map((s, i) => {
                  const active = s === filters.rate
                  return (
                    <BetweenFlex
                      key={i}
                      height="40px"
                      bg={active ? 'active' : 'transparent'}
                      padding="0 10px"
                      borderRadius="8px"
                      onClick={() => {
                        setRateVisible(false)
                        setFilterValue('rate', s)
                      }}
                    >
                      <StartFlex width="auto">
                        <Text
                          color={active ? '#fff' : '#575e71'}
                          fontSize="12px"
                        >
                          实时工资比例：{(s * 100).toFixed(2)}%
                        </Text>
                      </StartFlex>
                    </BetweenFlex>
                  )
                })
            ) : (
              <BetweenFlex height="40px" bg={'transparent'} borderRadius="8px">
                <StartFlex width="auto">
                  <Text color={'#575e71'} fontSize="12px">
                    没有实时工资比例
                  </Text>
                </StartFlex>
              </BetweenFlex>
            )}
          </div>
        )}
      </div>
      <StartFlex style={{ marginTop: '10px' }}>
        <Text color="active" fontSize="12px">
          温馨提示：
        </Text>
        <Text color="#575e71" fontSize="12px">
          工资比例只允许上调，不得下调，请谨慎设置。
        </Text>
      </StartFlex>
      <CenterFlex
        width="35%"
        height="40px"
        color="#fff"
        bg="active"
        borderRadius="8px"
        mt="10px"
        onClick={() => {
          handleSubmit()
        }}
      >
        确定
      </CenterFlex>
    </StartFlex>
  )
}
const SetRealtimeModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'SetRealtimeModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`实时工资比例`)}
      buttonShow={false}
      extra={extra}
      Contents={SetRealtimeModalContent}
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

const Item = ({ item, refresh, real_rate }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const {
    real_flow_amount, // 实时工资
    valid_flow, // 有效投注
    agent_sub_rate, // 工资比例
    lott_odds, //彩票赔率
    // username, // 用户名字
    user_id, // 用户id
    net_amount // 盈利
  } = item || {}
  return (
    <StartFlex
      bg="#fff"
      borderRadius="8px"
      height="auto"
      padding="10px"
      flexDirection="column"
      boxShadow="0 0 12px 0 #cfdff0"
      mt="10px"
    >
      <BetweenFlex height="20px">
        <StartFlex width="auto">
          {/* <Text color="#324558">ID</Text> */}
          <Text color="active">{user_id}</Text>
          {real_rate > 0 && (
            <IconFont
              className="icon-yxsz"
              style={{ fontSize: '12px' }}
              color="#324558"
              ml="4px"
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'SetRealtimeModal',
                    extra: { item, refresh }
                  })
                )
              }}
            />
          )}
        </StartFlex>
        {Boolean(lott_odds) && (
          <Text fontSize="12px" color="#909fbb">
            {t('彩票赔率')}：{lott_odds}
          </Text>
        )}
      </BetweenFlex>
      <BetweenFlex bg="#f6f9fe" borderRadius="8px" height="60px" mt="10px">
        {real_rate > 0 && (
          <>
            <CenterFlex flexDirection="column">
              <Text fontSize="12px" color="#575e71">
                {(agent_sub_rate * 100)?.toFixed(2)}%
              </Text>
              <Text fontSize="12px" color="#909fbb" mt="5px">
                {t('工资比例')}
              </Text>
            </CenterFlex>
            <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
            <CenterFlex flexDirection="column">
              <Text fontSize="12px" color="#575e71">
                {real_flow_amount}
              </Text>
              <Text fontSize="12px" color="#909fbb" mt="5px">
                {t('实时工资')}
              </Text>
            </CenterFlex>
          </>
        )}

        <CenterFlex width="1px" bg="#e7ebf9" height="18px" />
        <CenterFlex flexDirection="column">
          <Text fontSize="12px" color="#575e71">
            {valid_flow}
          </Text>
          <Text fontSize="12px" color="#909fbb" mt="5px">
            {t('有效投注')}
          </Text>
        </CenterFlex>
        <CenterFlex flexDirection="column">
          <Text fontSize="12px" color="#575e71">
            {net_amount}
          </Text>
          <Text fontSize="12px" color="#909fbb" mt="5px">
            {t('盈利')}
          </Text>
        </CenterFlex>
      </BetweenFlex>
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
  const { currency } = useSelector(state => state.wallet)
  const { loading, real_rate } = useSelector(state => state.agent)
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
  useEffect(() => {
    setFilterValue('currency', currency)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency])

  useEffect(() => {
    setFilterValue('date', customDate || date)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date, customDate])

  const dispatch = useDispatch()

  const f = useCallback(() => {
    const params = JSON.parse(JSON.stringify(filters))
    dispatch(fetchRealtimeInfo(params))
      .then(res => {
        setRes(res)
      })
      .catch(error => {
        error && Toast.fail(error?.message, 1.5)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filters])

  useEffect(() => {
    f()
  }, [f])

  return (
    <Flex height="auto" flexDirection="column">
      <BetweenFlex bg="#fff" padding="5px 10px">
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
              setFilterValue('sub_agent_name', e.target.value || null)
            }}
            placeholder="输入账号"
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
                setFilterValue('sub_agent_name', null)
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
              setFilterValue('sub_agent_name', sub_agent_name || null)
            }}
          >
            {t('查找')}
          </CenterFlex>
        </StartFlex>
        <Dropdown
          top="160px"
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
        {real_rate > 0 ? (
          <Total
            real_flow_amount={res?.user_real_data?.real_flow_amount || '0.0'}
            real_rate={res?.user_real_data?.real_rate}
          />
        ) : (
          <Flex justifyContent="flex-end" height="auto" mt="10px">
            
          </Flex>
        )}

        {res?.team_real_data?.length === 0 && !loading && <NoData />}
        {loading && <ListLoading />}
        {res?.team_real_data?.map((item, index) => (
          <Item real_rate={real_rate} key={index} item={item} refresh={f} />
        ))}
      </Flex>
      <SetRealtimeModal />
    </Flex>
  )
}

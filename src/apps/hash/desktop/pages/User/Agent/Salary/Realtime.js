import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex,
  ColumnCenterFlex,
  Img
} from 'components/El'

import { ListLoading } from 'components/Loading'
import {
  NoData,
  currencyDefaultList,
  desktopTimeOptions
} from 'components/Filter'
// import { navigate } from '@reach/router'
import CurrencyIcon from 'components/CurrencyIcon'
import { Select, DatePicker, Radio, Input } from 'antd'
import IconFont from 'components/IconFont2'
import moment from 'moment'
import { Toast } from 'antd-mobile'
import { changeRealRate, fetchRealtimeInfo } from 'slices/agent'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { setShowModal, setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { useClickAway } from 'ahooks'
import { geneRateConfig } from 'utils'

const { RangePicker } = DatePicker
const { Option } = Select

const Settings = ({ item, refresh }) => {
  const dispatch = useDispatch()

  return (
    <IconFont
      className="icon-yxsz"
      style={{ fontSize: '12px', cursor: 'pointer' }}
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

  console.log(initialFilters, rates[rates.length - 1])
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

const columns = [
  {
    label: 'ID',
    width: '20%',
    render: ({ item }) => {
      return <Text color="#333">{item?.user_id}</Text>
    }
  },
  {
    label: '工资比例',
    width: '24%',
    render: ({ item }) => {
      return (
        <Text fontSize="14px" color="active">
          {(item?.agent_sub_rate * 100)?.toFixed(2)}%
        </Text>
      )
    }
  },
  {
    label: '实时工资',
    width: '24%',
    render: ({ item, filters }) => {
      return (
        <>
          <CurrencyIcon type={filters?.currency} width="12px" />

          <Text marginLeft="5px" fontSize="14px" color="active">
            {item?.real_flow_amount}
          </Text>
        </>
      )
    }
  },
  {
    label: '有效投注',
    width: '12%',
    render: ({ item, filters }) => {
      return (
        <>
          <CurrencyIcon type={filters?.currency} width="12px" />

          <Text marginLeft="5px" fontSize="14px" color="active">
            {item?.valid_flow}
          </Text>
        </>
      )
    }
  },
  {
    label: '盈亏',
    width: '12%',
    render: ({ item, filters }) => {
      return (
        <>
          <CurrencyIcon type={filters?.currency} width="12px" />

          <Text marginLeft="5px" fontSize="14px" color="active">
            {item?.net_amount}
          </Text>
        </>
      )
    }
  },
  {
    label: '操作',
    width: '24%',
    render: ({ item, refresh }) => {
      return <Settings item={item} refresh={refresh} />
    }
  }
]

const ResultItem = ({ item, index, refresh, isShow, filters }) => {
  return (
    <BetweenFlex
      height="40px"
      onClick={e => {
        // navigate('/user/recharge_details', { state: { item } })
      }}
    >
      {columns
        .filter(item => {
          // 如果 !isShow 为 true，过滤掉 "工资比例" 和 "实时工资"
          if (!isShow) {
            return !['工资比例', '实时工资'].includes(item.label)
          }
          // 如果 isShow 为 true，保留所有选项
          return true
        })
        .map((s, i) => {
          const { width, field, render } = s
          return (
            <CenterFlex flex={1} key={i} width={width}>
              {render ? (
                render({
                  item,
                  index,
                  option: s,
                  refresh,
                  filters
                })
              ) : (
                <Text
                  color="#6476a0"
                  fontSize="13px"
                  lineHeight="20px"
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
const Filter = ({
  filters,
  setFilterValue,
  resetFilters,
  fetchData,
  ...props
}) => {
  return (
    <StartFlex flexDirection="column" height="auto">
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
            }}
          >
            {currencyDefaultList
              .filter(s => s.value)
              .map((s, i) => {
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
          <Text color="#575e71" fontSize="13px" ml="15px" mr="15px">
            账号查询
          </Text>
          <Input
            className="custom-input"
            style={{ width: 100 }}
            placeholder="账号"
            onBlur={e => {
              setFilterValue('sub_agent_name', e.target.value)
            }}
          />
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex height="auto" mt="5px">
        <StartFlex width="auto">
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
        <StartFlex width="auto">
          <Button
            height="36px"
            width="100px"
            borderRadius="8px"
            bg="active"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              fetchData()
            }}
          >
            <Text color="#fff" fontSize="14px">
              查询
            </Text>
          </Button>
          <Button
            height="36px"
            width="100px"
            borderRadius="8px"
            ml="15px"
            bg="transparent"
            border="1px solid #4080FF"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              resetFilters()
            }}
          >
            <Text color="active" fontSize="14px">
              重置
            </Text>
          </Button>
        </StartFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

const Result = ({ res, refresh, isShow, filters }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem
          filters={filters}
          isShow={isShow}
          refresh={refresh}
          key={i}
          item={s}
          index={i}
        />
      ))}
    </>
  )
}
// 已得工资
const TableResult = ({
  real_flow_amount = '0.00',
  real_rate = 0,
  filters = {}
}) => {
  const { t } = useTranslation()
  const { currency } = filters
  return (
    <ColumnCenterFlex
      mt="10px"
      bg="#f6f9fe"
      borderRadius="8px"
      padding="8px 15px"
    >
      <StartFlex
        height="auto"
        padding="2px 10px"
        borderBottom="1px solid #e7ebf9"
      >
        <Text fontSize="18px" color="#909fbb">
          {t('已得工资')}
          <Text ml="5px" fontSize="12px" color="#909fbb">
            ({t('我的工资比例')}：{(real_rate * 100)?.toFixed(2)}%)
          </Text>
        </Text>
      </StartFlex>
      <StartFlex padding="2px 10px" height="auto" margin="10px 0">
        <CurrencyIcon type={Number(currency)} width="24px" />
        <Text color="#575e71" marginLeft="10px" fontSize="30px">
          {real_flow_amount}
        </Text>
      </StartFlex>
    </ColumnCenterFlex>
  )
}

// main
const RechargeLog = () => {
  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.agent)

  const { currency } = useSelector(state => state.wallet)
  const [res, setRes] = useState({})

  const initialFilters = {
    date: desktopTimeOptions[0]?.value,
    currency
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

  const state = {
    filters,
    setFilterValue,
    resetFilters: () => {
      setFilters(initialFilters)
    },
    fetchData: f
  }
  useEffect(() => {
    f()
  }, [f])
  const isShow = res?.user_real_data?.real_rate > 0
  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Filter {...state} />

      {isShow && (
        <TableResult
          filters={filters}
          real_flow_amount={res?.user_real_data?.real_flow_amount || '0.0'}
          real_rate={res?.user_real_data?.real_rate}
        />
      )}
      <BetweenFlex
        borderLeft="3px solid #4080FF"
        margin="10px 0"
        padding="0 5px"
      >
        <Text fontSize="18px" fontWeight="bold" color="#333">
          下级团队
        </Text>
      </BetweenFlex>
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        minHeight="442px"
        mb="10px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#fff 0, #fff 40px, #f6f9fe 40px, #f6f9fe 80px)'
        }}
      >
        <BetweenFlex height="40px">
          {columns
            .filter(item => {
              // 如果 !isShow 为 true，过滤掉 "工资比例" 和 "实时工资"
              if (!isShow) {
                return !['工资比例', '实时工资'].includes(item.label)
              }
              // 如果 isShow 为 true，保留所有选项
              return true
            })
            .map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width={s.width}
                  flex={1}
                  color="#6476a0"
                  fontSize="14px"
                  borderRight={
                    i !== columns.length - 1 ? '1px solid #e7ebf9' : ''
                  }
                  height="auto"
                >
                  {s.label}
                </CenterFlex>
              )
            })}
        </BetweenFlex>
        <Result
          filters={filters}
          isShow={isShow}
          res={{ data: res?.team_real_data }}
          refresh={f}
        />
        {res?.team_day_data?.length === 0 && !loading && <NoData />}

        {loading && <ListLoading relativeParent="absolute" />}
      </Flex>
      <SetRealtimeModal />
    </StartFlex>
  )
}
export default RechargeLog

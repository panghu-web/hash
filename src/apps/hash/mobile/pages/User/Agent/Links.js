import React, { useRef, useState, useCallback, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import { useDispatch, useSelector } from 'react-redux'
import IconFont from 'components/IconFont'
import MessageModel from 'components/MessageModel'
import { setShowModal, setVisible } from 'slices/ui'
import { useClickAway } from 'ahooks'
import {
  StartFlex,
  BetweenFlex,
  Text,
  Img,
  CenterFlex,
  ColumnFlex
} from 'components/El'
import {
  fetchAgentBotLink,
  fetchAgentLinks,
  createAgentLink,
  deleteAgentLink,
  fetchRealtimeRate
} from 'slices/agent'
import {
  copyTextToClipboard,
  /*geneRateArray, */ createRateArray,
  geneRateArray
} from 'utils'
import Share from './Share'
import { ListLoading } from 'components/Loading'
import { DAY_SALARY_RATE } from 'enum'
import DropdownSelect from 'components/DropdownSelect'
import Decimal from 'decimal.js'
import { Tooltip } from 'antd'
import { navigate } from '@reach/router'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 60px;
`
const Input = styled.textarea`
  flex: 1;
  font-size: 12px;
  color: #575e71;
  box-sizing: border-box;
  background-color: transparent;
  border: none;
  min-height: 40px;
  max-width: 100%;
  width: 100%;
  :focus {
  }
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`

const LinkTagItem = styled(CenterFlex)`
  position: relative;
  width: 48%;
  height: 38px;
  /* margin-right: 12px; */
  font-size: 14px;
  color: ${props => props.color};
  font-weight: ${props => props.weight};
  border-radius: 8px;
  border-width: 1px;
  border-style: solid;
  border-color: ${props => props.bcolor};
  background-color: ${props => props.bgcolor};
  overflow: hidden;
  cursor: pointer;
  &.active {
    &:before {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      width: 0;
      height: 0;
      border-bottom: 20px solid #5180f6;
      border-left: 20px solid transparent;
    }
    &:after {
      content: '';
      position: absolute;
      right: 1px;
      bottom: 6px;
      width: 8px;
      height: 4px;
      border: 1px solid #fff;
      border-top: none;
      border-right: none;
      transform: rotate(-55deg);
      background-color: transparent;
      z-index: 9;
    }
  }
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

const minOdds = 1900
const AddLinkModalContent = ({ hideClick, extra }) => {
  const { callback } = extra
  const {
    real_rate,
    loading,
    lott_odds,
    hash_odds,
    cfc_id,
    rate,
    agent_commission_fee_confs,
    hash_agent_commission_fee_confs,
    hash_cfc_id
  } = useSelector(state => state.agent)

  const { slot_rate, live_rate, lott_real_rate, esport_rate, sport_rate } = rate

  const odds = geneRateArray(minOdds, lott_odds)?.reverse()
  const hashOdds = geneRateArray(minOdds, hash_odds)?.reverse()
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
    lott_odds,
    hash_odds,
    note: '',
    default: true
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

  const hashCfcIdRefDropdown = useRef(null)
  const [hashCfcIdVisible, setHashCfcIdVisible] = useState(false)

  useClickAway(() => {
    setCfcIdVisible(false)
  }, [cfcIdRefDropdown])
  useClickAway(() => {
    setHashCfcIdVisible(false)
  }, [hashCfcIdRefDropdown])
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
      const res = await dispatch(createAgentLink(filters))
      Toast.success(res.data?.message, 3)
      callback && callback()

      hideClick()
    } catch (e) {
      Toast.fail(e?.message, 3)
    }
  }, [loading, dispatch, filters, callback, hideClick])

  const isTopLevel = ['merchant'].includes(rate.user_type)

  return (
    <StartFlex
      flexDirection="column"
      height="auto"
      padding="0 10px"
      style={{ overflow: 'auto' }}
    >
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
                    哈希日结工资比例：最低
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
                {_hash_agent_commission_fee_confs.map((s, i) => {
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
                        console.log(s)

                        setFilterValue('hash_cfc_id', s.id)
                      }}
                    >
                      <StartFlex width="auto">
                        <Text
                          color={active ? '#fff' : '#575e71'}
                          fontSize="12px"
                        >
                          {s.id === undefined
                            ? '未设置'
                            : `哈希日结工资比例：最低${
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
      {Boolean(lott_real_rate) && (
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
                setCfcIdVisible(!cfcIdVisible)
              }}
            >
              <StartFlex width="auto">
                {Boolean(cfcIdItem?.id) ? (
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
                  top: '35px',
                  left: '0',
                  zIndex: 1,
                  padding: '10px',
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}
              >
                {_agent_commission_fee_confs.map((s, i) => {
                  const active = cfcIdItem?.id === s.id
                  return (
                    <BetweenFlex
                      key={i}
                      height="34px"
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
                            ? '未设置'
                            : `彩票日结工资比例：最低 ${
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

      {Boolean(slot_rate) && (
        <>
          <StartFlex color="#575e71" lineHeight="34px">
            电子日结工资比例
          </StartFlex>
          <DropdownSelect
            marginBottom="0"
            options={[
              undefined,
              ...createRateArray(0.001, slot_rate, 0.001).map(Number)
            ]}
            selectedValue={filters.slot_rate}
            setSelectedValue={e => {
              setFilterValue('slot_rate', e)
            }}
            name="电子日结工资比例"
            labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
          />
        </>
      )}
      {Boolean(live_rate) && (
        <>
          <StartFlex color="#575e71" lineHeight="34px">
            百家乐日结工资比例
          </StartFlex>
          <DropdownSelect
            marginBottom="0"
            options={[
              undefined,
              ...createRateArray(0.001, live_rate, 0.001).map(Number)
            ]}
            selectedValue={filters.live_rate}
            setSelectedValue={e => {
              setFilterValue('live_rate', e)
            }}
            name="百家乐日结工资比例"
            labelFormatter={rate => `${(rate * 100).toFixed(2)}%`}
          />
        </>
      )}
      {Boolean(sport_rate) && (
        <>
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
          />
        </>
      )}

      {Boolean(esport_rate) && (
        <>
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
          />
        </>
      )}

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
      /> */}
      <StartFlex lineHeight="34px">
        <Text color="#575e71" mr="8px">
          链接标记
        </Text>
        <Tooltip
          trigger="click"
          placement="top"
          title={
            '1.默认链接将会成为您TG机器人及红包推广用的链接 2.默认链接只能创建一条，请谨慎选择'
          }
        >
          <IconFont
            className={'icon-jiaoceng'}
            color="active"
            style={{ fontSize: '14px' }}
          />
        </Tooltip>
      </StartFlex>
      <BetweenFlex height="40px">
        <LinkTagItem
          className={!filters.default ? 'active' : ''}
          weight={!filters.default ? 600 : 400}
          color={!filters.default ? 'active' : '#575e71'}
          bgcolor={!filters.default ? '#e1f1ff' : '#f6f9fe'}
          bcolor={!filters.default ? '#5180f6' : '#e7ebf9'}
          onClick={() => {
            setFilterValue('default', false)
          }}
        >
          普通链接
        </LinkTagItem>
        <LinkTagItem
          className={filters.default ? 'active' : ''}
          weight={filters.default ? 600 : 400}
          color={filters.default ? 'active' : '#575e71'}
          bgcolor={filters.default ? '#e1f1ff' : '#f6f9fe'}
          bcolor={filters.default ? '#5180f6' : '#e7ebf9'}
          onClick={() => {
            setFilterValue('default', true)
          }}
        >
          默认链接
        </LinkTagItem>
      </BetweenFlex>
      <StartFlex color="#575e71" lineHeight="34px">
        说明
      </StartFlex>
      <CenterFlex
        height="auto"
        borderRadius="8px"
        border="1px solid #e7ebf9"
        bg="#f6f9fe"
        padding="10px"
      >
        <Input
          value={filters.note}
          placeholder="清输入说明"
          onChange={e => {
            setFilterValue('note', e.target.value)
          }}
        />
      </CenterFlex>
      <StartFlex
        flexDirection={'column'}
        alignItems={'flex-start'}
        style={{ gap: '5px', marginTop: '10px' }}
      >
        <Text color="active" fontSize="12px">
          温馨提示：
        </Text>
        <Text color="#575e71" fontSize="12px">
          1.通过链接注册的账号将会成为您的下级
        </Text>
        <Text color="#575e71" fontSize="12px">
          2.工资比例只允许上调，不得下调，请谨慎设置。
        </Text>
      </StartFlex>
      <CenterFlex
        style={{
          minHeight: '40px'
        }}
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
const AddLinkModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'AddLinkModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`创建代理链接`)}
      buttonShow={false}
      extra={extra}
      Contents={AddLinkModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        maxHeight: '90%',
        height: 'auto',
        width: '90%'
      }}
    />
  ) : null
}

const Details = ({ item, handleOpen }) => {
  const dispatch = useDispatch()

  return (
    <IconFont
      className="icon-xxx"
      style={{ fontSize: '16px', cursor: 'pointer' }}
      color="#324558"
      ml="8px"
      onClick={e => {
        e.stopPropagation()
        dispatch(
          setShowModal({
            type: 'DetaiLinklModal',
            extra: { item, handleOpen }
          })
        )
      }}
    />
  )
}
const DetaiLinklModalContent = ({ extra = {} }) => {
  const { item } = extra
  const { t } = useTranslation()
  const {
    id = 0,
    user_nums = 0,
    lott_odds = 0,
    hash_odds = 0,
    slot_rate,
    live_rate,
    note = '',
    cfc,
    hash_cfc
  } = item

  const link = `${window.location.origin}/register?line=${item.key}`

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
        <Text color={keyColor}>链接编号</Text>
        <Text color={valueColor}>{id}</Text>
      </BetweenFlex>

      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>代理链接</Text>
        <Text
          color="active"
          fontSize="12px"
          lineHeight="16px"
          style={{
            display: 'inline-block',
            maxWidth: '60%',
            textAlign: 'right',
            textDecoration: 'underline',
            // whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            cursor: 'pointer'
          }}
          onClick={() => {
            if (link) {
              copyTextToClipboard(link)
              Toast.success(t('复制成功'), 5)
            }
          }}
        >
          {link}
        </Text>
      </BetweenFlex>
      <BetweenFlex
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9'
        }}
      >
        <Text color={keyColor}>注册人数</Text>
        <Text color={valueColor}>{user_nums}</Text>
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
      {item?.rete !== 0 && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>哈希实时工资</Text>
          <Text color={valueColor} fontSize="14px">
            {(item?.rate * 100)?.toFixed(2)}%
          </Text>
        </BetweenFlex>
      )}
      {hash_cfc?.rate > 0 && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>哈希日结工资</Text>
          <Text color={valueColor} fontSize="12px">
            最低{DAY_SALARY_RATE[hash_cfc.rate]?.person || '--'}人-
            {DAY_SALARY_RATE[hash_cfc.rate]?.sales || '--'}有效投注-{' '}
            {(hash_cfc.rate * 100).toFixed(2)}%
          </Text>
        </BetweenFlex>
      )}

      {item.lott_rate > 0 && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>彩票实时工资</Text>
          <Text color={valueColor} fontSize="14px">
            {(item?.lott_rate * 100)?.toFixed(2)}%
          </Text>
        </BetweenFlex>
      )}
      {cfc?.rate !== 0 && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>彩票日结工资</Text>
          <Text color={valueColor} fontSize="12px">
            最低{DAY_SALARY_RATE[cfc?.rate || 0]?.person}人-
            {DAY_SALARY_RATE[cfc?.rate || 0]?.sales}有效投注-{' '}
            {(cfc?.rate * 100 || 0)?.toFixed(2)}%
          </Text>
        </BetweenFlex>
      )}

      {slot_rate !== 0 && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>电子工资比例</Text>
          <Text color={valueColor} fontSize="14px">
            {(slot_rate * 100)?.toFixed(2)}%
          </Text>
        </BetweenFlex>
      )}
      {live_rate !== 0 && (
        <BetweenFlex
          height="auto"
          padding="5px"
          style={{
            borderBottom: '1px solid #E7EBF9'
          }}
        >
          <Text color={keyColor}>百家乐工资比例</Text>
          <Text color={valueColor} fontSize="14px">
            {(live_rate * 100)?.toFixed(2)}%
          </Text>
        </BetweenFlex>
      )}
      <ColumnFlex
        alignItems="flex-start"
        height="auto"
        padding="5px"
        style={{
          borderBottom: '1px solid #E7EBF9',
          gap: '5px'
        }}
      >
        <Text color={keyColor}>说明</Text>
        <CenterFlex
          height="auto"
          borderRadius="8px"
          border="1px solid #e7ebf9"
          bg="#f6f9fe"
          padding="10px"
        >
          <Input value={note} placeholder="" disabled />
        </CenterFlex>
      </ColumnFlex>
    </ColumnFlex>
  )
}
const DetaiLinklModal = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const show = visible && type === 'DetaiLinklModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t(`链接详情`)}
      buttonShow={false}
      extra={extra}
      Contents={DetaiLinklModalContent}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        maxHeight: '90%',
        height: 'auto',
        maxWidth: '660px',
        width: '90%',
        overflowY: 'auto'
      }}
    />
  ) : null
}
const Item = ({ handleOpen, handleDeleteLink, item }) => {
  const { key, note, id } = item
  const link = `${window.location.origin}/register?line=${key}`
  return (
    <StartFlex
      bg="#fff"
      borderRadius="8px"
      height="auto"
      padding="10px"
      flexDirection="column"
      boxShadow="0 0 12px 0 #cfdff0"
      mb="10px"
    >
      <BetweenFlex
        height="20px"
        margin="10px 0"
        onClick={() => {
          handleOpen(link)
        }}
      >
        <StartFlex width="auto">
          <Text color="#324558"> 链接编号{id}</Text>
          <Text color="active">
            {item.default ? '（默认链接）' : '（普通链接）'}
          </Text>
          <Details item={item} />

          <IconFont
            className="icon-a-1"
            style={{ fontSize: '20px' }}
            color="#324558"
            ml="10px"
            onClick={e => {
              e.stopPropagation()
              handleDeleteLink(item)
            }}
          />
        </StartFlex>

        <IconFont
          className="icon-right"
          style={{ fontSize: '12px' }}
          color="#aab7cf"
          ml="5px"
        />
      </BetweenFlex>
      <StartFlex
        height="auto"
        onClick={() => {
          handleOpen(link)
        }}
      >
        <Text
          color="active"
          fontSize="12px"
          lineHeight="16px"
          style={{
            textDecoration: 'underline',
            width: '300px',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis'
          }}
        >
          {window.location.origin}****{key.slice(0, 4)}
        </Text>
      </StartFlex>

      <StartFlex height="auto">
        <Text color="#575e71" fontSize="12px" lineHeight="16px">
          说明：{note}
        </Text>
      </StartFlex>
    </StartFlex>
  )
}

export default () => {
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(state => state.user)

  const handleClose = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  const handleOpen = useCallback(
    link => {
      isAuthenticated
        ? dispatch(
            setShowModal({
              type: 'SHARE',
              extra: {
                link
              }
            })
          )
        : navigate('login')
    },
    [isAuthenticated, dispatch]
  )
  const { links = [], loading, agentBotLink = '' } = useSelector(
    state => state.agent
  )
  const f = useCallback(() => {
    dispatch(fetchAgentLinks({ page: 1, limit: 299 })).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
    dispatch(fetchRealtimeRate()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
  }, [dispatch])
  useEffect(() => {
    f()
  }, [f])

  const handleDeleteLink = useCallback(
    item => {
      dispatch(
        setShowModal({
          type: 'Message',
          extra: {
            maxWidth: '500px',
            message: `是否删除该代理链接？`,
            onConfirm: () => {
              dispatch(deleteAgentLink(item.id))
                .then(() => {
                  Toast.success('操作成功', 1.5)
                })
                .catch(error => {
                  error && Toast.fail(error?.message, 1.5)
                })
            },
            onCancel: () => {}
          }
        })
      )
    },
    [dispatch]
  )

  const handleCreate = useCallback(() => {
    dispatch(
      setShowModal({
        type: 'AddLinkModal',
        extra: {
          callback: f
        }
      })
    )
  }, [dispatch, f])

  const getBotLink = useCallback(
    (isAuto = false) => {
      dispatch(fetchAgentBotLink()).catch(error => {
        if (error?.code === 40077) {
          !isAuto &&
            dispatch(
              setShowModal({
                type: 'Message',
                extra: {
                  maxWidth: '500px',
                  message: `你尚未设置默认链接 `,
                  confirmText: '创建链接',
                  onConfirm: handleCreate
                }
              })
            )
        } else {
          error && Toast.fail(error?.message, 1.5)
        }
      })
    },
    [dispatch, handleCreate]
  )
  useEffect(() => {
    getBotLink(true)
  }, [getBotLink])

  return (
    <Layout>
      {!Boolean(agentBotLink) && (
        <BetweenFlex
          height="40px"
          borderRadius="8px"
          boxShadow="0 0 12px 0 #cfdff0"
          bg="#fff"
          padding="0 10px"
          mb="10px"
        >
          <StartFlex width="auto">
            <Img
              src={require('assets/help/home/telegram.png')}
              width="20px"
              height="auto"
              mr="4px"
            />
            <Text color="#575e71" fontSize="14px" fontWeight="500">
              TG机器人推广链接
            </Text>
          </StartFlex>
          <StartFlex
            color="active"
            fontSize="12px"
            width="auto"
            onClick={() => {
              getBotLink()
            }}
          >
            获取链接
          </StartFlex>
        </BetweenFlex>
      )}
      {Boolean(agentBotLink) && (
        <CenterFlex
          flexDirection="column"
          height="auto"
          borderRadius="8px"
          boxShadow="0 0 12px 0 #cfdff0"
          bg="#fff"
          padding="10px"
          mb="10px"
          onClick={() => {
            copyTextToClipboard(agentBotLink)
            Toast.success('复制成功', 1.5)
          }}
        >
          <StartFlex height="auto">
            <Img
              src={require('assets/help/home/telegram.png')}
              width="20px"
              height="auto"
              mr="4px"
            />
            <Text color="#575e71" fontSize="14px" fontWeight="500">
              TG机器人推广链接
            </Text>
            <IconFont
              className={'icon-copy'}
              color="#575e71"
              ml="6px"
              style={{ fontSize: '14px', cursor: 'pointer' }}
            />
          </StartFlex>
          <StartFlex color="active" fontSize="12px" mt="4px" fontWeight="500">
            {agentBotLink}
          </StartFlex>
        </CenterFlex>
      )}
      {links.length === 0 && !loading && <NoData />}
      {loading && <ListLoading />}
      {links?.map((item, index) => {
        return (
          <Item
            key={index}
            item={item}
            handleOpen={handleOpen}
            handleDeleteLink={handleDeleteLink}
          />
        )
      })}
      <AddLinkModal />
      <DetaiLinklModal />

      <CenterFlex
        height="auto"
        boxShadow="0 0 12px 0 #cfdff0"
        padding="10px 10px 25px"
        bg="#fff"
        style={{
          position: 'fixed',
          bottom: '48px',
          left: '50%',
          transform: 'translateX(-50%)',
          maxWidth: '500px'
        }}
      >
        <CenterFlex
          height="34px"
          bg="active"
          borderRadius="8px"
          color="#fff"
          fontSize="14px"
          onClick={handleCreate}
        >
          创建链接
        </CenterFlex>
      </CenterFlex>
      <Share handleClose={handleClose} />
    </Layout>
  )
}

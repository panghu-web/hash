import React, { useCallback, useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { DatePicker, Radio, Pagination, Select, Tooltip } from 'antd'
import {
  CenterFlex,
  StartFlex,
  BetweenFlex,
  Text,
  Button,
  Flex,
  Img
} from 'components/El'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import {
  fetchTeamInfo,
  fetchAllTeamData,
  fetchThirdTeamDataDetails,
  fetchEntertainmentInfo
} from 'slices/agent'
import { ListLoading } from 'components/Loading'
import {
  NoData,
  desktopTimeOptions,
  currencyDefaultList
} from 'components/Filter'
import IconFont from 'components/IconFont2'
import moment from 'moment'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { navigate } from '@reach/router'
import TeamViewCom from '../TeamView'
import CurrencyIcon from 'components/CurrencyIcon'
import {
  copyTextToClipboard,
  isNoZeroOrNull,
  maskAccount,
  toFixedDown
} from 'utils'

const { RangePicker } = DatePicker
const { Option } = Select

const filtertCurrencyList = currencyDefaultList.filter(i => i.value !== null)

// const columns = [
//   {
//     label: '账号',
//     width: '10%',
//     field: 'username',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.username}>
//           <Text
//             style={{
//               cursor: 'pointer'
//             }}
//             color="#575e71"
//             fontSize="14px"
//             onClick={() => {
//               copyTextToClipboard(item?.username)
//               Toast.success('复制成功', 1)
//             }}
//           >
//             {maskAccount(item?.username)}
//           </Text>
//         </Tooltip>
//       )
//     }
//   },
//   {
//     label: '有效投注',
//     width: '18%',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.valid_flow}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.valid_flow)}
//           </Text>
//         </Tooltip>
//       )
//     },
//     field: 'valid_flow'
//   },
//   {
//     label: '总盈亏',
//     width: '12%',
//     field: 'real_net_amount',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.real_net_amount}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.real_net_amount)}
//           </Text>
//         </Tooltip>
//       )
//     }
//   },
//   {
//     label: '充值',
//     width: '12%',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.recharge_amount}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.recharge_amount)}
//           </Text>
//         </Tooltip>
//       )
//     },
//     field: 'recharge_amount'
//   },
//   {
//     label: '提款',
//     width: '12%',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.withdrawal_amount}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.withdrawal_amount)}
//           </Text>
//         </Tooltip>
//       )
//     },
//     field: 'withdrawal_amount'
//   },
//   {
//     label: '中奖',
//     width: '12%',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.payout_amount}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.payout_amount)}
//           </Text>
//         </Tooltip>
//       )
//     },
//     field: 'payout_amount'
//   },
//   {
//     label: '活动',
//     width: '12%',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.activity_amount || 0}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.activity_amount || 0)}
//           </Text>
//         </Tooltip>
//       )
//     },
//     field: 'activity_amount'
//   },
//   {
//     label: '日结工资',
//     isDayFeeAmount: '预计可得日结工资',
//     width: '18%',
//     field: 'team_flow_day_fee_amount',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.team_flow_day_fee_amount}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.team_flow_day_fee_amount)}
//           </Text>
//         </Tooltip>
//       )
//     },
//     isShow: rate => isNoZeroOrNull(rate.cfc_id)
//   },
//   {
//     label: '实时工资',
//     width: '12%',
//     field: 'real_flow_amount',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.real_flow_amount}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.real_flow_amount)}
//           </Text>
//         </Tooltip>
//       )
//     },
//     isShow: rate => rate.real_rate
//   },
//   {
//     label: '赔率差额',
//     width: '12%',
//     field: 'odds_diff_amount',
//     render: ({ item }) => {
//       return (
//         <Tooltip title={item?.odds_diff_amount || 0}>
//           <Text color="active" fontSize="14px">
//             {toFixedDown(item?.odds_diff_amount || 0)}
//           </Text>
//         </Tooltip>
//       )
//     },
//     isShow: rate => rate.lott_odds > 1900
//   },
//   {
//     label: '新增',
//     width: '8%',
//     field: 'level_1_diff_users'
//   },
//   {
//     label: '查看',
//     width: '8%',
//     render: ({ item, updateHierarchy }) => {
//       return (
//         <CenterFlex
//           style={{
//             cursor: 'pointer'
//           }}
//           onClick={() => {
//             updateHierarchy(item?.username)
//             // navigate(
//             //   `/user/fund_details?tabIndex=TeamDetails&sub_agent_id=${item?.user_id}&username=${item?.username}`
//             // )
//             navigate(
//               `/user/fund_details?tabIndex=TeamDetails&username=${item?.username}`
//             )
//           }}
//         >
//           <IconFont
//             className="icon-youhua"
//             color="#575e71"
//             style={{ fontSize: '12px' }}
//           />
//         </CenterFlex>
//       )
//     }
//   }
// ]
// 彩票总览 表
const lotteryColumns = [
  {
    label: '账号',
    width: '10%',
    field: 'username',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.username}>
          <Text
            style={{
              cursor: 'pointer'
            }}
            color="#575e71"
            fontSize="14px"
            onClick={() => {
              copyTextToClipboard(item?.username)
              Toast.success('复制成功', 1)
            }}
          >
            {maskAccount(item?.username)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '有效投注',
    width: '18%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.valid_flow}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.valid_flow)}
          </Text>
        </Tooltip>
      )
    },
    field: 'valid_flow'
  },
  {
    label: '总盈亏',
    width: '12%',
    field: 'real_net_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.real_net_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.real_net_amount)}
          </Text>
        </Tooltip>
      )
    }
  },

  {
    label: '中奖',
    width: '12%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.payout_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.payout_amount)}
          </Text>
        </Tooltip>
      )
    },
    field: 'payout_amount'
  },

  {
    label: '日结工资',
    isDayFeeAmount: '预计可得日结工资',
    width: '18%',
    field: 'team_flow_day_fee_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.team_flow_day_fee_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.team_flow_day_fee_amount)}
          </Text>
        </Tooltip>
      )
    },
    isShow: rate => isNoZeroOrNull(rate.cfc_id)
  },
  {
    label: '实时工资',
    width: '12%',
    field: 'real_flow_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.real_flow_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.real_flow_amount)}
          </Text>
        </Tooltip>
      )
    },
    isShow: rate => rate.real_rate
  },
  {
    label: '赔率差额',
    width: '12%',
    field: 'odds_diff_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.odds_diff_amount || 0}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.odds_diff_amount || 0)}
          </Text>
        </Tooltip>
      )
    },
    isShow: rate => rate.lott_odds > 1900
  },

  {
    label: '查看',
    width: '12%',
    render: ({ item, updateHierarchy }) => {
      let isClicking = false // 点击锁

      return (
        <CenterFlex
          style={{
            cursor: isClicking ? 'not-allowed' : 'pointer'
          }}
          onClick={() => {
            if (isClicking) return
            isClicking = true

            updateHierarchy(item?.username)
            navigate(
              `/user/fund_details?tabIndex=TeamDetails&username=${item?.username}`
            )

            // 解锁（比如 1 秒后可再次点击）
            setTimeout(() => {
              isClicking = false
            }, 1000)
          }}
        >
          <IconFont
            className="icon-youhua"
            color="#575e71"
            style={{ fontSize: '12px' }}
          />
        </CenterFlex>
      )
    }
  }
]
// 哈希总览 表
const hashColumns = [
  {
    label: '账号',
    width: '10%',
    field: 'username',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.username}>
          <Text
            style={{
              cursor: 'pointer'
            }}
            color="#575e71"
            fontSize="14px"
            onClick={() => {
              copyTextToClipboard(item?.username)
              Toast.success('复制成功', 1)
            }}
          >
            {maskAccount(item?.username)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '投注',
    width: '18%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.valid_flow}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.valid_flow)}
          </Text>
        </Tooltip>
      )
    },
    field: 'valid_flow'
  },
  {
    label: '总盈亏',
    width: '12%',
    field: 'real_net_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.real_net_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.real_net_amount)}
          </Text>
        </Tooltip>
      )
    }
  },

  {
    label: '中奖',
    width: '12%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.payout_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.payout_amount)}
          </Text>
        </Tooltip>
      )
    },
    field: 'payout_amount'
  },

  {
    label: '日结工资',
    isDayFeeAmount: '预计可得日结工资',
    width: '18%',
    field: 'team_flow_day_fee_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.team_flow_day_fee_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.team_flow_day_fee_amount)}
          </Text>
        </Tooltip>
      )
    },
    isShow: rate => isNoZeroOrNull(rate.hash_cfc_id)
  },
  {
    label: '实时工资',
    width: '12%',
    field: 'real_flow_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.real_flow_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.real_flow_amount)}
          </Text>
        </Tooltip>
      )
    },
    isShow: rate => rate.real_rate
  },
  {
    label: '赔率差额',
    width: '12%',
    field: 'odds_diff_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.odds_diff_amount || 0}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.odds_diff_amount || 0)}
          </Text>
        </Tooltip>
      )
    },
    isShow: rate => rate.lott_odds > 1900
  },

  {
    label: '查看',
    width: '8%',
    render: ({ item, updateHierarchy }) => {
      let isClicking = false // 点击锁

      return (
        <CenterFlex
          style={{
            cursor: isClicking ? 'not-allowed' : 'pointer'
          }}
          onClick={() => {
            if (isClicking) return
            isClicking = true

            updateHierarchy(item?.username)
            navigate(
              `/user/fund_details?tabIndex=TeamDetails&username=${item?.username}`
            )

            // 解锁（比如 1 秒后可再次点击）
            setTimeout(() => {
              isClicking = false
            }, 1000)
          }}
        >
          <IconFont
            className="icon-youhua"
            color="#575e71"
            style={{ fontSize: '12px' }}
          />
        </CenterFlex>
      )
    }
  }
]
// 资金总览表
const fundingOverviewcolumns = [
  {
    label: '账号',
    width: '10%',
    field: 'username',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.username}>
          <Text
            style={{
              cursor: 'pointer'
            }}
            color="#575e71"
            fontSize="14px"
            onClick={() => {
              copyTextToClipboard(item?.username)
              Toast.success('复制成功', 1)
            }}
          >
            {maskAccount(item?.username)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '总投注',
    width: '18%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.valid_flow}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.valid_flow)}
          </Text>
        </Tooltip>
      )
    },
    field: 'valid_flow'
  },
  {
    label: '总盈亏',
    width: '12%',
    field: 'real_net_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.real_net_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.real_net_amount)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '充值',
    width: '12%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.recharge_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.recharge_amount)}
          </Text>
        </Tooltip>
      )
    },
    field: 'recharge_amount'
  },
  {
    label: '提款',
    width: '12%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.withdrawal_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.withdrawal_amount)}
          </Text>
        </Tooltip>
      )
    },
    field: 'withdrawal_amount'
  },
  {
    label: '总中奖',
    width: '12%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.payout_amount}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.payout_amount)}
          </Text>
        </Tooltip>
      )
    },
    field: 'payout_amount'
  },
  {
    label: '活动',
    width: '12%',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.activity_amount || 0}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.activity_amount || 0)}
          </Text>
        </Tooltip>
      )
    },
    field: 'activity_amount'
  },

  {
    label: '新增',
    width: '8%',
    field: 'level_1_diff_users'
  },
  {
    label: '查看',
    width: '8%',
    render: ({ item, updateHierarchy }) => {
      let isClicking = false // 点击锁

      return (
        <CenterFlex
          style={{
            cursor: isClicking ? 'not-allowed' : 'pointer'
          }}
          onClick={() => {
            if (isClicking) return
            isClicking = true

            updateHierarchy(item?.username)
            navigate(
              `/user/fund_details?tabIndex=TeamDetails&username=${item?.username}`
            )

            // 解锁（比如 1 秒后可再次点击）
            setTimeout(() => {
              isClicking = false
            }, 1000)
          }}
        >
          <IconFont
            className="icon-youhua"
            color="#575e71"
            style={{ fontSize: '12px' }}
          />
        </CenterFlex>
      )
    }
  }
]
const EntertainmentDetailsComColumns = [
  {
    label: '账号',
    width: '12%',
    field: 'username',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.username}>
          <Text
            style={{
              cursor: 'pointer'
            }}
            color="#575e71"
            fontSize="14px"
            onClick={() => {
              copyTextToClipboard(item?.username)
              Toast.success('复制成功', 1)
            }}
          >
            {maskAccount(item?.username)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '有效投注',
    width: '18%',
    field: 'valid_flow',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.valid_flow || 0}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.valid_flow)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '总盈亏',
    width: '12%',
    field: 'real_net_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.real_net_amount || 0}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.real_net_amount)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '中奖',
    width: '12%',
    field: 'payout_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.payout_amount || 0}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.payout_amount)}
          </Text>
        </Tooltip>
      )
    }
  },
  {
    label: '电子工资',
    isDayFeeAmount: '预计可得电子工资',
    width: '18%',
    field: 'team_flow_day_fee_slot_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.team_flow_day_fee_slot_amount || 0}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.team_flow_day_fee_slot_amount)}
          </Text>
        </Tooltip>
      )
    },
    isShow: rate => isNoZeroOrNull(rate.slot_rate)
  },
  {
    label: '百家乐工资',
    isDayFeeAmount: '预计可得百家乐工资',
    width: '18%',
    field: 'team_flow_day_fee_live_amount',
    render: ({ item }) => {
      return (
        <Tooltip title={item?.team_flow_day_fee_live_amount || 0}>
          <Text color="active" fontSize="14px">
            {toFixedDown(item?.team_flow_day_fee_live_amount)}
          </Text>
        </Tooltip>
      )
    },
    isShow: rate => isNoZeroOrNull(rate.live_rate)
  },
  // {
  //   label: '电竞工资',
  //   width: '12%',
  //   field: 'team_flow_day_fee_esport_amount',
  //   isShow: rate => isNoZeroOrNull(rate.esport_rate)
  // },

  // {
  //   label: '体育工资',
  //   width: '12%',
  //   field: 'team_flow_day_fee_sport_amount',
  //   isShow: rate => isNoZeroOrNull(rate.sport_rate)
  // },
  // {
  //   label: '捕鱼工资',
  //   width: '12%',
  //   field: 'team_flow_day_fee_fish_amount',
  //   isShow: rate => isNoZeroOrNull(rate.fish_rate)
  // },
  // {
  //   label: '棋牌工资',
  //   width: '12%',
  //   field: 'team_flow_day_fee_poker_amount',
  //   isShow: rate => isNoZeroOrNull(rate.poker_rate)
  // },

  // {
  //   label: '娱乐彩票工资',
  //   width: '18%',
  //   field: 'team_flow_day_fee_lottery_amount',
  //   isShow: rate => isNoZeroOrNull(rate.lottery_rate)
  // },
  {
    label: '查看',
    width: '12%',
    render: ({ item, updateHierarchy }) => {
      return (
        <CenterFlex
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            updateHierarchy(item?.username)
            // navigate(
            //   `/user/fund_details?tabIndex=TeamDetails&sub_agent_id=${item?.user_id}&username=${item?.username}`
            // )
            navigate(
              `/user/fund_details?tabIndex=TeamDetails&username=${item?.username}`
            )
          }}
        >
          <IconFont
            className="icon-youhua"
            color="#575e71"
            style={{ fontSize: '12px' }}
          />
        </CenterFlex>
      )
    }
  }
]

const Input = styled.input`
  width: 140px;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  padding: 0 15px;
  border: 1px solid #d9d9d9;
  box-sizing: border-box;
  border-radius: 4px;
  color: rgba(0, 0, 0, 0.65);
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
    padding-left: 15px;
  }
`
const Filter = ({
  filters,
  setFilterValue,
  resetFilters,
  fetchData,
  setSubAgentName,
  sub_agent_name,
  updateHierarchy,
  setMultipleFilterValues,
  ...props
}) => {
  return (
    <StartFlex flexDirection="column" height="auto">
      <StartFlex height="auto">
        <StartFlex width="auto" style={{ gap: '10px' }}>
          <Text color="#575e71" fontSize="13px" width="auto">
            账号/ID查询
          </Text>
          <StartFlex
            width="auto"
            height="32px"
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
                const value = e.target.value || null

                setMultipleFilterValues({
                  sub_agent_name: value,
                  sub_agent_id: value
                })

                if (value) {
                  updateHierarchy(value, -1)
                }
              }}
              placeholder="输入账号/ID"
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
                  updateHierarchy(null)
                  setSubAgentName('')
                  setMultipleFilterValues({
                    sub_agent_name: null,
                    sub_agent_id: null
                  })
                  navigate(`/user/fund_details?tabIndex=TeamDetails`)
                }}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  cursor: 'pointer'
                }}
              />
            )}
          </StartFlex>
        </StartFlex>
        <StartFlex width="auto" ml="15px">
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
            {filtertCurrencyList.map((s, i) => {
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
        </StartFlex>
      </StartFlex>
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

const LotteryTotal = ({ team_data = {}, sub_agent_name, rate = {}, isDay }) => {
  const { t } = useTranslation()
  const { cfc_id, real_rate, lott_odds } = rate
  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {Boolean(sub_agent_name) ? maskAccount(sub_agent_name) : ''}
          {t('团队整体汇总结果')}
        </Text>
      </BetweenFlex>
      <StartFlex
        flexDirection="column"
        height="auto"
        border="1px  solid #e7ebf9"
        borderRadius="8px"
      >
        <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            用户名
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            有效投注
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总盈亏
          </CenterFlex>
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            充值
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            提款
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            中奖
          </CenterFlex>
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            活动
          </CenterFlex> */}
          {isNoZeroOrNull(cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得日结工资' : '日结工资'}
            </CenterFlex>
          )}
          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              实时工资
            </CenterFlex>
          )}
          {lott_odds > 1900 && (
            <CenterFlex color="#6476a0" fontSize="14px">
              赔率差额
            </CenterFlex>
          )}
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            新增
          </CenterFlex> */}
        </BetweenFlex>
        <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
          {/* <CenterFlex color="#575e71" fontSize="14px">
            {team_data?.username}
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.valid_flow || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.valid_flow || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.real_net_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.real_net_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {/* <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.recharge_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.recharge_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.withdrawal_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.withdrawal_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.payout_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.payout_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {/* <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.job_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.job_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex> */}
          {isNoZeroOrNull(cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="active"
              fontSize="14px"
            >
              <Tooltip title={team_data?.team_flow_day_fee_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(team_data?.team_flow_day_fee_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="active" fontSize="14px">
              <Tooltip title={team_data?.real_flow_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(team_data?.real_flow_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* 赔率差额 */}
          {lott_odds > 1900 && (
            <CenterFlex color="active" fontSize="14px">
              <Tooltip title={team_data?.odds_diff_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(team_data?.odds_diff_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* <CenterFlex color="active" fontSize="14px">
            <Text color="active" fontSize="14px">
              {team_data?.level_1_diff_users}
            </Text>
          </CenterFlex> */}
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
// const TeamTotal = ({ team_data = {}, sub_agent_name, rate = {}, isDay }) => {
//   const { t } = useTranslation()
//   const { cfc_id, real_rate, lott_odds } = rate
//   return (
//     <div style={{ width: '100%' }}>
//       <BetweenFlex
//         height="14px"
//         margin="10px 0"
//         pl="6px"
//         borderLeft="3px solid #4080FF"
//       >
//         <Text fontSize="14px" fontWeight="bold" color="#575e71">
//           {Boolean(sub_agent_name) ? maskAccount(sub_agent_name) : ''}
//           {t('团队整体汇总结果')}
//         </Text>
//       </BetweenFlex>
//       <StartFlex
//         flexDirection="column"
//         height="auto"
//         border="1px  solid #e7ebf9"
//         borderRadius="8px"
//       >
//         <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
//           {/* <CenterFlex color="#6476a0" fontSize="14px">
//             用户名
//           </CenterFlex> */}
//           <CenterFlex color="#6476a0" fontSize="14px">
//             有效投注
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             总盈亏
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             充值
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             提款
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             中奖
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             活动
//           </CenterFlex>
//           {isNoZeroOrNull(cfc_id) && (
//             <CenterFlex
//               style={{
//                 minWidth: '120px'
//               }}
//               color="#6476a0"
//               fontSize="14px"
//             >
//               {isDay ? '预计可得日结工资' : '日结工资'}
//             </CenterFlex>
//           )}
//           {isNoZeroOrNull(real_rate) && (
//             <CenterFlex color="#6476a0" fontSize="14px">
//               实时工资
//             </CenterFlex>
//           )}
//           {lott_odds > 1900 && (
//             <CenterFlex color="#6476a0" fontSize="14px">
//               赔率差额
//             </CenterFlex>
//           )}
//           <CenterFlex color="#6476a0" fontSize="14px">
//             新增
//           </CenterFlex>
//         </BetweenFlex>
//         <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
//           {/* <CenterFlex color="#575e71" fontSize="14px">
//             {team_data?.username}
//           </CenterFlex> */}
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={team_data?.valid_flow || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(team_data?.valid_flow || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={team_data?.real_net_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(team_data?.real_net_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={team_data?.recharge_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(team_data?.recharge_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={team_data?.withdrawal_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(team_data?.withdrawal_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={team_data?.payout_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(team_data?.payout_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={team_data?.job_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(team_data?.job_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           {isNoZeroOrNull(cfc_id) && (
//             <CenterFlex
//               style={{
//                 minWidth: '120px'
//               }}
//               color="active"
//               fontSize="14px"
//             >
//               <Tooltip title={team_data?.team_flow_day_fee_amount || 0}>
//                 <Text color="active" fontSize="14px">
//                   {toFixedDown(team_data?.team_flow_day_fee_amount || 0)}
//                 </Text>
//               </Tooltip>
//             </CenterFlex>
//           )}
//           {isNoZeroOrNull(real_rate) && (
//             <CenterFlex color="active" fontSize="14px">
//               <Tooltip title={team_data?.real_flow_amount || 0}>
//                 <Text color="active" fontSize="14px">
//                   {toFixedDown(team_data?.real_flow_amount || 0)}
//                 </Text>
//               </Tooltip>
//             </CenterFlex>
//           )}
//           {/* 赔率差额 */}
//           {lott_odds > 1900 && (
//             <CenterFlex color="active" fontSize="14px">
//               <Tooltip title={team_data?.odds_diff_amount || 0}>
//                 <Text color="active" fontSize="14px">
//                   {toFixedDown(team_data?.odds_diff_amount || 0)}
//                 </Text>
//               </Tooltip>
//             </CenterFlex>
//           )}
//           <CenterFlex color="active" fontSize="14px">
//             <Text color="active" fontSize="14px">
//               {team_data?.level_1_diff_users}
//             </Text>
//           </CenterFlex>
//         </BetweenFlex>
//       </StartFlex>
//     </div>
//   )
// }
// 资金总览 团体整体汇总结果
const FundingOverviewTotal = ({
  team_data = {},
  sub_agent_name,
  rate = {},
  isDay
}) => {
  const { t } = useTranslation()
  // const { cfc_id, real_rate, lott_odds } = rate
  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {Boolean(sub_agent_name) ? maskAccount(sub_agent_name) : ''}
          {t('团队整体汇总结果')}
        </Text>
      </BetweenFlex>
      <StartFlex
        flexDirection="column"
        height="auto"
        border="1px  solid #e7ebf9"
        borderRadius="8px"
      >
        <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            用户名
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            有效投注
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总盈亏
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            充值
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            提款
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总中奖
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            活动
          </CenterFlex>

          <CenterFlex color="#6476a0" fontSize="14px">
            新增
          </CenterFlex>
        </BetweenFlex>
        <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
          {/* <CenterFlex color="#575e71" fontSize="14px">
            {team_data?.username}
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.valid_flow || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.valid_flow || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.real_net_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.real_net_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.recharge_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.recharge_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.withdrawal_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.withdrawal_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.payout_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.payout_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.job_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.job_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>

          <CenterFlex color="active" fontSize="14px">
            <Text color="active" fontSize="14px">
              {team_data?.level_1_diff_users}
            </Text>
          </CenterFlex>
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
// 哈希总览 团体整体汇总结果
const HashOverviewTotal = ({
  team_data = {},
  sub_agent_name,
  rate = {},
  isDay
}) => {
  const { t } = useTranslation()
  const { hash_cfc_id, real_rate, lott_odds } = rate
  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {Boolean(sub_agent_name) ? maskAccount(sub_agent_name) : ''}
          {t('团队整体汇总结果')}
        </Text>
      </BetweenFlex>
      <StartFlex
        flexDirection="column"
        height="auto"
        border="1px  solid #e7ebf9"
        borderRadius="8px"
      >
        <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            用户名
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            投注
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总盈亏
          </CenterFlex>
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            充值
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            提款
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            中奖
          </CenterFlex>
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            活动
          </CenterFlex> */}
          {isNoZeroOrNull(hash_cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得日结工资' : '日结工资'}
            </CenterFlex>
          )}
          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              实时工资
            </CenterFlex>
          )}
          {lott_odds > 1900 && (
            <CenterFlex color="#6476a0" fontSize="14px">
              赔率差额
            </CenterFlex>
          )}
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            新增
          </CenterFlex> */}
        </BetweenFlex>
        <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
          {/* <CenterFlex color="#575e71" fontSize="14px">
            {team_data?.username}
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.valid_flow || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.valid_flow || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.real_net_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.real_net_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {/* <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.recharge_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.recharge_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.withdrawal_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.withdrawal_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.payout_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.payout_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {/* <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.job_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.job_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex> */}
          {isNoZeroOrNull(hash_cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="active"
              fontSize="14px"
            >
              <Tooltip title={team_data?.team_flow_day_fee_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(team_data?.team_flow_day_fee_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="active" fontSize="14px">
              <Tooltip title={team_data?.real_flow_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(team_data?.real_flow_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* 赔率差额 */}
          {lott_odds > 1900 && (
            <CenterFlex color="active" fontSize="14px">
              <Tooltip title={team_data?.odds_diff_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(team_data?.odds_diff_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* <CenterFlex color="active" fontSize="14px">
            <Text color="active" fontSize="14px">
              {team_data?.level_1_diff_users}
            </Text>
          </CenterFlex> */}
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
// 哈希总览 我的收益
const HashOverviewUserInfo = ({
  user_data = {},
  sub_agent_name,
  rate = {},
  isDay
}) => {
  const { t } = useTranslation()
  const { hash_cfc_id, real_rate, lott_odds } = rate

  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {Boolean(sub_agent_name)
            ? `${maskAccount(user_data?.username) ||
                maskAccount(user_data?.username)}的收益`
            : t('我的收益')}
        </Text>
      </BetweenFlex>

      <StartFlex
        flexDirection="column"
        height="auto"
        border="1px  solid #e7ebf9"
        borderRadius="8px"
      >
        <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            用户名
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            投注
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总盈亏
          </CenterFlex>
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            充值
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            提款
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            中奖
          </CenterFlex>
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            活动
          </CenterFlex> */}
          {isNoZeroOrNull(hash_cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得日结工资' : '日结工资'}
            </CenterFlex>
          )}
          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              实时工资
            </CenterFlex>
          )}
          {lott_odds > 1900 && (
            <CenterFlex color="#6476a0" fontSize="14px">
              赔率差额
            </CenterFlex>
          )}
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            新增
          </CenterFlex> */}
        </BetweenFlex>
        <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
          {/* <CenterFlex color="#575e71" fontSize="14px">
            {user_data?.username}
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.valid_flow || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.valid_flow || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.real_net_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.real_net_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {/* <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.recharge_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.recharge_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.withdrawal_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.withdrawal_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.payout_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.payout_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {/* <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.job_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.job_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex> */}
          {isNoZeroOrNull(hash_cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="active"
              fontSize="14px"
            >
              <Tooltip title={user_data?.team_flow_day_fee_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(user_data?.team_flow_day_fee_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}

          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="active" fontSize="14px">
              <Tooltip title={user_data?.real_flow_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(user_data?.real_flow_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* 赔率差额 */}
          {lott_odds > 1900 && (
            <CenterFlex color="active" fontSize="14px">
              <Tooltip title={user_data?.odds_diff_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(user_data?.odds_diff_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* <CenterFlex color="active" fontSize="14px">
            <Text color="active" fontSize="14px">
              {user_data?.level_1_diff_users}
            </Text>
          </CenterFlex> */}
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
// 资金总览 我的收益
const FundingOverviewUserInfo = ({
  user_data = {},
  sub_agent_name,
  rate = {},
  isDay
}) => {
  const { t } = useTranslation()
  // const { cfc_id, real_rate, lott_odds } = rate

  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {Boolean(sub_agent_name)
            ? `${maskAccount(user_data?.username) ||
                maskAccount(user_data?.username)}的收益`
            : t('我的收益')}
        </Text>
      </BetweenFlex>

      <StartFlex
        flexDirection="column"
        height="auto"
        border="1px  solid #e7ebf9"
        borderRadius="8px"
      >
        <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            用户名
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            总投注
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总盈亏
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            充值
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            提款
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总中奖
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            活动
          </CenterFlex>
          {/* {isNoZeroOrNull(cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得日结工资' : '日结工资'}
            </CenterFlex>
          )}
          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              实时工资
            </CenterFlex>
          )}
          {lott_odds > 1900 && (
            <CenterFlex color="#6476a0" fontSize="14px">
              赔率差额
            </CenterFlex>
          )} */}
          <CenterFlex color="#6476a0" fontSize="14px">
            新增
          </CenterFlex>
        </BetweenFlex>
        <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
          {/* <CenterFlex color="#575e71" fontSize="14px">
            {user_data?.username}
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.valid_flow || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.valid_flow || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.real_net_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.real_net_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.recharge_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.recharge_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.withdrawal_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.withdrawal_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.payout_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.payout_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.job_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.job_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>

          <CenterFlex color="active" fontSize="14px">
            <Text color="active" fontSize="14px">
              {user_data?.level_1_diff_users}
            </Text>
          </CenterFlex>
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
// // 我的收益
// const UserInfo = ({ user_data = {}, sub_agent_name, rate = {}, isDay }) => {
//   const { t } = useTranslation()
//   const { cfc_id, real_rate, lott_odds } = rate

//   return (
//     <div style={{ width: '100%' }}>
//       <BetweenFlex
//         height="14px"
//         margin="10px 0"
//         pl="6px"
//         borderLeft="3px solid #4080FF"
//       >
//         <Text fontSize="14px" fontWeight="bold" color="#575e71">
//           {Boolean(sub_agent_name)
//             ? `${maskAccount(user_data?.username) ||
//                 maskAccount(user_data?.username)}的收益`
//             : t('我的收益')}
//         </Text>
//       </BetweenFlex>

//       <StartFlex
//         flexDirection="column"
//         height="auto"
//         border="1px  solid #e7ebf9"
//         borderRadius="8px"
//       >
//         <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
//           {/* <CenterFlex color="#6476a0" fontSize="14px">
//             用户名
//           </CenterFlex> */}
//           <CenterFlex color="#6476a0" fontSize="14px">
//             有效投注
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             总盈亏
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             充值
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             提款
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             中奖
//           </CenterFlex>
//           <CenterFlex color="#6476a0" fontSize="14px">
//             活动
//           </CenterFlex>
//           {isNoZeroOrNull(cfc_id) && (
//             <CenterFlex
//               style={{
//                 minWidth: '120px'
//               }}
//               color="#6476a0"
//               fontSize="14px"
//             >
//               {isDay ? '预计可得日结工资' : '日结工资'}
//             </CenterFlex>
//           )}
//           {isNoZeroOrNull(real_rate) && (
//             <CenterFlex color="#6476a0" fontSize="14px">
//               实时工资
//             </CenterFlex>
//           )}
//           {lott_odds > 1900 && (
//             <CenterFlex color="#6476a0" fontSize="14px">
//               赔率差额
//             </CenterFlex>
//           )}
//           <CenterFlex color="#6476a0" fontSize="14px">
//             新增
//           </CenterFlex>
//         </BetweenFlex>
//         <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
//           {/* <CenterFlex color="#575e71" fontSize="14px">
//             {user_data?.username}
//           </CenterFlex> */}
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={user_data?.valid_flow || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(user_data?.valid_flow || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={user_data?.real_net_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(user_data?.real_net_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={user_data?.recharge_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(user_data?.recharge_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={user_data?.withdrawal_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(user_data?.withdrawal_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={user_data?.payout_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(user_data?.payout_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           <CenterFlex color="active" fontSize="14px">
//             <Tooltip title={user_data?.job_amount || 0}>
//               <Text color="active" fontSize="14px">
//                 {toFixedDown(user_data?.job_amount || 0)}
//               </Text>
//             </Tooltip>
//           </CenterFlex>
//           {isNoZeroOrNull(cfc_id) && (
//             <CenterFlex
//               style={{
//                 minWidth: '120px'
//               }}
//               color="active"
//               fontSize="14px"
//             >
//               <Tooltip title={user_data?.team_flow_day_fee_amount || 0}>
//                 <Text color="active" fontSize="14px">
//                   {toFixedDown(user_data?.team_flow_day_fee_amount || 0)}
//                 </Text>
//               </Tooltip>
//             </CenterFlex>
//           )}

//           {isNoZeroOrNull(real_rate) && (
//             <CenterFlex color="active" fontSize="14px">
//               <Tooltip title={user_data?.real_flow_amount || 0}>
//                 <Text color="active" fontSize="14px">
//                   {toFixedDown(user_data?.real_flow_amount || 0)}
//                 </Text>
//               </Tooltip>
//             </CenterFlex>
//           )}
//           {/* 赔率差额 */}
//           {lott_odds > 1900 && (
//             <CenterFlex color="active" fontSize="14px">
//               <Tooltip title={user_data?.odds_diff_amount || 0}>
//                 <Text color="active" fontSize="14px">
//                   {toFixedDown(user_data?.odds_diff_amount || 0)}
//                 </Text>
//               </Tooltip>
//             </CenterFlex>
//           )}
//           <CenterFlex color="active" fontSize="14px">
//             <Text color="active" fontSize="14px">
//               {user_data?.level_1_diff_users}
//             </Text>
//           </CenterFlex>
//         </BetweenFlex>
//       </StartFlex>
//     </div>
//   )
// }
// 彩票总览我的收益页
const LotteryUserInfo = ({
  user_data = {},
  sub_agent_name,
  rate = {},
  isDay
}) => {
  const { t } = useTranslation()
  const { cfc_id, real_rate, lott_odds } = rate

  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {Boolean(sub_agent_name)
            ? `${maskAccount(user_data?.username) ||
                maskAccount(user_data?.username)}的收益`
            : t('我的收益')}
        </Text>
      </BetweenFlex>

      <StartFlex
        flexDirection="column"
        height="auto"
        border="1px  solid #e7ebf9"
        borderRadius="8px"
      >
        <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            用户名
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            有效投注
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总盈亏
          </CenterFlex>
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            充值
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            提款
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            中奖
          </CenterFlex>
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            活动
          </CenterFlex> */}
          {isNoZeroOrNull(cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得日结工资' : '日结工资'}
            </CenterFlex>
          )}
          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              实时工资
            </CenterFlex>
          )}
          {lott_odds > 1900 && (
            <CenterFlex color="#6476a0" fontSize="14px">
              赔率差额
            </CenterFlex>
          )}
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            新增
          </CenterFlex> */}
        </BetweenFlex>
        <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
          {/* <CenterFlex color="#575e71" fontSize="14px">
            {user_data?.username}
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.valid_flow || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.valid_flow || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.real_net_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.real_net_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {/* <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.recharge_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.recharge_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.withdrawal_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.withdrawal_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.payout_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.payout_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {/* <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.job_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.job_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex> */}
          {isNoZeroOrNull(cfc_id) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="active"
              fontSize="14px"
            >
              <Tooltip title={user_data?.team_flow_day_fee_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(user_data?.team_flow_day_fee_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}

          {isNoZeroOrNull(real_rate) && (
            <CenterFlex color="active" fontSize="14px">
              <Tooltip title={user_data?.real_flow_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(user_data?.real_flow_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* 赔率差额 */}
          {lott_odds > 1900 && (
            <CenterFlex color="active" fontSize="14px">
              <Tooltip title={user_data?.odds_diff_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(user_data?.odds_diff_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* <CenterFlex color="active" fontSize="14px">
            <Text color="active" fontSize="14px">
              {user_data?.level_1_diff_users}
            </Text>
          </CenterFlex> */}
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
const ResultItem = ({ item, index, updateHierarchy, rate, column = [] }) => {
  return (
    <BetweenFlex
      height="40px"
      onClick={e => {
        // navigate('/user/recharge_details', { state: { item } })
      }}
    >
      {column
        .filter(s => !s?.isShow || s?.isShow(rate))
        .map((s, i) => {
          const {
            width,
            field,
            color,
            render,
            isShow = () => {
              return true
            }
          } = s

          return (
            <CenterFlex key={i} width={width}>
              {render && isShow(rate) ? (
                render({
                  item,
                  index,
                  option: s,
                  rate,
                  updateHierarchy
                })
              ) : (
                <Text
                  color={color || 'active'}
                  fontSize="14px"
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
const Result = ({ res, updateHierarchy, rate, columns }) => {
  const { data = [] } = res

  return (
    <>
      {data.map((s, i) => (
        <ResultItem
          column={columns}
          rate={rate}
          key={i}
          item={s}
          index={i}
          updateHierarchy={updateHierarchy}
        />
      ))}
    </>
  )
}

const EntertainmentDetailsComTeamTotal = ({
  team_data = {},
  sub_agent_name,
  rate = {},
  isDay
}) => {
  const {
    // esport_rate,
    // fish_rate,
    live_rate,
    // lottery_rate,
    // poker_rate,
    slot_rate
    // sport_rate
  } = rate

  const { t } = useTranslation()
  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex
        height="14px"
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
        border="1px  solid #e7ebf9"
        borderRadius="8px"
      >
        <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            用户名
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            有效投注
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总盈亏
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            中奖
          </CenterFlex>
          {isNoZeroOrNull(slot_rate) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得电子工资' : '电子工资'}
            </CenterFlex>
          )}
          {isNoZeroOrNull(live_rate) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得百家乐工资' : '百家乐工资'}
            </CenterFlex>
          )}
          {/* {isNoZeroOrNull(esport_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              电竞工资
            </CenterFlex>
          )}

          {isNoZeroOrNull(sport_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              体育工资
            </CenterFlex>
          )}
          {isNoZeroOrNull(fish_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              捕鱼工资
            </CenterFlex>
          )}
          {isNoZeroOrNull(poker_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              棋牌工资
            </CenterFlex>
          )}

          {isNoZeroOrNull(lottery_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              娱乐彩票工资
            </CenterFlex>
          )} */}
        </BetweenFlex>
        <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
          {/* <CenterFlex color="#575e71" fontSize="14px">
            {team_data?.username}
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.valid_flow || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.valid_flow || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.real_net_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.real_net_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={team_data?.payout_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(team_data?.payout_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {isNoZeroOrNull(slot_rate) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="active"
              fontSize="14px"
            >
              <Tooltip title={team_data?.team_flow_day_fee_slot_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(team_data?.team_flow_day_fee_slot_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {isNoZeroOrNull(live_rate) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="active"
              fontSize="14px"
            >
              <Tooltip title={team_data?.team_flow_day_fee_live_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(team_data?.team_flow_day_fee_live_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* {isNoZeroOrNull(esport_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {team_data?.team_flow_day_fee_esport_amount}
            </CenterFlex>
          )}

          {isNoZeroOrNull(sport_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {team_data?.team_flow_day_fee_sport_amount}
            </CenterFlex>
          )}
          {isNoZeroOrNull(fish_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {team_data?.team_flow_day_fee_fish_amount}
            </CenterFlex>
          )}
          {isNoZeroOrNull(poker_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {team_data?.team_flow_day_fee_poker_amount}
            </CenterFlex>
          )}

          {isNoZeroOrNull(lottery_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {team_data?.team_flow_day_fee_lottery_amount}
            </CenterFlex>
          )} */}
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
const EntertainmentDetailsComUserInfo = ({
  user_data = {},
  sub_agent_name,
  rate = {},
  isDay
}) => {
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
        height="14px"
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
        border="1px  solid #e7ebf9"
        borderRadius="8px"
      >
        <BetweenFlex borderRadius="8px 8px 0 0" height="40px">
          {/* <CenterFlex color="#6476a0" fontSize="14px">
            用户名
          </CenterFlex> */}
          <CenterFlex color="#6476a0" fontSize="14px">
            有效投注
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            总盈亏
          </CenterFlex>
          <CenterFlex color="#6476a0" fontSize="14px">
            中奖
          </CenterFlex>
          {isNoZeroOrNull(slot_rate) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得电子工资' : '电子工资'}
            </CenterFlex>
          )}
          {isNoZeroOrNull(live_rate) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="#6476a0"
              fontSize="14px"
            >
              {isDay ? '预计可得百家乐工资' : '百家乐工资'}
            </CenterFlex>
          )}
          {/* {isNoZeroOrNull(esport_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              电竞工资
            </CenterFlex>
          )}

          {isNoZeroOrNull(sport_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              体育工资
            </CenterFlex>
          )}
          {isNoZeroOrNull(fish_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              捕鱼工资
            </CenterFlex>
          )}
          {isNoZeroOrNull(poker_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              棋牌工资
            </CenterFlex>
          )}

          {isNoZeroOrNull(lottery_rate) && (
            <CenterFlex color="#6476a0" fontSize="14px">
              娱乐彩票工资
            </CenterFlex>
          )} */}
        </BetweenFlex>
        <BetweenFlex borderRadius="0 0 8px 8px" height="40px" bg="#f6f9fe">
          {/* <CenterFlex color="#575e71" fontSize="14px">
            {team_data?.username}
          </CenterFlex> */}
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.valid_flow || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.valid_flow || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.real_net_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.real_net_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          <CenterFlex color="active" fontSize="14px">
            <Tooltip title={user_data?.payout_amount || 0}>
              <Text color="active" fontSize="14px">
                {toFixedDown(user_data?.payout_amount || 0)}
              </Text>
            </Tooltip>
          </CenterFlex>
          {isNoZeroOrNull(slot_rate) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="active"
              fontSize="14px"
            >
              <Tooltip title={user_data?.team_flow_day_fee_slot_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(user_data?.team_flow_day_fee_slot_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {isNoZeroOrNull(live_rate) && (
            <CenterFlex
              style={{
                minWidth: '120px'
              }}
              color="active"
              fontSize="14px"
            >
              <Tooltip title={user_data?.team_flow_day_fee_live_amount || 0}>
                <Text color="active" fontSize="14px">
                  {toFixedDown(user_data?.team_flow_day_fee_live_amount || 0)}
                </Text>
              </Tooltip>
            </CenterFlex>
          )}
          {/* {isNoZeroOrNull(esport_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {user_data?.team_flow_day_fee_esport_amount}
            </CenterFlex>
          )}

          {isNoZeroOrNull(sport_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {user_data?.team_flow_day_fee_sport_amount}
            </CenterFlex>
          )}
          {isNoZeroOrNull(fish_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {user_data?.team_flow_day_fee_fish_amount}
            </CenterFlex>
          )}
          {isNoZeroOrNull(poker_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {user_data?.team_flow_day_fee_poker_amount}
            </CenterFlex>
          )}

          {isNoZeroOrNull(lottery_rate) && (
            <CenterFlex color="active" fontSize="14px">
              {user_data?.team_flow_day_fee_lottery_amount}
            </CenterFlex>
          )} */}
        </BetweenFlex>
      </StartFlex>
    </div>
  )
}
const EntertainmentDetailsComResultItem = ({
  item,
  index,
  updateHierarchy,
  rate
}) => {
  return (
    <BetweenFlex
      height="40px"
      onClick={e => {
        // navigate('/user/recharge_details', { state: { item } })
      }}
    >
      {EntertainmentDetailsComColumns.map((s, i) => {
        const {
          width,
          field,
          color,
          render,
          isShow = () => {
            return true
          }
        } = s
        return (
          <CenterFlex key={i} width={width}>
            {render && isShow(rate) ? (
              render({
                item,
                index,
                option: s,
                updateHierarchy
              })
            ) : (
              <Text
                color={color || 'active'}
                fontSize="14px"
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
const EntertainmentDetailsComResult = ({ res, updateHierarchy, rate }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <EntertainmentDetailsComResultItem
          rate={rate}
          key={i}
          item={s}
          index={i}
          updateHierarchy={updateHierarchy}
        />
      ))}
    </>
  )
}
const TitleTab = styled.div`
  width: 440px;
  line-height: 40px;
  border-radius: 8px;
  text-align: center;
  background: ${props => (props.active ? '#5180F6' : '#f6f9fe')};
  color: ${props => (props.active ? '#fff' : '#6576a1')};
  margin: 10px 0;
`
const Tab = ({ title, setTitle, tab }) => {
  return (
    <CenterFlex>
      {tab.map(item => (
        <TitleTab
          active={item.val === title}
          key={item.title}
          onClick={() => {
            setTitle(item.val)
          }}
        >
          {item.title}
        </TitleTab>
      ))}
    </CenterFlex>
  )
}

// 彩票总览
const TeamDetailsCom = ({ rate }) => {
  const [res, setRes] = useState({})
  const [teamData, setTeamData] = useState({})
  // const { currency } = useSelector(state => state.wallet)
  const { loading } = useSelector(state => state.agent)

  const initialFilters = {
    team_type: 'lott',
    date: desktopTimeOptions[0]?.value,
    currency: '0',
    limit: 10,
    page: 1
  }

  const location = useLocation()
  const { username: s_sub_agent_name } = parse(location.search)

  //ID
  const [sub_agent_name, setSubAgentName] = useState('')

  const [filters, setFilters] = useState(initialFilters)
  const resetFilters = () => {
    updateHierarchy()
    setSubAgentName('')
    setFilters(initialFilters)
  }

  const setFilterValue = (field, value) => {
    setFilters(prevFilters => {
      const newFilters = { ...prevFilters, [field]: value }
      if (value === null) {
        delete newFilters[field]
      }
      return newFilters
    })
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

  const onShowSizeChange = (current, pageSize) => {
    setFilterValue('limit', pageSize)
  }
  const onChange = (page, pageSize) => {
    setFilterValue('page', page)
  }

  const isDay = filters.date === desktopTimeOptions[0].value

  // useEffect(() => {
  //   setFilterValue('currency', currency)
  // }, [currency])

  const dispatch = useDispatch()
  const fetchData = useCallback(() => {
    dispatch(fetchTeamInfo(filters))
      .then(res => {
        setRes(res)
      })
      .catch(error => {
        setRes({})
        error && Toast.fail(error?.message, 1.5)
      })
    dispatch(fetchAllTeamData(filters))
      .then(res => {
        setTeamData(res)
      })
      .catch(error => {
        setTeamData({})
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filters])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    // setSubAgentName(s_sub_agent_name || '')
    setFilterValue('sub_agent_name', s_sub_agent_name || null)

    // s_sub_agent_name && updateHierarchy(s_sub_agent_name)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s_sub_agent_name])

  const list = useMemo(() => teamData?.data || [], [teamData.data])
  const { username } = useSelector(state => state.user)

  const [hierarchy, setHierarchy] = useState(
    JSON.parse(window.sessionStorage.getItem('hierarchy')) || []
  )
  const updateHierarchy = (v, i) => {
    if (!v) {
      setHierarchy(o => {
        window.sessionStorage.setItem('hierarchy', JSON.stringify([]))
        return []
      })
      return
    }
    if (v && i === undefined) {
      setHierarchy(o => {
        const newArr = [...new Set([...o, v])]
        window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
        return newArr
      })
      return
    }
    if (v && i === -1) {
      setHierarchy(o => {
        const newArr = [v]
        window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
        return newArr
      })
      return
    }
    setHierarchy(o => {
      const newArr = o.slice(0, i)
      window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
      return newArr
    })
  }

  return (
    <StartFlex
      style={{
        position: 'relative'
      }}
      flexDirection="column"
      padding="10px"
      height="auto"
    >
      <Filter
        setMultipleFilterValues={setMultipleFilterValues}
        filters={filters}
        setFilterValue={setFilterValue}
        resetFilters={resetFilters}
        fetchData={fetchData}
        setSubAgentName={setSubAgentName}
        sub_agent_name={sub_agent_name}
        updateHierarchy={updateHierarchy}
      />
      <StartFlex height="auto" mt="10px">
        <Text fontSize="14px" color="#575e71">
          会员层级：
        </Text>
        <Text
          fontSize="14px"
          color="active"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            // resetFilters()
            updateHierarchy()
            setSubAgentName('')
            setFilterValue('sub_agent_name', null)
            navigate(`/user/fund_details?tabIndex=TeamDetails`)
          }}
        >
          {username}
        </Text>
        {hierarchy?.map((s, i) => {
          return (
            <Text
              key={i}
              fontSize="14px"
              color="active"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                navigate(
                  `/user/fund_details?tabIndex=TeamDetails&username=${s}`
                )
                updateHierarchy(s, i + 1)
              }}
            >
              &nbsp; / &nbsp; {s}
            </Text>
          )
        })}
      </StartFlex>
      <LotteryTotal
        isDay={isDay}
        rate={rate}
        team_data={res?.team_data || {}}
        sub_agent_name={filters.sub_agent_name}
      />
      <LotteryUserInfo
        isDay={isDay}
        rate={rate}
        user_data={res?.user_data || {}}
        sub_agent_name={filters.sub_agent_name}
      />
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {!Boolean(filters.sub_agent_name)
            ? '直属下级'
            : `${maskAccount(filters.sub_agent_name)}团队`}
        </Text>
      </BetweenFlex>
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        height="auto"
        mb="10px"
        borderRadius="8px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#f6f9fe 0, #f6f9fe 40px, #fff 40px, #fff 80px)'
        }}
      >
        <BetweenFlex height="40px">
          {lotteryColumns
            .filter(s => !s?.isShow || s?.isShow(rate))
            .map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width={s.width}
                  color="#6476a0"
                  fontSize="14px"
                  lineHeight="40px"
                >
                  {s.isDayFeeAmount && isDay ? s.isDayFeeAmount : s.label}
                </CenterFlex>
              )
            })}
        </BetweenFlex>
        <Result
          columns={lotteryColumns}
          isDay={isDay}
          rate={rate}
          res={{ data: list }}
          updateHierarchy={updateHierarchy}
        />
        {list.length === 0 && !loading && <NoData />}
        {loading && <ListLoading relativeParent="absolute" />}
      </Flex>
      {teamData?.count > filters.limit && (
        <Pagination
          showSizeChanger
          onShowSizeChange={onShowSizeChange}
          onChange={onChange}
          current={filters?.page}
          total={teamData?.count || 0}
          pageSize={filters.limit}
        />
      )}
    </StartFlex>
  )
}

// 资金总览
const FundingOverview = ({ rate }) => {
  const [res, setRes] = useState({})
  const [teamData, setTeamData] = useState({})
  // const { currency } = useSelector(state => state.wallet)
  const { loading } = useSelector(state => state.agent)

  const initialFilters = {
    team_type: '',
    date: desktopTimeOptions[0]?.value,
    currency: '0',
    limit: 10,
    page: 1
  }

  const location = useLocation()
  const { username: s_sub_agent_name } = parse(location.search)

  //ID
  const [sub_agent_name, setSubAgentName] = useState('')

  const [filters, setFilters] = useState(initialFilters)
  const resetFilters = () => {
    updateHierarchy()
    setSubAgentName('')
    setFilters(initialFilters)
  }

  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
  }

  const onShowSizeChange = (current, pageSize) => {
    setFilterValue('limit', pageSize)
  }
  const onChange = (page, pageSize) => {
    setFilterValue('page', page)
  }

  const isDay = filters.date === desktopTimeOptions[0].value

  // useEffect(() => {
  //   setFilterValue('currency', currency)
  // }, [currency])

  const dispatch = useDispatch()
  const fetchData = useCallback(() => {
    dispatch(fetchTeamInfo(filters))
      .then(res => {
        setRes(res)
      })
      .catch(error => {
        setRes({})
        error && Toast.fail(error?.message, 1.5)
      })
    dispatch(fetchAllTeamData(filters))
      .then(res => {
        setTeamData(res)
      })
      .catch(error => {
        setTeamData({})
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filters])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    // setSubAgentName(s_sub_agent_name || '')
    setFilterValue('sub_agent_name', s_sub_agent_name || null)

    // s_sub_agent_name && updateHierarchy(s_sub_agent_name)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s_sub_agent_name])

  const list = useMemo(() => teamData?.data || [], [teamData.data])
  const { username } = useSelector(state => state.user)

  const [hierarchy, setHierarchy] = useState(
    JSON.parse(window.sessionStorage.getItem('hierarchy')) || []
  )
  const updateHierarchy = (v, i) => {
    if (!v) {
      setHierarchy(o => {
        window.sessionStorage.setItem('hierarchy', JSON.stringify([]))
        return []
      })
      return
    }
    if (v && i === undefined) {
      setHierarchy(o => {
        const newArr = [...new Set([...o, v])]
        window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
        return newArr
      })
      return
    }
    if (v && i === -1) {
      setHierarchy(o => {
        const newArr = [v]
        window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
        return newArr
      })
      return
    }
    setHierarchy(o => {
      const newArr = o.slice(0, i)
      window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
      return newArr
    })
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

  return (
    <StartFlex
      style={{
        position: 'relative'
      }}
      flexDirection="column"
      padding="10px"
      height="auto"
    >
      <Filter
        setMultipleFilterValues={setMultipleFilterValues}
        filters={filters}
        setFilterValue={setFilterValue}
        resetFilters={resetFilters}
        fetchData={fetchData}
        setSubAgentName={setSubAgentName}
        sub_agent_name={sub_agent_name}
        updateHierarchy={updateHierarchy}
      />
      <StartFlex height="auto" mt="10px">
        <Text fontSize="14px" color="#575e71">
          会员层级：
        </Text>
        <Text
          fontSize="14px"
          color="active"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            // resetFilters()
            updateHierarchy()
            setSubAgentName('')
            setFilterValue('sub_agent_name', null)
            navigate(`/user/fund_details?tabIndex=TeamDetails`)
          }}
        >
          {username}
        </Text>
        {hierarchy?.map((s, i) => {
          return (
            <Text
              key={i}
              fontSize="14px"
              color="active"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                navigate(
                  `/user/fund_details?tabIndex=TeamDetails&username=${s}`
                )
                updateHierarchy(s, i + 1)
              }}
            >
              &nbsp; / &nbsp; {s}
            </Text>
          )
        })}
      </StartFlex>
      <FundingOverviewTotal
        isDay={isDay}
        rate={rate}
        team_data={res?.team_data || {}}
        sub_agent_name={filters.sub_agent_name}
      />
      <FundingOverviewUserInfo
        isDay={isDay}
        rate={rate}
        user_data={res?.user_data || {}}
        sub_agent_name={filters.sub_agent_name}
      />
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {!Boolean(filters.sub_agent_name)
            ? '直属下级'
            : `${maskAccount(filters.sub_agent_name)}团队`}
        </Text>
      </BetweenFlex>
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        height="auto"
        mb="10px"
        borderRadius="8px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#f6f9fe 0, #f6f9fe 40px, #fff 40px, #fff 80px)'
        }}
      >
        <BetweenFlex height="40px">
          {fundingOverviewcolumns
            .filter(s => !s?.isShow || s?.isShow(rate))
            .map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width={s.width}
                  color="#6476a0"
                  fontSize="14px"
                  lineHeight="40px"
                >
                  {s.isDayFeeAmount && isDay ? s.isDayFeeAmount : s.label}
                </CenterFlex>
              )
            })}
        </BetweenFlex>
        <Result
          columns={fundingOverviewcolumns}
          isDay={isDay}
          rate={rate}
          res={{ data: list }}
          updateHierarchy={updateHierarchy}
        />

        {list.length === 0 && !loading && <NoData />}
        {loading && <ListLoading relativeParent="absolute" />}
      </Flex>
      {teamData?.count > filters.limit && (
        <Pagination
          showSizeChanger
          onShowSizeChange={onShowSizeChange}
          onChange={onChange}
          current={filters?.page}
          total={teamData?.count || 0}
          pageSize={filters.limit}
        />
      )}
    </StartFlex>
  )
}
// 哈希总览
const HashOverview = ({ rate }) => {
  const [res, setRes] = useState({})
  const [teamData, setTeamData] = useState({})
  // const { currency } = useSelector(state => state.wallet)
  const { loading } = useSelector(state => state.agent)

  const initialFilters = {
    team_type: 'hash',
    date: desktopTimeOptions[0]?.value,
    currency: '0',
    limit: 10,
    page: 1
  }

  const location = useLocation()
  const { username: s_sub_agent_name } = parse(location.search)

  //ID
  const [sub_agent_name, setSubAgentName] = useState('')

  const [filters, setFilters] = useState(initialFilters)
  const resetFilters = () => {
    updateHierarchy()
    setSubAgentName('')
    setFilters(initialFilters)
  }

  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
  }

  const onShowSizeChange = (current, pageSize) => {
    setFilterValue('limit', pageSize)
  }
  const onChange = (page, pageSize) => {
    setFilterValue('page', page)
  }

  const isDay = filters.date === desktopTimeOptions[0].value

  // useEffect(() => {
  //   setFilterValue('currency', currency)
  // }, [currency])

  const dispatch = useDispatch()
  const fetchData = useCallback(() => {
    dispatch(fetchTeamInfo(filters))
      .then(res => {
        setRes(res)
      })
      .catch(error => {
        setRes({})
        error && Toast.fail(error?.message, 1.5)
      })
    dispatch(fetchAllTeamData(filters))
      .then(res => {
        setTeamData(res)
      })
      .catch(error => {
        setTeamData({})
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filters])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  useEffect(() => {
    // setSubAgentName(s_sub_agent_name || '')
    setFilterValue('sub_agent_name', s_sub_agent_name || null)

    // s_sub_agent_name && updateHierarchy(s_sub_agent_name)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s_sub_agent_name])

  const list = useMemo(() => teamData?.data || [], [teamData.data])
  const { username } = useSelector(state => state.user)

  const [hierarchy, setHierarchy] = useState(
    JSON.parse(window.sessionStorage.getItem('hierarchy')) || []
  )
  const updateHierarchy = (v, i) => {
    if (!v) {
      setHierarchy(o => {
        window.sessionStorage.setItem('hierarchy', JSON.stringify([]))
        return []
      })
      return
    }
    if (v && i === undefined) {
      setHierarchy(o => {
        const newArr = [...new Set([...o, v])]
        window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
        return newArr
      })
      return
    }
    if (v && i === -1) {
      setHierarchy(o => {
        const newArr = [v]
        window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
        return newArr
      })
      return
    }
    setHierarchy(o => {
      const newArr = o.slice(0, i)
      window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
      return newArr
    })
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

  return (
    <StartFlex
      style={{
        position: 'relative'
      }}
      flexDirection="column"
      padding="10px"
      height="auto"
    >
      <Filter
        setMultipleFilterValues={setMultipleFilterValues}
        filters={filters}
        setFilterValue={setFilterValue}
        resetFilters={resetFilters}
        fetchData={fetchData}
        setSubAgentName={setSubAgentName}
        sub_agent_name={sub_agent_name}
        updateHierarchy={updateHierarchy}
      />
      <StartFlex height="auto" mt="10px">
        <Text fontSize="14px" color="#575e71">
          会员层级：
        </Text>
        <Text
          fontSize="14px"
          color="active"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            // resetFilters()
            updateHierarchy()
            setSubAgentName('')
            setFilterValue('sub_agent_name', null)
            navigate(`/user/fund_details?tabIndex=TeamDetails`)
          }}
        >
          {username}
        </Text>
        {hierarchy?.map((s, i) => {
          return (
            <Text
              key={i}
              fontSize="14px"
              color="active"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                navigate(
                  `/user/fund_details?tabIndex=TeamDetails&username=${s}`
                )
                updateHierarchy(s, i + 1)
              }}
            >
              &nbsp; / &nbsp; {s}
            </Text>
          )
        })}
      </StartFlex>
      <HashOverviewTotal
        isDay={isDay}
        rate={rate}
        team_data={res?.team_data || {}}
        sub_agent_name={filters.sub_agent_name}
      />
      <HashOverviewUserInfo
        isDay={isDay}
        rate={rate}
        user_data={res?.user_data || {}}
        sub_agent_name={filters.sub_agent_name}
      />
      <BetweenFlex
        height="14px"
        margin="10px 0"
        pl="6px"
        borderLeft="3px solid #4080FF"
      >
        <Text fontSize="14px" fontWeight="bold" color="#575e71">
          {!Boolean(filters.sub_agent_name)
            ? '直属下级'
            : `${maskAccount(filters.sub_agent_name)}团队`}
        </Text>
      </BetweenFlex>
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        height="auto"
        mb="10px"
        borderRadius="8px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#f6f9fe 0, #f6f9fe 40px, #fff 40px, #fff 80px)'
        }}
      >
        <BetweenFlex height="40px">
          {hashColumns
            .filter(s => !s?.isShow || s?.isShow(rate))
            .map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width={s.width}
                  color="#6476a0"
                  fontSize="14px"
                  lineHeight="40px"
                >
                  {s.isDayFeeAmount && isDay ? s.isDayFeeAmount : s.label}
                </CenterFlex>
              )
            })}
        </BetweenFlex>
        <Result
          columns={hashColumns}
          isDay={isDay}
          rate={rate}
          res={{ data: list }}
          updateHierarchy={updateHierarchy}
        />
        {list.length === 0 && !loading && <NoData />}
        {loading && <ListLoading relativeParent="absolute" />}
      </Flex>
      {teamData?.count > filters.limit && (
        <Pagination
          showSizeChanger
          onShowSizeChange={onShowSizeChange}
          onChange={onChange}
          current={filters?.page}
          total={teamData?.count || 0}
          pageSize={filters.limit}
        />
      )}
    </StartFlex>
  )
}
const EntertainmentDetailsCom = ({ rate }) => {
  const [res, setRes] = useState({})
  const [teamData, setTeamData] = useState({})
  // const { currency } = useSelector(state => state.wallet)
  const { loading } = useSelector(state => state.agent)

  const initialFilters = {
    date: desktopTimeOptions[0]?.value,
    currency: '0',
    limit: 10,
    page: 1
  }

  const location = useLocation()
  const { username: s_sub_agent_name } = parse(location.search)

  //ID
  const [sub_agent_name, setSubAgentName] = useState('')

  const [filters, setFilters] = useState(initialFilters)
  const resetFilters = () => {
    updateHierarchy()
    setSubAgentName('')
    setFilters(initialFilters)
  }

  const setFilterValue = (field, value) => {
    if (value === null) {
      delete filters[field]
      setFilters({ ...filters })
    } else {
      setFilters({ ...filters, [field]: value })
    }
  }

  const onShowSizeChange = (current, pageSize) => {
    setFilterValue('limit', pageSize)
  }
  const onChange = (page, pageSize) => {
    setFilterValue('page', page)
  }

  // useEffect(() => {
  //   setFilterValue('currency', currency)
  // }, [currency])

  const dispatch = useDispatch()
  const fetchData = useCallback(() => {
    dispatch(fetchEntertainmentInfo(filters))
      .then(res => {
        setRes(res)
      })
      .catch(error => {
        setRes({})
        error && Toast.fail(error?.message, 1.5)
      })
    dispatch(fetchThirdTeamDataDetails(filters))
      .then(res => {
        setTeamData(res)
      })
      .catch(error => {
        setTeamData({})
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, filters])

  useEffect(() => {
    fetchData()
  }, [fetchData])
  const isDay = filters.date === desktopTimeOptions[0].value

  useEffect(() => {
    // setSubAgentName(s_sub_agent_name || '')
    setFilterValue('sub_agent_name', s_sub_agent_name || null)

    // s_sub_agent_name && updateHierarchy(s_sub_agent_name)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s_sub_agent_name])

  const list = useMemo(() => teamData?.data || [], [teamData.data])
  const { username } = useSelector(state => state.user)

  const [hierarchy, setHierarchy] = useState(
    JSON.parse(window.sessionStorage.getItem('hierarchy')) || []
  )
  const updateHierarchy = (v, i) => {
    if (!v) {
      setHierarchy(o => {
        window.sessionStorage.setItem('hierarchy', JSON.stringify([]))
        return []
      })
      return
    }
    if (v && i === undefined) {
      setHierarchy(o => {
        const newArr = [...new Set([...o, v])]
        window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
        return newArr
      })
      return
    }
    if (v && i === -1) {
      setHierarchy(o => {
        const newArr = [v]
        window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
        return newArr
      })
      return
    }
    setHierarchy(o => {
      const newArr = o.slice(0, i)
      window.sessionStorage.setItem('hierarchy', JSON.stringify(newArr))
      return newArr
    })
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

  return (
    <StartFlex flexDirection="column" padding="10px" height="auto">
      <Filter
        setMultipleFilterValues={setMultipleFilterValues}
        filters={filters}
        setFilterValue={setFilterValue}
        resetFilters={resetFilters}
        fetchData={fetchData}
        setSubAgentName={setSubAgentName}
        sub_agent_name={sub_agent_name}
        updateHierarchy={updateHierarchy}
      />
      <StartFlex height="auto" mt="10px">
        <Text fontSize="14px" color="#575e71">
          会员层级：
        </Text>
        <Text
          fontSize="14px"
          color="active"
          style={{ cursor: 'pointer' }}
          onClick={() => {
            // resetFilters()
            updateHierarchy()
            setSubAgentName('')
            setFilterValue('sub_agent_name', null)
            navigate(`/user/fund_details?tabIndex=TeamDetails`)
          }}
        >
          {username}
        </Text>
        {hierarchy?.map((s, i) => {
          return (
            <Text
              key={i}
              fontSize="14px"
              color="active"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                navigate(
                  `/user/fund_details?tabIndex=TeamDetails&username=${s}`
                )
                updateHierarchy(s, i + 1)
              }}
            >
              &nbsp; / &nbsp; {s}
            </Text>
          )
        })}
      </StartFlex>
      <EntertainmentDetailsComTeamTotal
        isDay={isDay}
        rate={rate}
        team_data={res?.team_data || {}}
        sub_agent_name={filters.sub_agent_name}
      />
      <EntertainmentDetailsComUserInfo
        isDay={isDay}
        rate={rate}
        user_data={res?.user_data || {}}
        sub_agent_name={filters.sub_agent_name}
      />
      <BetweenFlex
        height="14px"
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
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        height="auto"
        mb="10px"
        borderRadius="8px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#f6f9fe 0, #f6f9fe 40px, #fff 40px, #fff 80px)'
        }}
      >
        <BetweenFlex height="40px">
          {EntertainmentDetailsComColumns.filter(
            s => !s?.isShow || s?.isShow(rate)
          ).map((s, i) => {
            return (
              <CenterFlex
                key={i}
                width={s.width}
                color="#6476a0"
                fontSize="14px"
                lineHeight="40px"
              >
                {s.isDayFeeAmount && isDay ? s.isDayFeeAmount : s.label}
              </CenterFlex>
            )
          })}
        </BetweenFlex>
        <EntertainmentDetailsComResult
          columns={EntertainmentDetailsComColumns}
          res={{ data: list }}
          updateHierarchy={updateHierarchy}
          rate={rate}
        />
        {list.length === 0 && !loading && <NoData />}
        {loading && <ListLoading relativeParent="absolute" />}
      </Flex>
      {teamData?.count > filters.limit && (
        <Pagination
          showSizeChanger
          onShowSizeChange={onShowSizeChange}
          onChange={onChange}
          current={filters?.page}
          total={teamData?.count || 0}
          pageSize={filters.limit}
        />
      )}
    </StartFlex>
  )
}
const maps = {
  teamDetail: TeamDetailsCom,
  entertainment: EntertainmentDetailsCom,
  fundingOverview: FundingOverview,
  hashOverview: HashOverview,
  teamView: TeamViewCom
}

const TeamDetails = () => {
  const { rate } = useSelector(state => state.agent)
  // 页面退出去除会员层级
  useEffect(() => {
    return () => {
      window.sessionStorage.setItem('hierarchy', JSON.stringify([]))
    }
  }, [])

  const tab = [
    { title: '资金总览', val: 'fundingOverview' },
    { title: '哈希总览', val: 'hashOverview' },
    { title: '彩票总览', val: 'teamDetail' },
    { title: '娱乐总览', val: 'entertainment' },
    { title: '团队详情', val: 'teamView' }
  ]
  const [title, setTitle] = useState('fundingOverview')
  const Component = maps[title]
  return (
    <>
      <Tab title={title} setTitle={setTitle} tab={tab} />
      <Component rate={rate} />
    </>
  )
}
export default TeamDetails

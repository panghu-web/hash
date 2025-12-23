/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { setVisible, setShowModal } from 'slices/ui'
import { checkJob, getDiscountData } from 'slices/discount'
import MessageModel from '../../components/model/MessageModel'
import Text from '../../components/Text'
import CenterFlex, { StartFlex } from '../../components/Flex'
import FillImg from '../../components/Img'
// import { BetAddress } from './index'
import { calculateWeeks, genGetImageByKeyAndLang, toFixedDown } from 'utils'
// import CONFIG from 'config'
import { Button, ColumnFlex, Img } from 'components/El'
import { variant } from 'styled-system'
import useService from 'hooks/useService'
import { createPortal } from 'react-dom'
import { Tooltip } from 'antd'
import { RANK_TYPE } from 'enum'
import { Toast } from 'antd-mobile'

const ZH_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity19.jpg'),
  '1': require('../../assets/img/discount/zh/Activity19/1.png'),
  '2': require('../../assets/img/discount/zh/Activity19/2.png'),
  '3': require('../../assets/img/discount/zh/Activity19/3.png')
}

const EN_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity19.jpg')
}

const ScrollRow = ({ children }) => (
  <div
    style={{
      width: '100%',
      overflowX: 'auto',
      WebkitOverflowScrolling: 'touch'
    }}
  >
    <div
      style={{
        display: 'flex',
        flexWrap: 'nowrap',
        whiteSpace: 'nowrap'
      }}
    >
      {children}
    </div>
  </div>
)

const IMAGES = {
  zh: ZH_IMAGES,
  hk: ZH_IMAGES,
  en: EN_IMAGES
}

const getImageByKeyAndLang = genGetImageByKeyAndLang(IMAGES, ZH_IMAGES)

const Prismatic = styled.div`
  transform: rotate(-315deg);
  ${variant({
    prop: 'size',
    variants: {
      md: {
        width: '11px',
        height: '11px',
        background: 'active'
      },
      small: {
        width: '5px',
        height: '5px',
        background: '#b1c3f1'
      }
    }
  })}
`
const Title = ({ text }) => (
  <CenterFlex
    style={{
      gap: '10px'
    }}
  >
    <Prismatic size="small" />
    <Prismatic size="md" />
    <Text margin="0" color="active" fontSize="20px">
      {text}
    </Text>
    <Prismatic size="md" />
    <Prismatic size="small" />
  </CenterFlex>
)
const TableWrapper = styled.div`
  border-bottom: 1px solid #d6e0ff;
  border-left: 1px solid #d6e0ff;
  border-right: 1px solid #d6e0ff;
  border-radius: 8px;
  width: 100%;
  overflow: hidden;
  padding: -5px;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`

const Th = styled.th`
  background-color: #4e82f5;
  color: white;
  padding: 10px 12px;
  border: 1px solid #d6e0ff;
  text-align: center;
`

const Td = styled.td`
  padding: 10px 12px;
  border: 1px solid #d6e0ff;
  text-align: center;
`
// 表格1
function RewardTable() {
  return (
    <TableWrapper>
      <Table>
        <thead>
          <tr>
            <Th>排名</Th>
            <Th>奖励</Th>
            <Th>提现流水</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>第1名</Td>
            <Td>8888U</Td>
            <Td rowSpan={9} style={{ verticalAlign: 'middle' }}>
              10倍
            </Td>
          </tr>
          <tr>
            <Td>第2名</Td>
            <Td>3888U</Td>
          </tr>
          <tr>
            <Td>第3名</Td>
            <Td>1888U</Td>
          </tr>
          <tr>
            <Td>第4-5名</Td>
            <Td>888U</Td>
          </tr>
          <tr>
            <Td>第6-7名</Td>
            <Td>588U</Td>
          </tr>
          <tr>
            <Td>第8-10名</Td>
            <Td>388U</Td>
          </tr>
          <tr>
            <Td>第11-20名</Td>
            <Td>288U</Td>
          </tr>
          <tr>
            <Td>第21-30名</Td>
            <Td>188U</Td>
          </tr>
          <tr>
            <Td>第31-50名</Td>
            <Td>88U</Td>
          </tr>
        </tbody>
      </Table>
    </TableWrapper>
  )
}
function RewardTable2() {
  return (
    <TableWrapper>
      <Table>
        <thead>
          <tr>
            <Th>排名</Th>
            <Th>奖励</Th>
            <Th>提现流水</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>第1名</Td>
            <Td>1888U</Td>
            <Td rowSpan={9} style={{ verticalAlign: 'middle' }}>
              10倍
            </Td>
          </tr>
          <tr>
            <Td>第2名</Td>
            <Td>888U</Td>
          </tr>
          <tr>
            <Td>第3名</Td>
            <Td>788U</Td>
          </tr>
          <tr>
            <Td>第4-5名</Td>
            <Td>688U</Td>
          </tr>
          <tr>
            <Td>第6-7名</Td>
            <Td>588U</Td>
          </tr>
          <tr>
            <Td>第8-10名</Td>
            <Td>388U</Td>
          </tr>
          <tr>
            <Td>第11-20名</Td>
            <Td>288U</Td>
          </tr>
          <tr>
            <Td>第21-30名</Td>
            <Td>188U</Td>
          </tr>
          <tr>
            <Td>第31-50名</Td>
            <Td>88U</Td>
          </tr>
        </tbody>
      </Table>
    </TableWrapper>
  )
}

// 添加金额文本组件
const AmountText = ({ amount, maxLength = 8, ...props }) => {
  const displayAmount = amount?.toString() || ''

  return (
    <Tooltip title={displayAmount}>
      <Text {...props}>{toFixedDown(displayAmount, 0, false)}</Text>
    </Tooltip>
  )
}

const WeekProfitRankingContent = ({ extra = {} }) => {
  const dispatch = useDispatch()
  const { weeks = [], currentWeek = {}, currentYear = 2025 } = calculateWeeks()
  const [selectedWeek, setSelectedWeek] = useState(null)
  const { lang } = useSelector(state => state.user)

  const { id, type } = extra
  const currentWeekData = weeks.find(week => week.isCurrentWeek) || {}
  const { startDate, endDate } = selectedWeek
    ? weeks.find(week => week.weekNumber === selectedWeek) || {}
    : currentWeekData
  // 排行榜数据
  const { discount_data = {}, loading } = useSelector(state => state.discount)
  const { id: user_id } = useSelector(state => state.user)
  const { weekly_rank = [] } = discount_data

  const data = [...weekly_rank].sort((a, b) => {
    const amountA = Number(a.amount.replace(/,/g, ''))
    const amountB = Number(b.amount.replace(/,/g, ''))
    return amountB - amountA
  })

  // 获取前三名数据用于展示奖杯
  const topThree = data.slice(0, 3)

  // 剩余排名数据
  const restList = data.slice(3)

  // 当前用户排名
  const currentUserRank = data.find(item => item.user_id === user_id)?.rank

  // 当选中的周发生变化时，重新获取数据
  useEffect(() => {
    const weekToFetch = selectedWeek || currentWeekData.weekNumber
    if (weekToFetch) {
      dispatch(
        getDiscountData({
          job_name: 'weekly_rank',
          year: currentYear,
          week: weekToFetch,
          job_id: id
        })
      ).catch(error => console.warn(error))
    }
  }, [selectedWeek, dispatch, currentWeekData.weekNumber, currentYear, id])

  return (
    <ColumnFlex
      style={{
        gap: '10px',
        padding: ' 16px 12px 12px',
        touchAction: 'none'
      }}
    >
      <div
        style={{
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'nowrap',
          gap: '10px',
          paddingBottom: '5px',
          width: '100%',
          touchAction: 'pan-x'
        }}
        // className="no-scrollbar"
      >
        <style>
          {`
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .no-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
            .no-scrollbar {
              -webkit-overflow-scrolling: touch;
              scroll-snap-type: x mandatory;
              scroll-behavior: smooth;
            }
          `}
        </style>
        {weeks.map((week, i) => (
          <ColumnFlex
            width="auto"
            bg={
              (selectedWeek
              ? week.weekNumber === selectedWeek
              : week.isCurrentWeek)
                ? 'active'
                : '#e7ebf9'
            }
            color={
              (selectedWeek
              ? week.weekNumber === selectedWeek
              : week.isCurrentWeek)
                ? '#fff'
                : {
                    已结束: '#909fbb',
                    进行中: '#575e71',
                    未开启: '#575e71'
                  }[week.status]
            }
            style={{
              padding: '4px 8px',
              borderRadius: '8px',
              cursor: week.status === '未开启' ? 'not-allowed' : 'pointer',
              flex: '0 0 auto',
              minWidth: '80px'
            }}
            key={i}
            onClick={() => {
              if (loading) {
                return
              }
              // 当选中为目前选中时
              if (week.weekNumber === selectedWeek) {
                return
              }
              if (week.status === '未开启') {
                Toast.fail('活动未开启')
                return
              }
              setSelectedWeek(
                week.weekNumber === selectedWeek ? null : week.weekNumber
              )
            }}
          >
            <CenterFlex>
              <Text margin="0">{week.startDate}</Text>-
              <Text margin="0">{week.endDate}</Text>
            </CenterFlex>
            <Text margin="0">
              {week.status === '进行中' && '🏆'}
              {week.status}
            </Text>
          </ColumnFlex>
        ))}
      </div>
      <Title text={`${!startDate ? '未开启' : `${startDate} - ${endDate}`}`} />

      {/* 前三名展示 */}
      {loading ? (
        <SkeletonTopThree />
      ) : (
        <CenterFlex style={{ gap: '10px' }}>
          {/* 榜二 */}
          <CenterFlex width="118px" style={{ position: 'relative' }}>
            <Img height="auto" src={getImageByKeyAndLang('2', lang)} />
            <AmountText
              margin="0"
              color="#6476a0"
              fontSize="16px"
              amount={topThree[1]?.amount}
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '3%',
                transform: 'translateX(-50%)'
              }}
            />
            <Text
              margin="0"
              color={topThree[1]?.user_id === user_id ? '#ff4d4f' : '#575e71'}
              fontSize="12px"
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '-20%',
                transform: 'translateX(-50%)'
              }}
            >
              {topThree[1]?.username}
            </Text>
          </CenterFlex>

          {/* 榜一 */}
          <CenterFlex
            marginBottom="50px"
            width="118px"
            style={{ position: 'relative' }}
          >
            <Img height="auto" src={getImageByKeyAndLang('1', lang)} />
            <AmountText
              margin="0"
              color="#fff"
              fontSize="18px"
              amount={topThree[0]?.amount}
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '1%',
                transform: 'translateX(-50%)'
              }}
            />
            <Text
              margin="0"
              color={topThree[0]?.user_id === user_id ? '#ff4d4f' : '#575e71'}
              fontSize="12px"
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '-20%',
                transform: 'translateX(-50%)'
              }}
            >
              {topThree[0]?.username}
            </Text>
          </CenterFlex>

          {/* 榜三 */}
          <CenterFlex width="118px" style={{ position: 'relative' }}>
            <Img height="auto" src={getImageByKeyAndLang('3', lang)} />
            <AmountText
              margin="0"
              color="#fff"
              fontSize="16px"
              amount={topThree[2]?.amount}
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '3%',
                transform: 'translateX(-50%)'
              }}
            />
            <Text
              margin="0"
              color={topThree[2]?.user_id === user_id ? '#ff4d4f' : '#575e71'}
              fontSize="12px"
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '-20%',
                transform: 'translateX(-50%)'
              }}
            >
              {topThree[2]?.username}
            </Text>
          </CenterFlex>
        </CenterFlex>
      )}

      {/* 我的排名 */}
      <CenterFlex
        height="26px"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(225, 241, 255, 0), #e1f1ff 50%, rgba(225, 241, 255, 0))',
          gap: '5px'
        }}
      >
        {/* <Text margin="0" color="#575e71" fontSize="12px">
          ▶
        </Text> */}
        <Text margin="0" color="#575e71" fontSize="12px">
          我的排名:
        </Text>

        {currentUserRank > 0 ? (
          (() => {
            switch (currentUserRank) {
              case 1:
                return (
                  <CenterFlex width="auto" style={{ gap: '5px' }}>
                    <Text margin="0" color="active" fontSize="12px">
                      第{currentUserRank}名
                    </Text>
                    <Text margin="0" color="#575e71" fontSize="12px">
                      恭喜您获得
                    </Text>
                    <Text margin="0" color="active" fontSize="12px">
                      第一名
                    </Text>
                  </CenterFlex>
                )
              default:
                return (
                  <CenterFlex width="auto" style={{ gap: '5px' }}>
                    <Text margin="0" color="active" fontSize="12px">
                      第{currentUserRank}名
                    </Text>
                    {/* <Text margin="0" color="#575e71" fontSize="12px">
                      下周继续加油哦
                    </Text> */}
                  </CenterFlex>
                )
            }
          })()
        ) : (
          <CenterFlex width="auto" style={{ gap: '5px' }}>
            <Text margin="0" color="active" fontSize="12px">
              未上榜
            </Text>
          </CenterFlex>
        )}
      </CenterFlex>

      {/* 排行榜 */}
      {loading ? (
        <SkeletonList />
      ) : restList.length > 0 ? (
        <ColumnFlex
          style={{
            backgroundColor: '#fff',
            borderRadius: '8px'
          }}
        >
          <StartFlex
            style={{
              padding: '12px 20px',
              borderBottom: '1px solid #eee',
              backgroundColor: '#e7ebf9',
              borderRadius: '8px 8px 0 0'
            }}
          >
            <CenterFlex style={{ width: '10%' }} margin="0">
              排名
            </CenterFlex>
            <CenterFlex style={{ width: '25%' }} margin="0">
              用户名
            </CenterFlex>
            <CenterFlex style={{ flex: 1, textAlign: 'center' }} margin="0">
              {RANK_TYPE[type]}金额
            </CenterFlex>
            <CenterFlex style={{ width: '10%', textAlign: 'right' }} margin="0">
              奖励
            </CenterFlex>
          </StartFlex>

          {/* 使用实际数据渲染排行榜 */}
          <ColumnFlex
            style={{
              maxHeight: '140px',
              overflowY: 'auto',
              borderRadius: '0 0 8px 8px'
            }}
          >
            {restList.map((item, index) => (
              <StartFlex
                key={index}
                style={{
                  padding: '12px 20px',
                  backgroundColor: '#f6f9fe'
                }}
              >
                <CenterFlex
                  style={{
                    width: '10%',
                    color: item.user_id === user_id ? '#ff4d4f' : '#909fbb'
                  }}
                  margin="0"
                >
                  {index + 4}
                </CenterFlex>
                <CenterFlex
                  style={{
                    width: '25%',
                    color: item.user_id === user_id ? '#ff4d4f' : '#909fbb'
                  }}
                  margin="0"
                >
                  {item.username}
                </CenterFlex>

                <CenterFlex
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    color: item.user_id === user_id ? '#ff4d4f' : '#575e71'
                  }}
                  margin="0"
                >
                  {item.amount}
                </CenterFlex>
                <AmountText
                  style={{
                    width: '10%',
                    textAlign: 'right',
                    color: item.user_id === user_id ? '#ff4d4f' : 'active'
                  }}
                  margin="0"
                  amount={item.rewarded_amount}
                />
              </StartFlex>
            ))}
          </ColumnFlex>
        </ColumnFlex>
      ) : (
        <ColumnFlex>
          <Text margin="0" color="#575e71" fontSize="12px">
            暂无数据
          </Text>
        </ColumnFlex>
      )}
    </ColumnFlex>
  )
}
// 周盈利排行榜
const WeekProfitRanking = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { type: rankType } = extra
  const dispatch = useDispatch()
  const show = visible && type === 'WeekProfitRanking'
  // const show = true

  return show
    ? createPortal(
        <MessageModel
          mask={show}
          model={show}
          title={t(`${RANK_TYPE[rankType]}排行榜`)}
          buttonShow={false}
          extra={extra}
          Contents={WeekProfitRankingContent}
          hideMaskClick={() => {
            dispatch(setVisible(false))
          }}
          hideClick={() => {
            dispatch(setVisible(false))
          }}
          style={{
            zIndex: 10,
            height: 'auto',
            width: '95%'
          }}
        />,
        document.body
      )
    : null
}

// 开业周盈利排行榜
const FirstWeekProfitRankingContent = ({ extra = {} }) => {
  const dispatch = useDispatch()
  const { currentYear = 2025 } = calculateWeeks()
  const { lang } = useSelector(state => state.user)

  const { type } = extra
  // 暂时固定
  const id = 17

  const { discount_data = {} } = useSelector(state => state.discount)
  const { id: user_id } = useSelector(state => state.user)
  const { weekly_rank1 = [] } = discount_data

  const data = [...weekly_rank1].sort((a, b) => {
    // 移除金额中的逗号并转换为数字
    const amountA = Number(a.amount.replace(/,/g, ''))
    const amountB = Number(b.amount.replace(/,/g, ''))
    return amountB - amountA
  })

  // 获取前三名数据用于展示奖杯
  const topThree = data.slice(0, 3)

  // 剩余排名数据
  const restList = data.slice(3)

  // 当前用户排名
  const currentUserRank = data.find(item => item.user_id === user_id)?.rank
  // const currentUserRank = data.findIndex(item => item.user_id === user_id) + 1
  // 当选中的周发生变化时，重新获取数据
  useEffect(() => {
    dispatch(
      getDiscountData({
        job_name: 'weekly_rank',
        storage_name: 'weekly_rank1',
        year: currentYear,
        week: 16,
        job_id: id
      })
    ).catch(error => console.warn(error))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, currentYear, id])

  // 前三名数据
  // 剩余排名数据

  return (
    <ColumnFlex
      style={{
        gap: '10px',
        padding: ' 0 12px 12px'
      }}
    >
      <StartFlex
        style={{
          gap: '10px',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
          msOverflowStyle: 'none',
          scrollSnapType: 'x mandatory',
          paddingBottom: '5px'
        }}
      ></StartFlex>
      <Title text={`04/15 - 04/21`} />

      {/* 前三名展示 */}
      <CenterFlex style={{ gap: '10px' }}>
        {/* 榜二 */}
        <CenterFlex width="118px" style={{ position: 'relative' }}>
          <Img height="auto" src={getImageByKeyAndLang('2', lang)} />
          <AmountText
            margin="0"
            color="#6476a0"
            fontSize="16px"
            amount={topThree[1]?.amount}
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '3%',
              transform: 'translateX(-50%)'
            }}
          />
          <Text
            margin="0"
            color={topThree[1]?.user_id === user_id ? '#ff4d4f' : '#575e71'}
            fontSize="12px"
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '-20%',
              transform: 'translateX(-50%)'
            }}
          >
            {topThree[1]?.username}
          </Text>
        </CenterFlex>

        {/* 榜一 */}
        <CenterFlex
          marginBottom="50px"
          width="118px"
          style={{ position: 'relative' }}
        >
          <Img height="auto" src={getImageByKeyAndLang('1', lang)} />
          <AmountText
            margin="0"
            color="#fff"
            fontSize="18px"
            amount={topThree[0]?.amount}
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '3%',
              transform: 'translateX(-50%)'
            }}
          />
          <Text
            margin="0"
            color={topThree[0]?.user_id === user_id ? '#ff4d4f' : '#575e71'}
            fontSize="12px"
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '-20%',
              transform: 'translateX(-50%)'
            }}
          >
            {topThree[0]?.username}
          </Text>
        </CenterFlex>

        {/* 榜三 */}
        <CenterFlex width="118px" style={{ position: 'relative' }}>
          <Img height="auto" src={getImageByKeyAndLang('3', lang)} />
          <AmountText
            margin="0"
            color="#fff"
            fontSize="16px"
            amount={topThree[2]?.amount}
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '3%',
              transform: 'translateX(-50%)'
            }}
          />
          <Text
            margin="0"
            color={topThree[2]?.user_id === user_id ? '#ff4d4f' : '#575e71'}
            fontSize="12px"
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '-20%',
              transform: 'translateX(-50%)'
            }}
          >
            {topThree[2]?.username}
          </Text>
        </CenterFlex>
      </CenterFlex>

      {/* 我的排名 */}
      <CenterFlex
        height="26px"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(225, 241, 255, 0), #e1f1ff 50%, rgba(225, 241, 255, 0))',
          gap: '5px'
        }}
      >
        {/* <Text margin="0" color="#575e71" fontSize="12px">
          ▶
        </Text> */}
        <Text margin="0" color="#575e71" fontSize="12px">
          我的排名:
        </Text>

        {currentUserRank > 0 ? (
          (() => {
            switch (currentUserRank) {
              case 1:
                return (
                  <CenterFlex width="auto" style={{ gap: '5px' }}>
                    <Text margin="0" color="active" fontSize="12px">
                      第{currentUserRank}名
                    </Text>
                    <Text margin="0" color="#575e71" fontSize="12px">
                      恭喜您获得
                    </Text>
                    <Text margin="0" color="active" fontSize="12px">
                      第一名
                    </Text>
                  </CenterFlex>
                )
              default:
                return (
                  <CenterFlex width="auto" style={{ gap: '5px' }}>
                    <Text margin="0" color="active" fontSize="12px">
                      第{currentUserRank}名
                    </Text>
                    {/* <Text margin="0" color="#575e71" fontSize="12px">
                      下周继续加油哦
                    </Text> */}
                  </CenterFlex>
                )
            }
          })()
        ) : (
          <CenterFlex width="auto" style={{ gap: '5px' }}>
            <Text margin="0" color="active" fontSize="12px">
              未上榜
            </Text>
          </CenterFlex>
        )}
      </CenterFlex>

      {/* 排行榜 */}
      <ColumnFlex
        style={{
          backgroundColor: '#fff',
          borderRadius: '8px'
        }}
      >
        <StartFlex
          style={{
            padding: '12px 20px',
            borderBottom: '1px solid #eee',
            backgroundColor: '#e7ebf9',
            borderRadius: '8px 8px 0 0'
          }}
        >
          <CenterFlex style={{ width: '10%' }} margin="0">
            排名
          </CenterFlex>
          <CenterFlex style={{ width: '25%' }} margin="0">
            用户名
          </CenterFlex>
          <CenterFlex style={{ flex: 1, textAlign: 'center' }} margin="0">
            {RANK_TYPE[type]}金额
          </CenterFlex>
          <CenterFlex style={{ width: '10%', textAlign: 'right' }} margin="0">
            奖励
          </CenterFlex>
        </StartFlex>

        {/* 使用实际数据渲染排行榜 */}
        <ColumnFlex
          style={{
            maxHeight: '140px',
            overflowY: 'auto',
            borderRadius: '0 0 8px 8px'
          }}
        >
          {restList.map((item, index) => (
            <StartFlex
              key={index}
              style={{
                padding: '12px 20px',
                backgroundColor: '#f6f9fe'
              }}
            >
              <CenterFlex
                style={{
                  width: '10%',
                  color: item.user_id === user_id ? '#ff4d4f' : '#909fbb'
                }}
                margin="0"
              >
                {index + 4}
              </CenterFlex>
              <CenterFlex
                style={{
                  width: '25%',
                  color: item.user_id === user_id ? '#ff4d4f' : '#909fbb'
                }}
                margin="0"
              >
                {item.username}
              </CenterFlex>

              <CenterFlex
                style={{
                  flex: 1,
                  textAlign: 'center',
                  color: item.user_id === user_id ? '#ff4d4f' : '#575e71'
                }}
                margin="0"
              >
                {item.amount}
              </CenterFlex>
              <AmountText
                style={{
                  width: '10%',
                  textAlign: 'right',
                  color: item.user_id === user_id ? '#ff4d4f' : 'active'
                }}
                margin="0"
                amount={item.rewarded_amount}
              />
            </StartFlex>
          ))}
        </ColumnFlex>
      </ColumnFlex>
    </ColumnFlex>
  )
}
// 周盈利排行榜
const FirstWeekProfitRanking = () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'FirstWeekProfitRanking'
  // const show = true

  return show
    ? createPortal(
        <MessageModel
          mask={show}
          model={show}
          title={t(`专场排行榜`)}
          buttonShow={false}
          extra={extra}
          Contents={FirstWeekProfitRankingContent}
          hideMaskClick={() => {
            dispatch(setVisible(false))
          }}
          hideClick={() => {
            dispatch(setVisible(false))
          }}
          style={{
            zIndex: 10,
            height: 'auto',
            width: '95%'
          }}
        />,
        document.body
      )
    : null
}

const SkeletonPulse = styled.div`
  @keyframes pulse {
    0% {
      background-position: 0% 0%;
    }
    100% {
      background-position: -200% 0%;
    }
  }
  animation: pulse 1.5s ease-in-out infinite;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  border-radius: 4px;
`

const SkeletonRow = styled(StartFlex)`
  padding: 12px 20px;
  background-color: #f6f9fe;
  gap: 10px;
`

const SkeletonCell = styled(SkeletonPulse)`
  height: 16px;
  width: ${props => props.width || '100%'};
`

const SkeletonTrophy = styled(SkeletonPulse)`
  width: 118px;
  height: 118px;
  border-radius: 8px;
`

const SkeletonTopThree = () => (
  <CenterFlex style={{ gap: '10px' }}>
    {/* 榜二 */}
    <CenterFlex width="118px" style={{ position: 'relative' }}>
      <SkeletonTrophy />
      <SkeletonCell
        width="60px"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '3%',
          transform: 'translateX(-50%)'
        }}
      />
      <SkeletonCell
        width="80px"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '-20%',
          transform: 'translateX(-50%)'
        }}
      />
    </CenterFlex>

    {/* 榜一 */}
    <CenterFlex
      marginBottom="50px"
      width="118px"
      style={{ position: 'relative' }}
    >
      <SkeletonTrophy />
      <SkeletonCell
        width="60px"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '3%',
          transform: 'translateX(-50%)'
        }}
      />
      <SkeletonCell
        width="80px"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '-20%',
          transform: 'translateX(-50%)'
        }}
      />
    </CenterFlex>

    {/* 榜三 */}
    <CenterFlex width="118px" style={{ position: 'relative' }}>
      <SkeletonTrophy />
      <SkeletonCell
        width="60px"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '3%',
          transform: 'translateX(-50%)'
        }}
      />
      <SkeletonCell
        width="80px"
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '-20%',
          transform: 'translateX(-50%)'
        }}
      />
    </CenterFlex>
  </CenterFlex>
)

const SkeletonList = () => (
  <ColumnFlex
    style={{
      backgroundColor: '#fff',
      borderRadius: '8px'
    }}
  >
    <StartFlex
      style={{
        padding: '12px 20px',
        borderBottom: '1px solid #eee',
        backgroundColor: '#e7ebf9',
        borderRadius: '8px 8px 0 0'
      }}
    >
      <CenterFlex style={{ width: '10%' }} margin="0">
        <SkeletonCell width="40px" />
      </CenterFlex>
      <CenterFlex style={{ width: '25%' }} margin="0">
        <SkeletonCell width="60px" />
      </CenterFlex>
      <CenterFlex style={{ flex: 1, textAlign: 'center' }} margin="0">
        <SkeletonCell width="80px" />
      </CenterFlex>
      <CenterFlex style={{ width: '10%', textAlign: 'right' }} margin="0">
        <SkeletonCell width="40px" />
      </CenterFlex>
    </StartFlex>

    <ColumnFlex
      style={{
        maxHeight: '140px',
        overflowY: 'auto',
        borderRadius: '0 0 8px 8px'
      }}
    >
      {[...Array(3)].map((_, index) => (
        <SkeletonRow key={index}>
          <CenterFlex style={{ width: '10%' }} margin="0">
            <SkeletonCell width="20px" />
          </CenterFlex>
          <CenterFlex style={{ width: '25%' }} margin="0">
            <SkeletonCell width="60px" />
          </CenterFlex>
          <CenterFlex style={{ flex: 1, textAlign: 'center' }} margin="0">
            <SkeletonCell width="80px" />
          </CenterFlex>
          <CenterFlex style={{ width: '10%', textAlign: 'right' }} margin="0">
            <SkeletonCell width="40px" />
          </CenterFlex>
        </SkeletonRow>
      ))}
    </ColumnFlex>
  </ColumnFlex>
)

export default ({ current }) => {
  // eslint-disable-next-line no-unused-vars
  const { id, type = 'default' } = current

  const dispatch = useDispatch()
  // const { check_state } = useSelector(state => state.discount)
  const { isAuthenticated, lang } = useSelector(state => state.user)
  // const [checkError, setCheckError] = useState('')
  // eslint-disable-next-line no-unused-vars
  const { handleOpenServiceModel } = useService()

  useEffect(() => {
    isAuthenticated &&
      dispatch(checkJob(id))
        .then(res => {})
        .catch(error => {
          console.warn(error)
        })
    // Get current week's ranking data
    const { currentWeek = {}, currentYear = 2025 } = calculateWeeks()
    dispatch(
      getDiscountData({
        job_name: 'weekly_rank',
        year: currentYear,
        week: currentWeek,
        job_id: id
      })
    ).catch(error => console.warn(error))
  }, [dispatch, id, isAuthenticated])
  return (
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg src={getImageByKeyAndLang('content', lang)} />

      <ColumnFlex style={{ padding: '20px', gap: '10px' }}>
        <ColumnFlex
          style={{
            gap: '10px'
          }}
        >
          <Title text="活动内容" />
          <StartFlex>
            <Text color="#575e71" margin="0">
              为了回馈广大玩家，V6哈希特推出"{RANK_TYPE[type]}
              排行争霸赛"，所有会员、代理、招商皆可参与，每周冲击排行榜，凭实力赢取丰厚
              USDT 奖励！
            </Text>
          </StartFlex>
          <StartFlex>
            <Text color="active" margin="0" fontSize="14px" fontWeight="600">
              {RANK_TYPE[type]}定义：包括所有游戏项目的有效投注{RANK_TYPE[type]}
              （即中奖金额）。
            </Text>
          </StartFlex>
        </ColumnFlex>
        <ColumnFlex
          style={{
            gap: '10px'
          }}
        >
          <ColumnFlex style={{ gap: '10px' }}>
            <StartFlex>
              <Text color="active" margin="0" fontSize="14px" fontWeight="600">
                每周{RANK_TYPE[type]}排行赛（持续瓜分高额奖金）
              </Text>
            </StartFlex>
            <StartFlex>
              <Text color="#575e71" margin="0">
                统计时间：每周一 00:00:00 至 每周日 23:59:59
              </Text>
            </StartFlex>

            <StartFlex>
              <Text color="#575e71" margin="0">
                奖金发放：每周二 23:59:59 前派自动发放到对应帐号
              </Text>
            </StartFlex>
          </ColumnFlex>
          <RewardTable2 />

          <CenterFlex
            style={{
              gap: '10px'
            }}
          >
            <Button
              width="100%"
              color="#fff"
              height="40px"
              bg="#24b4a3"
              borderRadius="6px"
              style={{
                cursor: 'pointer',
                textAlign: 'center'
              }}
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'WeekProfitRanking',
                    extra: {
                      id,
                      type
                    }
                  })
                )
              }}
            >
              <Text fontSize="14px" margin="auto">
                排行榜
              </Text>
            </Button>
            {/* <Button
              width="100%"
              color="#fff"
              height="40px"
              bg="#24b4a3"
              borderRadius="6px"
              style={{
                cursor: 'pointer',
                textAlign: 'center'
              }}
              onClick={() => handleOpenServiceModel()}
            >
              <Text fontSize="16px" margin="auto">
                申请奖励
              </Text>
            </Button> */}
            <Button
              width="100%"
              color="#fff"
              height="40px"
              bg="active"
              borderRadius="6px"
              style={{
                cursor: 'pointer',
                textAlign: 'center'
              }}
              onClick={() => {
                navigate('/')
              }}
            >
              <Text fontSize="14px" margin="auto">
                立即游戏
              </Text>
            </Button>
          </CenterFlex>
        </ColumnFlex>
        <ColumnFlex
          style={{
            gap: '10px'
          }}
        >
          <StartFlex>
            <Text margin="0" color="active" fontSize="14px">
              活动规则
            </Text>
          </StartFlex>
          <ColumnFlex style={{ gap: '10px' }}>
            {/* <StartFlex>
              <Text margin="0" color="#575e71" fontSize="14px">
                1、活动申请:
                {RANK_TYPE[type]}
                排行榜奖励需手动提交申请,未申请或超时申请则视为放弃。
              </Text>
            </StartFlex> */}
            <StartFlex>
              <Text color="#575e71" margin="0">
                1、公平公正：V6哈希将严格审核活动数据，若发现恶意套利行为，将有权取消奖励并封禁账号。
              </Text>
            </StartFlex>
            <StartFlex>
              <Text color="#575e71" margin="0">
                2、领取限制：每台设备 / 每个 IP 仅限领取一次。
              </Text>
            </StartFlex>
            <StartFlex>
              <Text color="#575e71" margin="0">
                3、规则适用：凡参与本活动，即视为同意并遵守本活动规则及V6哈希的所有相关规定。
              </Text>
            </StartFlex>
            <StartFlex>
              <Text color="#575e71" margin="0">
                4、最终解释权：本活动的最终解释权归V6哈希所有。
              </Text>
            </StartFlex>
          </ColumnFlex>
        </ColumnFlex>
      </ColumnFlex>
      <WeekProfitRanking />
      <FirstWeekProfitRanking />
    </StartFlex>
  )
}

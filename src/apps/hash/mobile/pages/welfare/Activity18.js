/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { checkJob, clearCheckState, joinJob } from 'slices/discount'

import Text from 'components/Text'
import CenterFlex, { StartFlex } from '../../components/Flex'
import FillImg from '../../components/Img'
// import { BetAddress } from './index'
import { genGetImageByKeyAndLang } from 'utils'
// import CONFIG from 'config'
import { Button, ColumnFlex } from 'components/El'
import { variant } from 'styled-system'
import { useTranslation } from 'react-i18next'
import { setShowModal } from 'slices/ui'

const ZH_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity18.jpg')
}

const EN_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity18.jpg')
}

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
  width:100%
  overflow: hidden;
  padding:-5px;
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
            <Th>单笔投注金额</Th>
            <Th>不论输赢奖励</Th>
            <Th>提现流水</Th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <Td>≥100U</Td>
            <Td>8U</Td>
            <Td rowSpan={5} style={{ verticalAlign: 'middle' }}>
              1倍
            </Td>
          </tr>
          <tr>
            <Td>≥500U</Td>
            <Td>28U</Td>
          </tr>
          <tr>
            <Td>≥1000U</Td>
            <Td>58U</Td>
          </tr>
          <tr>
            <Td>≥10000U</Td>
            <Td>88U</Td>
          </tr>
          <tr>
            <Td>≥20000U</Td>
            <Td>128U</Td>
          </tr>
        </tbody>
      </Table>
    </TableWrapper>
  )
}

// 表格2

const TableWrapper2 = styled.div`
  border: 1px solid #d6e0ff;
  border-radius: 10px;
  overflow: hidden;
  width: 100%;
  font-size: 14px;
`

const TableHeader = styled.div`
  display: flex;
  background-color: #4c82ff;
  color: white;
`

const TableRow = styled.div`
  display: flex;
  background-color: white;
  color: #666;
  border-top: 1px solid #d6e0ff;
`

const Cell = styled.div`
  flex: 1;
  text-align: center;
  padding: 10px 12px;
`

function RewardTable2() {
  return (
    <TableWrapper2>
      <TableHeader>
        <Cell>充值金额</Cell>
        <Cell>流水</Cell>
        <Cell>最大一笔投注额</Cell>
        <Cell>可领取</Cell>
      </TableHeader>
      <TableRow>
        <Cell>100U</Cell>
        <Cell>&ge;500U</Cell>
        <Cell>120U</Cell>
        <Cell>8U</Cell>
      </TableRow>
    </TableWrapper2>
  )
}
export default ({ current, progress }) => {
  // eslint-disable-next-line no-unused-vars
  const { id } = current
  const dispatch = useDispatch()
  const { isAuthenticated, lang } = useSelector(state => state.user)
  // const [check_state, setCheckState] = useState({})
  const [checkError, setCheckError] = useState({})
  const { code, message } = checkError
  const isReceived = code === 40067
  const { flow = 0 } = progress
  const { loading } = useSelector(state => state.discount)
  const { t } = useTranslation()
  useEffect(() => {
    return () => {
      dispatch(clearCheckState())
    }
  }, [])
  useEffect(() => {
    isAuthenticated &&
      dispatch(checkJob(id))
        .then(res => {
          // setCheckState(res?.data)
          // Toast.success('请求成功', 2)
        })
        .catch(error => {
          setCheckError(error)

        })
  }, [dispatch, id, isAuthenticated])
  const handleSubmit = () => {
    if (isReceived) {
      Toast.show({
        content: t('您已领取过该活动'),
        duration: 2
      })
      return
    }
    if (isAuthenticated && flow >= 100) {
      // if (false) {ƒ
      if (!loading) {
        dispatch(joinJob(id))
          .then(res => {
            // console.log(res)
            Toast.success(t('申请成功'), 2)
          })
          .catch(error => {
            dispatch(
              setShowModal({
                type: 'Message',
                extra: {
                  maxWidth: '600px',
                  zIndex: 6,

                  Custom: (
                    <CenterFlex padding="10px" fontSize="16px" color="#575e71">
                      {message || '领取失败，请稍后再领取或联系客服'}
                    </CenterFlex>
                  )
                }
              })
            )
          })
      }
    } else {
      // startLogin()
      dispatch(
        setShowModal({
          type: 'Message',

          extra: {
            maxWidth: '600px',
            zIndex: 6,
            Custom: (
              <CenterFlex padding="10px" fontSize="16px" color="#575e71">
                {message || '领取失败，请稍后再领取或联系客服'}
              </CenterFlex>
            )
          }
        })
      )
    }
  }
  return (
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg src={getImageByKeyAndLang('content', lang)} />
      <ColumnFlex style={{ padding: '20px', gap: '10px' }}>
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
            disabled={loading || isReceived}
            style={{
              cursor: 'pointer',
              textAlign: 'center'
            }}
            onClick={() => {
              handleSubmit()
            }}
          >
            <Text fontSize="16px" margin="auto">
              领取
            </Text>
          </Button>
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
              navigate('/user/recharge')
            }}
          >
            <Text fontSize="16px" lineHeight="40px">
              立即存款
            </Text>
          </Button>
        </CenterFlex>

        <ColumnFlex
          style={{
            gap: '10px'
          }}
        >
          <Title text="活动内容" />
          <Text margin="0" color="#575e71" fontSize="14px" fontWeight="600">
            活动时间：2025/04/15—2025/05/01
          </Text>
          <RewardTable />
          <ColumnFlex>
            <StartFlex>
              <Text color="#575e71" margin="0" fontSize="14px">
                1、关于汇率，TRX、CNY以平台实时汇率为准，如有波动，请以最终支付金额为准。
              </Text>
            </StartFlex>
            <StartFlex>
              <Text color="#575e71" margin="0" fontSize="14px">
                2、活动期间内每个账号限领取一次，封顶128u
              </Text>
            </StartFlex>
          </ColumnFlex>
        </ColumnFlex>

        <ColumnFlex
          style={{
            gap: '10px'
          }}
        >
          <Title text="活动规则" />
          <Text margin="0" color="#575e71" fontSize="14px">
            1、消费充值的五倍流水后，按最大的一笔投注金额计算，满足活动条件即可进入活动页面领取，如：
          </Text>
          <RewardTable2 />
          <ColumnFlex>
            <StartFlex>
              <Text color="#575e71" margin="0" fontSize="14px">
                投注游戏不限,彩票与第三方游戏皆可
              </Text>
            </StartFlex>
            <StartFlex>
              <Text color="#575e71" margin="0" fontSize="14px">
                2、3月20号之前注册过的账号,新账号不参与活动
              </Text>
            </StartFlex>
            <StartFlex>
              <Text color="#575e71" margin="0" fontSize="14px">
                3、同账号,同IP,同设备判定为同一人,活动期间每人仅限领取一次
              </Text>
            </StartFlex>
            <StartFlex>
              <Text color="#575e71" margin="0" fontSize="14px">
                4.为避免文字理解差异, 平台将保留本活动最终解释权
              </Text>
            </StartFlex>
          </ColumnFlex>
        </ColumnFlex>
      </ColumnFlex>
    </StartFlex>
  )
}

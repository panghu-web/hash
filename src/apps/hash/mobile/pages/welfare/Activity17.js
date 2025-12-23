import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { setShowModal } from 'slices/ui'
import { checkJob, clearCheckState, joinJob } from 'slices/discount'

import Text from 'components/Text'
import CenterFlex, { StartFlex } from '../../components/Flex'
import FillImg from '../../components/Img'
// import { BetAddress } from './index'
import { genGetImageByKeyAndLang } from 'utils'
// import CONFIG from 'config'
import { BetweenFlex, Button, ColumnFlex } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'

const ZH_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity17.jpg')
}

const EN_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity17.jpg')
}

const IMAGES = {
  zh: ZH_IMAGES,
  hk: ZH_IMAGES,
  en: EN_IMAGES
}

const getImageByKeyAndLang = genGetImageByKeyAndLang(IMAGES, ZH_IMAGES)

const TableWrapper = styled.div`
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

export default ({ current, progress }) => {
  const { id } = current
  const dispatch = useDispatch()
  // const { check_state } = useSelector(state => state.discount)
  const { isAuthenticated, lang } = useSelector(state => state.user)

  const { flow = 0, amount = 0, recharge_amount = 0 } = progress

  const { loading } = useSelector(state => state.discount)
  const { t } = useTranslation()
  const [checkError, setCheckError] = useState({})
  const { code, message } = checkError
  const isReceived = code === 40067

  useEffect(() => {
    dispatch(clearCheckState())
  }, [dispatch])
  useEffect(() => {
    isAuthenticated &&
      dispatch(checkJob(id)).catch(error => {
        setCheckError(error)
        // toastFaild()
      })

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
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
      <ColumnFlex style={{ padding: '10px', gap: '20px' }}>
        <BetweenFlex height="auto">
          <ColumnFlex
            wdith="50%"
            style={{
              gap: '5px'
            }}
          >
            <Text color="#575e71" fontSize="12px">
              回归后第一笔充值金额
            </Text>
            <Text color="active">
              {recharge_amount}
              <CurrencyIcon ml="5px" type={0} />
            </Text>
          </ColumnFlex>
          <ColumnFlex
            wdith="auto"
            style={{
              gap: '5px'
            }}
          >
            <Text color="#575e71" fontSize="12px">
              流水
            </Text>
            <Text color="active">
              {flow}
              <CurrencyIcon ml="5px" type={0} />
            </Text>
          </ColumnFlex>
          <ColumnFlex
            wdith="auto"
            style={{
              gap: '5px'
            }}
          >
            <Text color="#575e71" fontSize="12px">
              奖励
            </Text>
            <Text color="active">
              {amount}
              <CurrencyIcon ml="5px" type={0} />
            </Text>
          </ColumnFlex>
        </BetweenFlex>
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
          <Text color="#575e71" fontSize="14px">
            老用户回归后有效投注额是回归后第一笔充值金额的10倍，即可进入优惠活动页面领取充值金额的1%。例如：
          </Text>
          <TableWrapper>
            <TableHeader>
              <Cell>回归后第一笔</Cell>
              <Cell>有效投注总额</Cell>
              <Cell>领取奖励</Cell>
              <Cell>提现流水</Cell>
            </TableHeader>
            <TableRow>
              <Cell>1000U</Cell>
              <Cell>&ge;10000U</Cell>
              <Cell>10U</Cell>
              <Cell>1倍</Cell>
            </TableRow>
          </TableWrapper>
          <StartFlex>
            <Text color="#575e71" fontSize="14px">
              关于汇率，TRX、CNY以平台实时汇率为准，如有波动，请以最终支付金额为准。
            </Text>
          </StartFlex>
          <StartFlex>
            <Text color="active" fontSize="20px">
              活动规则
            </Text>
          </StartFlex>
          <ColumnFlex>
            <StartFlex
              style={{
                fontSize: '14px',
                color: '#575e71'
              }}
            >
              1、3月20日之前注册过的账号，新账号不参与活动
            </StartFlex>
            <StartFlex
              style={{
                fontSize: '14px',
                color: '#575e71'
              }}
            >
              2、每个账号/设备只能参加一次。
            </StartFlex>
            <StartFlex
              style={{
                fontSize: '14px',
                color: '#575e71'
              }}
            >
              3、参与该优惠，即表示您同意《一般优惠规则与条款》。
            </StartFlex>
          </ColumnFlex>
        </ColumnFlex>
      </ColumnFlex>
    </StartFlex>
  )
}

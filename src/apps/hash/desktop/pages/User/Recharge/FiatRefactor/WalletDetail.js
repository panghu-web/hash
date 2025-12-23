import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { Icon, Toast } from 'antd-mobile'
// import { navigate } from '@reach/router'
import { useSelector, useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { copyTextToClipboard } from 'utils'
import {
  Flex,
  StartFlex,
  BetweenFlex,
  CenterFlex,
  Text,
  Button
} from 'components/El'
import Icon2 from 'components/IconFont2'
import {
  fetchBopayInfo,
  fetchkkpayInfo,
  quickRechargeKkpay,
  setKkpayData,
  fetchBopayBuyUrl
} from 'slices/recharge'
import { setShowModal } from 'slices/ui'

const KContent = styled(BetweenFlex)`
  position: relative;
  height: auto;
  padding: 12px 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 0 8px 0 #cfdff0;
`

const BContent = styled(BetweenFlex)`
  flex-direction: column;
  height: auto;
  border-radius: 8px;
  background-image: linear-gradient(284deg, #7fc0fb, #4088f4);
  overflow: hidden;
`
const Tips = styled(CenterFlex)`
  position: absolute;
  right: 0;
  top: 36px;
  width: auto;
  height: auto;
  padding: 10px;
  border-radius: 8px;
  background-color: #ef9d23;
  &::before {
    content: '';
    position: absolute;
    right: 14px;
    top: -8px;
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 10px solid #ef9d23;
  }
`
const Refresh = styled(Icon2)`
  ${props => props.refresh && `animation: rot_test 1s linear infinite;`}
  @keyframes rot_test {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`

const KPlusContent = props => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { kkpayData, loading } = useSelector(state => state.recharge)
  const { real_name = '' } = useSelector(state => state.user)
  const { channel } = props
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    dispatch(fetchkkpayInfo({ real_name: real_name || '' }))
      .then(res => {
        if (res?.balance === 0) {
          dispatch(
            setShowModal({
              type: 'InsufficientBalance',
              extra: { channel }
            })
          )
        }
      })
      .catch(error => {
        dispatch(setKkpayData({ balance: 0, address: '', url: '' }))
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])
  const quickRecharge = () => {
    dispatch(quickRechargeKkpay())
      .then(() => {
        Toast.success('充值成功', 2)
        dispatch(
          fetchkkpayInfo({ real_name: real_name || '' })
        ).catch(error => {})
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
  }
  return (
    <KContent>
      <StartFlex height="auto">
        <Text color="#575e71" fontSize="14px" fontWeight="600">
          K-Plus{t('钱包余额')}&nbsp;
        </Text>
        <Text
          color="active"
          fontSize="14px"
          fontWeight="600"
          onClick={() =>
            dispatch(
              fetchkkpayInfo({ real_name: real_name || '' })
            ).catch(error => {})
          }
        >
          {kkpayData?.balance || 0}
        </Text>
        <Refresh
          className={'icon-shuaxin1'}
          color="active"
          refresh={loading}
          style={{ fontSize: 10, marginLeft: 5, marginTop: 2 }}
        />
      </StartFlex>
      {kkpayData?.balance > 100 && (
        <StartFlex height="auto" style={{ justifyContent: 'flex-end' }}>
          <Button width="auto" height="auto" disabled={loading}>
            <Text
              color="#24b3a2"
              fontSize="14px"
              fontWeight="600"
              onClick={() => {
                dispatch(
                  setShowModal({
                    type: 'RechargeDeposit',
                    extra: {
                      channel,
                      balance: kkpayData?.balance || 0,
                      onComfirm: quickRecharge
                    }
                  })
                )
              }}
            >
              {t('极速充值')}
            </Text>
            <Icon2
              className={'icon-jiaoceng'}
              color="#4080ff"
              style={{ fontSize: 14, marginLeft: 5 }}
              onClick={() => setVisible(true)}
            />
            {visible && (
              <Tips onClick={() => setVisible(false)}>
                <Text color="#fff" fontSize="12px" lineHeight="12px">
                  {t('点击极速充值，将钱包余额一键转入CNY钱包')}
                </Text>
                <Icon2
                  className={'icon-close'}
                  color="#fff"
                  style={{ fontSize: 10, marginLeft: 5 }}
                />
              </Tips>
            )}
          </Button>
        </StartFlex>
      )}
    </KContent>
  )
}

const BoContent = props => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { bopayData, loading } = useSelector(state => state.recharge)
  const { channel } = props
  useEffect(() => {
    dispatch(fetchBopayInfo())
      .then(res => {
        if (res?.balance === 0) {
          dispatch(
            setShowModal({
              type: 'InsufficientBalance',
              extra: { channel }
            })
          )
        }
      })
      .catch(error => {})

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])
  useEffect(()=>{
     dispatch(fetchBopayBuyUrl()).catch(error => {})
  },[dispatch])
  return (
    <BContent>
      <StartFlex height="auto" padding="12px 15px">
        <Flex flexDirection="column" height="auto">
          <Text color="#fff" fontSize="14px">
            {t('我的波币余额')}
          </Text>
          <StartFlex
            height="auto"
            onClick={() => {
              dispatch(fetchBopayInfo()).catch(error => {})
              dispatch(fetchBopayBuyUrl()).catch(error => {})
            }}
          >
            <Text mt="5px" color="#fff" fontSize="20px" fontWeight="600">
              {bopayData.balance || 0}
            </Text>
            <Refresh
              className={'icon-shuaxin1'}
              color="#fff"
              refresh={loading}
              style={{ fontSize: 12, marginLeft: 6, marginTop: 8 }}
            />
          </StartFlex>
        </Flex>
        <CenterFlex
          width="140px"
          height="40px"
          bg="#1a61a2"
          borderRadius="8px"
          onClick={() => {
            if(!bopayData.url){
              Toast.fail('未获取到购买地址', 3)
              return
            }
            window._open(bopayData.url, '_blank')
          }}
        >
          <Text color="#fff" fontSize="14px">
            {t('购买波币')}
          </Text>
          <Icon type={'right'} color="#fff" size="xs" />
        </CenterFlex>
      </StartFlex>
      <Flex
        height="auto"
        bg="rgba(0, 0, 0, 0.2)"
        padding="6px 15px"
        lineHeight="1.428"
      >
        {bopayData.address ? (
          <StartFlex
            width="auto"
            onClick={() => {
              copyTextToClipboard(bopayData.address)
              Toast.success('复制成功', 2)
            }}
          >
            <Text color="#e1f1ff" fontSize="12px">
              {t('钱包地址：')}
              {bopayData.address}
            </Text>
            <Icon2
              className={'icon-copy'}
              color="#fff"
              style={{ fontSize: 12, marginLeft: 10 }}
            />
          </StartFlex>
        ) : (
          <Text color="#e1f1ff" fontSize="12px">
            {t('钱包地址：')}
            {t('点击购买波币获取')}
          </Text>
        )}
      </Flex>
    </BContent>
  )
}

const ComMap = {
  kkpay: KPlusContent,
  bopay: BoContent
}

const WalletDetail = props => {
  const { channel } = props
  const Component = ComMap[channel?.name]
  return <Component {...props} />
}

export default WalletDetail

import React, { useEffect, useCallback } from 'react'
import styled from 'styled-components'
import { CenterFlex, StartFlex, Text, Img, ColumnFlex } from 'components/El'
import Avatar from 'components/Avatar'
import { navigate, useLocation } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { copyTextToClipboard, removeLocalCache } from 'utils'
import { Toast } from 'antd-mobile'
import IconFont from 'components/IconFont2'
import { setShowModal } from 'slices/ui'
import { getCards } from 'slices/cards'
import { profile } from 'slices/user'
import { fetchRedPacketAmount, fetchRedPacketOfficial } from 'slices/envelope'
import useStartBehavior from 'hooks/useStartBehavior'

const IMAGES = {
  // 充值
  deposit: require('assets/user/home/deposit.png'),
  // 提现
  withdraw: require('assets/user/home/withdraw.png'),
  // 兑换中心
  exchange: require('assets/user/home/redemptionCenter.png'),
  // 发红包
  redEnvelope: require('assets/user/home/redEnvelope.png'),
  // 能量租赁
  energyRental: require('assets/user/home/energyRental.png'),
  // 佣金转余额
  transferCommissionToBalance: require('assets/user/home/transferCommissionToBalance.png'),
  // 分享赚钱
  share: require('assets/user/home/share.png'),
  // 账户设置
  accountSetting: require('assets/user/home/accountSetting.png'),
  // 账变明细
  fundDetails: require('assets/user/home/fundDetails.png'),
  // 投注记录
  betRecord: require('assets/user/home/betRecord.png')
}

const QuickActions = styled(CenterFlex)`
  height: auto;
  margin-top: 15px;
  gap: 10px;
  padding: 0 10px;
`

const ActionButton = styled(ColumnFlex)`
  color: #575e71;
  border-radius: 8px;
  font-size: 12px;
  cursor: pointer;
  gap: 4px;
`

const MenuSection = styled(StartFlex)`
  flex-direction: column;
  margin-top: 15px;
  padding: 0 10px;
  gap: 10px;
`

const MenuItem = styled(CenterFlex)`
  height: auto;
  padding: 10px;
  border-radius: 8px;
  background: ${props => (props.active ? '#5180f6' : '#f6f9fe')};
  cursor: pointer;
  border: 1px solid #e7ebf9;

  &:hover {
    background: ${props => !props.active && '#f0f5fe'};
  }
`

export default () => {
  const dispatch = useDispatch()
  const location = useLocation()
  const {
    startAccountManage,
    startEnergyRental,
    startWithdraw
  } = useStartBehavior()
  const { currency } = useSelector(state => state.wallet)
  const isTgLogin = location?.state?.isTgLogin || false
  const fetchInfo = useCallback(() => {
    dispatch(profile())
      .then(data => {
        if (isTgLogin && data && !data.address) {
          dispatch(
            setShowModal({
              type: 'UnBindingAddress',
              extra: {
                entrance: 'register',
                noSecurityPassword: !data?.wp_confirmed
              }
            })
          )
        }
      })
      .catch(console.warn)
    dispatch(getCards()).catch(console.warn)
    dispatch(fetchRedPacketAmount({ currency })).catch(console.warn)
    dispatch(fetchRedPacketOfficial()).catch(console.warn)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])
  useEffect(() => {
    fetchInfo()
    removeLocalCache('tfa_key')
  }, [fetchInfo])

  const { t } = useTranslation()
  const user = useSelector(state => state.user)
  const { username, id, address } = user

  return (
    <StartFlex
      width="220px"
      height="auto"
      minHeight="750px"
      padding="15px 0 0"
      bg="#fff"
      borderRadius="8px"
      boxShadow="0 0 12px 0 rgba(194, 211, 231, 0.4)"
      flexDirection="column"
      style={{
        position: 'sticky',
        top: '100px',
        zIndex: 1
      }}
    >
      <Avatar />
      <Text
        fontSize="16px"
        color="#575e71"
        fontWeight="600"
        lineHeight="20px"
        mt="10px"
      >
        {username}
      </Text>
      <Text
        fontSize="12px"
        color="#909fbb"
        lineHeight="20px"
        onClick={() => {
          copyTextToClipboard(id)
          Toast.success(t('复制成功'), 1)
        }}
      >
        ( ID：{id}
        <IconFont
          className={'icon-copy'}
          color="active"
          style={{ fontSize: '12px', cursor: 'pointer' }}
        />
        )
      </Text>
      {address ? (
        <CenterFlex height="auto" mt="8px">
          <Text fontSize="10px" color="#909fbb">
            {address}
          </Text>
        </CenterFlex>
      ) : (
        <CenterFlex height="auto" mt="8px">
          <Text fontSize="12px" color="#909fbb">
            TRC20{t('地址')}
          </Text>
          <CenterFlex
            width="auto"
            ml="5px"
            onClick={() => {
              startAccountManage()
            }}
          >
            <Text fontSize="12px" color="active">
              {t('未绑定')}
            </Text>
          </CenterFlex>
        </CenterFlex>
      )}

      {/* Quick Actions */}
      <QuickActions>
        <ActionButton
          bg="linear-gradient(to bottom, #f66, #d43030)"
          onClick={() => navigate('/user/recharge')}
        >
          <Img src={IMAGES.deposit} width="24px" height="24px" />
          {t('充值')}
        </ActionButton>
        <ActionButton
          bg="linear-gradient(to bottom, #7fc0fb, #4088f4)"
          onClick={() => startWithdraw()}
        >
          <Img src={IMAGES.withdraw} width="24px" height="24px" />
          {t('提现')}
        </ActionButton>
        <ActionButton
          bg="linear-gradient(to bottom, #f1d1a0, #ef9d23)"
          onClick={() => {
            navigate('/user/exchange_center')
          }}
        >
          <Img src={IMAGES.exchange} width="24px" height="24px" />
          {t('兑换')}
        </ActionButton>
      </QuickActions>

      {/* Menu Items */}
      <MenuSection>
        {[
          {
            label: '我的资产',
            icon: IMAGES.deposit,
            to: '/user/recharge',
            links: ['/user/recharge', '/user/home']
          },
          {
            label: '发红包',
            icon: IMAGES.redEnvelope,
            handleClick: () => {
              dispatch(
                setShowModal({
                  type: 'SecurityLockTips',
                  extra: {
                    current: '发红包',
                    affterSuccess: () =>
                      navigate('/user/envelope?tabIndex=EnvelopeForm')
                  }
                })
              )
            },
            links: ['/user/envelope']
          },
          {
            label: '能量租赁',
            icon: IMAGES.energyRental,
            handleClick: () => {
              startEnergyRental()
            },
            links: ['/user/energy_rental']
          },
          {
            label: '佣金转余额',
            icon: IMAGES.transferCommissionToBalance,
            handleClick: () => {
              dispatch(
                setShowModal({
                  type: 'SecurityLockTips',
                  extra: {
                    current: '转为游戏余额',
                    affterSuccess: () => {
                      navigate('/user/transfer')
                    }
                  }
                })
              )
            },
            links: ['/user/transfer']
          },
          {
            label: '分享赚钱',
            icon: IMAGES.share,
            to: '/user/promote'
          },
          {
            label: '账户设置',
            icon: IMAGES.accountSetting,
            to: '/user/safety'
          },
          {
            label: '账变明细',
            icon: IMAGES.fundDetails,
            to: '/user/fund_details?tabIndex=withdrawal'
          },
          {
            label: '投注记录',
            icon: IMAGES.betRecord,
            to: '/user/betRecord'
          }
        ].map((item, index) => {
          const active =
            item.to?.startsWith(window.location.pathname) ||
            item.links?.includes(window.location.pathname)

          return (
            <MenuItem
              key={index}
              active={active}
              onClick={() => {
                if (item.handleClick) {
                  item.handleClick()
                } else if (item.to) {
                  navigate(item.to)
                }
              }}
            >
              <StartFlex>
                <Img src={item.icon} width="24px" height="24px" />
                <Text
                  color={active ? '#fff' : '#575e71'}
                  fontSize="14px"
                  ml="10px"
                >
                  {t(item.label)}
                </Text>
              </StartFlex>
            </MenuItem>
          )
        })}
      </MenuSection>
    </StartFlex>
  )
}

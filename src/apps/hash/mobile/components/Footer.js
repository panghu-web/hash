import React, { useMemo } from 'react'
import styled from 'styled-components'
import { navigate, useLocation } from '@reach/router'
import { CenterFlex, Text } from 'components/El'
import IconFont from 'components/IconFont2'

const Layout = styled.div`
  z-index: ${props => props.theme.zIndex[2]};
  box-shadow: 0 -6px 12px -4px #cfdff0;
  background-color: #fff;
  width: 100%;
  max-width: 500px;
  height: 48px;
  position: fixed;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  /* 圆形动画层 */
  .footer-circle {
    position: absolute;
    left: 0;
    top: -15px;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: #fff;
    z-index: 1;
    pointer-events: none;
    transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: none;
    overflow: visible;
    box-shadow: 0 -2px 6px 0 rgba(0, 0, 0, 0.15);
  }
  .footer-circle::before {
    content: '';
    position: absolute;
    left: -10px;
    top: 15px;
    width: 80px;
    height: 45px;
    background: #fff;
  }
`

const ItemWrap = styled.div`
  width: 20%;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  cursor: pointer;
`

const IconWrap = styled(CenterFlex)`
  width: 22px;
  height: 22px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s;
  ${({ active }) =>
    active &&
    `
    transform: scale(1.4) translateY(-4px);
  `}
`

const Footer = () => {
  const location = useLocation()
  const noFooterPagePath = useMemo(
    () => [
      '/help/wallet_tutorial',
      '/hashLottery',
      '/user/safety',
      '/user/email',
      '/user/phone',
      '/user/name',
      '/user/secret_security',
      '/user/wp_password',
      '/user/security',
      '/user/password',
      '/user/accountForm',
      '/user/reset_wp',
      '/user/accountForm',
      '/user/editAccountForm',
      '/user/withdraw',
      '/user/energy_rental',
      '/energy_rental_confirm',
      '/bandwidth_rental_confirm',
      '/energy_rental_records',
      '/hashGame'
    ],
    []
  )
  const data = useMemo(
    () => [
      {
        path: '/',
        title: '首页',
        icon: 'icon-home',
        iconActive: 'icon-shouyexuanzhong'
      },
      {
        path: '/yule',
        title: '娱乐',
        icon: 'icon-yule',
        iconActive: 'icon-yulexuanzhong'
      },
      {
        path: '/user/recharge',
        title: '存款',
        icon: 'icon-chongzhi2',
        iconActive: 'icon-chongzhixuanzhong'
      },
      {
        path: '/discount',
        title: '福利',
        icon: 'icon-fuli',
        iconActive: 'icon-fulixuanzhong'
      },
      {
        path: '/user/home',
        title: '我的',
        icon: 'icon-my',
        iconActive: 'icon-wodexuanzhong'
      }
    ],
    []
  )
  if (noFooterPagePath.includes(location.pathname.trim())) return null

  // 计算当前选中index
  const activeIndex = data.findIndex(
    item =>
      window.location.pathname?.split('?')?.[0] === item?.path?.split('?')?.[0]
  )
  // 菜单项总数
  const MENU_COUNT = data.length
  // 圆形宽度
  const CIRCLE_SIZE = 60

  // 计算每个菜单项宽度百分比
  const itemWidthPercent = 100 / MENU_COUNT
  // 让圆形居中于选中项
  const circleLeft = `calc(${activeIndex *
    itemWidthPercent}% + ${itemWidthPercent / 2}% - ${CIRCLE_SIZE / 2}px)`

  return (
    <Layout
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)'
      }}
    >
      {/* 动画圆形 */}
      <div
        className="footer-circle"
        style={{
          left: circleLeft,
          transform: 'none'
        }}
      />
      {data?.map((item, index) => {
        const active = activeIndex === index
        return (
          <ItemWrap
            key={index}
            onClick={() => {
              navigate(item.path)
            }}
          >
            <IconWrap active={active ? 1 : 0}>
              <IconFont
                className={active ? item.iconActive : item.icon}
                style={{ fontSize: active ? '24px' : '22px' }}
                color={
                  active
                    ? 'active'
                    : item?.path === '/user/recharge'
                    ? '#24b3a2'
                    : '#909fbb'
                }
              />
            </IconWrap>
            <Text
              color={
                active
                  ? 'active'
                  : item?.path === '/user/recharge'
                  ? '#24b3a2'
                  : '#909fbb'
              }
              fontSize="12px"
              mt="2px"
              style={{
                fontWeight: active ? 600 : 400,
                transition: 'color 0.2s'
              }}
            >
              {item.title}
            </Text>
          </ItemWrap>
        )
      })}
    </Layout>
  )
}

export default Footer

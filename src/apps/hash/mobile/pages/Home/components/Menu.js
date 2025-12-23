import React, { useMemo, useState } from 'react'
import styled from 'styled-components'
import {
  BetweenFlex,
  Flex,
  StartFlex,
  Img,
  Text,
  CenterFlex,
  ColumnFlex
} from 'components/El'
import Countdown from 'react-countdown'
import useStartBehavior from 'hooks/useStartBehavior'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import IconFont from 'components/IconFont2'
import { funDownload, isIosEquipment } from 'utils'
import { TENANT_ID } from 'constants.js'
import RealTimePrizeExplosion from '../Rank/RealTimePrizeExplosion'

// const IMAGES = {
//   xypl5: require('assets/home/mobile/xypl5.png'),
//   ylphb: require('assets/home/mobile/ylphb.png')
// }

const MenuPanelLayout = styled.div`
  box-sizing: border-box;
  display: ${p => (p.isExpand ? 'flex' : 'none')};
  flex-direction: column;
  position: fixed;
  width: 100%;
  max-width: 500px;
  z-index: 10;
  top: 48px;
  left: 50%;
  transform: translateX(-50%);
  height: calc(100vh - 40px);
  background: #f6f9fe;
  padding: 5px 8px 10px;
  overflow: hidden;
`

const ActivityItem = ({ item, setVisible }) => {
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin } = useStartBehavior()
  return (
    <Flex height="auto" style={{ position: 'relative' }}>
      <Img src={item.bgImg} width={'100%'} height="auto" />
      <Flex
        style={{ position: 'absolute', top: '0', left: '0' }}
        flexDirection="column"
        onClick={() => {
          item.handleClick()
          setVisible(false)
        }}
      >
        <Countdown
          overtime={false}
          intervalDelay={1000}
          date={item.end_time}
          onTick={time => {}}
          renderer={time => {
            const { days, hours, minutes, seconds } = time.formatted
            return (
              <StartFlex height="auto">
                <CenterFlex
                  border="1px solid #e7ebf9"
                  width="18px"
                  height="18px"
                  fontSize="10px"
                  color={item.color}
                  fontWeight="600"
                >
                  {days}
                </CenterFlex>
                <CenterFlex
                  width="12px"
                  height="18px"
                  fontSize="10px"
                  color="#575e71"
                >
                  天
                </CenterFlex>
                <CenterFlex
                  border="1px solid #e7ebf9"
                  width="18px"
                  height="18px"
                  fontSize="10px"
                  color={item.color}
                  fontWeight="600"
                >
                  {hours}
                </CenterFlex>
                <CenterFlex
                  width="12px"
                  height="18px"
                  fontSize="10px"
                  color="#575e71"
                >
                  时
                </CenterFlex>
                <CenterFlex
                  border="1px solid #e7ebf9"
                  width="18px"
                  height="18px"
                  fontSize="10px"
                  color={item.color}
                  fontWeight="600"
                >
                  {minutes}
                </CenterFlex>
                <CenterFlex
                  width="12px"
                  height="18px"
                  fontSize="10px"
                  color="#575e71"
                >
                  分
                </CenterFlex>
                <CenterFlex
                  border="1px solid #e7ebf9"
                  width="14px"
                  height="18px"
                  fontSize="10px"
                  color={item.color}
                  fontWeight="600"
                >
                  {seconds}
                </CenterFlex>
                <CenterFlex
                  width="12px"
                  height="18px"
                  fontSize="10px"
                  color="#575e71"
                >
                  秒
                </CenterFlex>
              </StartFlex>
            )
          }}
        />
        <Text color="#fff" fontSize="14px" fontWeight="600" ml="10px" mt="8px">
          {item.name}
        </Text>
        {isAuthenticated ? (
          <Text color="#fff" fontSize="10px" ml="10px">
            {item.sub_text}
          </Text>
        ) : (
          <Text
            color="#fff"
            fontSize="10px"
            ml="10px"
            onClick={event => {
              event.stopPropagation()
              setVisible(false)
              startLogin()
            }}
          >
            登录查看
          </Text>
        )}
      </Flex>
    </Flex>
  )
}

const MenuItem = ({ item, setVisible }) => {
  const isChildren = item?.children?.length > 0
  const [isOpen, setIsOpen] = useState(false)
  // 处理点击逻辑
  const handleClick = () => {
    if (isChildren) {
      setIsOpen(prev => !prev)
    } else {
      item.handleClick && item.handleClick()
      setVisible(false)
    }
  }

  // 渲染右侧图标
  const renderIcon = () => {
    if (!isChildren) return 'icon-right'
    return 'icon-chevron_top_double_fill'
  }

  return (
    <ColumnFlex>
      {/* 主体菜单行 */}
      <BetweenFlex
        height="44px"
        padding="0 10px"
        borderBottom="1px solid #f6f9fe"
        onClick={handleClick}
      >
        <StartFlex width="auto">
          {item.icon && (
            <IconFont
              className={item.icon}
              color="active"
              style={{ fontSize: item.iconSize }}
            />
          )}
          <Text fontSize="14px" color="#575e71" ml="8px">
            {item.name}
          </Text>
        </StartFlex>

        <CenterFlex width="20px" height="20px" bg="#e7ebf9" borderRadius="8px">
          <IconFont
            className={renderIcon()}
            color="active"
            style={{
              fontSize: 12,
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.8s ease'
            }}
          />
        </CenterFlex>
      </BetweenFlex>

      {/* 子菜单 */}
      {isChildren && (
        <ColumnFlex
          style={{
            transform: isOpen ? 'scaleY(1)' : 'scaleY(0)',
            transformOrigin: 'top',
            transition: 'transform 0.3s ease',
            overflow: 'hidden'
          }}
          padding="0 10px"
        >
          {item.children.map((child, index) => (
            <MenuItem key={index} item={child} setVisible={setVisible} />
          ))}
        </ColumnFlex>
      )}
    </ColumnFlex>
  )
}

const TitleCom = styled(StartFlex)`
  padding-left: 8px;
  border-left: 3px solid #4080ff;
  width: auto;
  height: 14px;
  line-height: 14px;
  color: #575e71;
  font-weight: 600;
  font-size: 14px;
`
const Title = ({ title = '' }) => {
  return <TitleCom>{title}</TitleCom>
}
const isIos = isIosEquipment()
const Menu = ({ visible, refMenu, setVisible }) => {
  const { android_download_url } = useSelector(state => state.hash)
  const { isAuthenticated } = useSelector(state => state.user)
  const { startLogin, startEnergyRental } = useStartBehavior()
  const activityData = useMemo(
    () => [
      // {
      //   name: '幸运排列五',
      //   sub_text: `彩票 ${0} 张`,
      //   bgImg: IMAGES.xypl5,
      //   end_time: Date.now() + 1000 * 60 * 60 + 200000,
      //   color: '#4aa7ba',
      //   handleClick: () => {
      //     navigate('/discount?tab=幸运排列五')
      //   }
      // },
      // {
      //   name: '盈利排行榜',
      //   sub_text: `当前盈利排名 ${100} +`,
      //   bgImg: IMAGES.ylphb,
      //   end_time: Date.now() + 1000 * 60 * 60 * 24 + 900000,
      //   color: '#e26334',
      //   handleClick: () => {
      //     navigate('/discount?tab=盈利排行榜')
      //   }
      // }
    ],
    []
  )
  const menuData = useMemo(
    () => [
      {
        name: '常用彩票',
        icon: 'icon-qkcp1',
        iconSize: '18px',
        handleClick: () => {
          navigate(
            '/?cate_tab=BlockLottery&lottery_cate_tab=CommonlyUsedLottery'
          )
        }
      },
      {
        name: '我的收藏',
        icon: 'icon-aixin_shixin',
        iconSize: '18px',
        handleClick: () => {
          isAuthenticated
            ? navigate('/yule?cate_tab=slot&slot_cate_tab=collect')
            : startLogin()
        }
      },
      {
        name: '热门电子',
        icon: 'icon-hot',
        iconSize: '18px',
        handleClick: () => {
          navigate('/yule?cate_tab=slot&slot_cate_tab=hot')
        }
      },
      {
        name: '哈希游戏',
        icon: 'icon-qkl1',
        iconSize: '18px',
        handleClick: () => {
          navigate('/?cate_tab=HashGame')
        }
      },
      {
        name: '优惠活动',
        icon: 'icon-fuli',
        iconSize: '18px',
        handleClick: () => {
          navigate('/discount')
        }
      },
      ...(window?.appEnvironment === 'browser'
        ? [
            {
              name: '下载APP',
              icon: 'icon-bcewm',
              iconSize: '18px',
              handleClick: () => {
                isIos
                  ? navigate('/install')
                  : funDownload(android_download_url, TENANT_ID)
              }
            }
          ]
        : []),

      {
        name: '能量/租赁',
        icon: 'icon-nengliang',
        iconSize: '18px',
        handleClick: () => {
          startEnergyRental('/user/energy_rental')
        }
      },
      {
        name: '带宽租赁',
        icon: 'icon-chongzhi2',
        iconSize: '18px',
        handleClick: () => {
          startEnergyRental('/user/energy_rental?tabIndex=Bandwidth')
        }
      },
      {
        name: '转账兑换',
        icon: 'icon-zhuanhuan',
        iconSize: '18px',
        handleClick: () => {
          navigate('/exchange')
        }
      }
    ],
    [android_download_url, isAuthenticated, startEnergyRental, startLogin]
  )
  return (
    <MenuPanelLayout isExpand={visible} ref={refMenu}>
      {activityData?.length > 0 && (
        <BetweenFlex height="78px" padding="0 0 10px" style={{ gap: '10px' }}>
          {activityData.map((item, index) => {
            return (
              <ActivityItem key={index} item={item} setVisible={setVisible} />
            )
          })}
        </BetweenFlex>
      )}
      <StartFlex
        height="auto"
        flexDirection="column"
        bg="#fff"
        borderRadius="8px"
        boxShadow="0 0 12px 0 #cfdff0"
      >
        {menuData.map((item, index) => {
          return <MenuItem key={index} item={item} setVisible={setVisible} />
        })}
      </StartFlex>
      <BetweenFlex height="40px">
        <Title title={'实时爆奖'} />
      </BetweenFlex>
      <div
        style={{
          overflow: 'auto',
          minHeight: 0,
          flex: '1',
          width: '100%',
          boxSizing: 'border-box',
          borderRadius: '8px',
          boxShadow: '0 0 12px 0 #cfdff0'
        }}
      >
        <div
          style={{
            height: 'auto',
            boxSizing: 'border-box'
          }}
        >
          <RealTimePrizeExplosion showMoreBtn={false} initCount={5} />
        </div>
      </div>
    </MenuPanelLayout>
  )
}

export default Menu

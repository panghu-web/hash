import React, { useCallback, useEffect, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { fetchThirdGameCollect } from 'slices/games'
import { CenterFlex, Flex, Img, Text } from 'components/El'
// import IconFont from 'components/IconFont2'
import Tabs from 'components/Tabs'
import Slot from './Slot'
import Multiplayer from './Multiplayer'
import DB from './DB'
import Live from './Live'
import Sport from './Sport'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { navigate } from '@reach/router'

const TabItem = ({ tab, active }) => {
  return (
    <CenterFlex
      height="40px"
      borderRadius={active ? '8px' : '0'}
      bg={active ? 'active' : '#f6f9fe'}
      style={{
        position: 'relative'
      }}
    >
      <Img
        src={require(`assets/home/YuleCateIcon/${tab.key}.png`)}
        height="20px"
        width="auto"
      />
      {/* <IconFont
        className={tab.icon}
        color={active ? '#fff' : tab.iconColor}
        style={{
          fontSize: '20px'
        }}
      /> */}
      <Text color={active ? '#fff' : '#575e71'} ml="5px">
        {tab?.title}
      </Text>
    </CenterFlex>
  )
}

const NouFound = ({ activeKey }) => (
  <CenterFlex height="50px" color="game_primary">
    未匹配到模版：{activeKey}
  </CenterFlex>
)

const ContentMap = {
  slot: Slot,
  multiplayer: Multiplayer,
  db: DB,
  live: Live,
  sport: Sport
}

export default () => {
  const { isAuthenticated } = useSelector(state => state.user)
  const dispatch = useDispatch()
  //更新收藏列表
  const fetchCollectList = useCallback(() => {
    dispatch(fetchThirdGameCollect()).catch(error => {
      error && Toast.fail(error.message, 1.5)
    })
  }, [dispatch])
  useEffect(() => {
    if (isAuthenticated) {
      fetchCollectList()
    }
  }, [fetchCollectList, isAuthenticated])

  const tabs = useMemo(
    () => [
      {
        key: 'slot',
        title: 'PG电子'
      },
      // {
      //   key: 'multiplayer',
      //   title: '多人游戏'
      // },
      {
        key: 'db',
        title: 'DB游戏'
      },
      {
        key: 'live',
        title: 'PA真人'
      },
      {
        key: 'sport',
        title: '熊猫体育'
      }
    ],
    []
  )

  const location = useLocation()
  const {
    yule_cate_tab = window.sessionStorage.getItem('YULE_ACTIVE_CATE_TAB') ||
      'slot'
  } = parse(location.search)
  const activeKey = yule_cate_tab
  useEffect(() => {
    window.sessionStorage.setItem('YULE_ACTIVE_CATE_TAB', yule_cate_tab)
  }, [yule_cate_tab])
  const setActiveKey = useCallback(v => {
    navigate(`/?cate_tab=YuLe&yule_cate_tab=${v}`)
  }, [])

  const Content = ContentMap[activeKey] || NouFound
  return (
    <Flex height="auto" flexDirection="column">
      <CenterFlex
        height="auto"
        mt="10px"
        borderRadius="8px"
        style={{ overflow: 'hidden' }}
      >
        <Tabs
          tabs={tabs}
          activeKey={activeKey}
          onChange={v => {
            setActiveKey(v)
          }}
          visibleCount={tabs.length}
          renderTab={p => <TabItem {...p} />}
        />
      </CenterFlex>
      <Content
        key={activeKey}
        tabs={tabs}
        activeKey={activeKey}
        setActiveKey={setActiveKey}
      />
    </Flex>
  )
}

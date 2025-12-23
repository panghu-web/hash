import React, { useCallback, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { CenterFlex, Flex, StartFlex, Img } from 'components/El'
import Header from '../components/Header'
import Weight from '../components/Weight'
import ScrollView from 'components/ScrollView'
import useFetchList from 'hooks/useFetchList'
import { fetchThirdGames } from 'slices/games'
import { useSelector, useDispatch } from 'react-redux'
import { fetchThirdGameCollect } from 'slices/games'
import { Toast } from 'antd-mobile'
import Tabs from 'components/Tabs'
import GameItem from 'components/GameItem'
import Slot from './Slot'
import Multiplayer from './Multiplayer'
import DB from './DB'
import Live from './Live'
import Sport from './Sport'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import { navigate } from '@reach/router'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 0 0 70px;
  background-color: #f6f9fe;
`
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

const HotGames = () => {
  const state = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      h5_enable: true,
      // page: 1,
      // limit: 20
        page: 1,
        limit: 299,
        hot: true
    }
  })
  const { list } = state
  return list.length > 0 ? (
    <Flex height="auto" flexDirection="column" padding="10px">
      <Title title="热门游戏" />
      <CenterFlex height="10px" />
      <ScrollView autoScroll={true} scrollSpeed={0.5}>
        <Flex flexDirection="column" width={'auto'} height={`auto`}>
          <StartFlex style={{ gap: '10px' }} width={'auto'} height={'auto'}>
            {list.map((s, i) => {
              return (
                <GameItem
                  key={i}
                  item={s}
                  width={'32vw'}
                  maxWidth={'32vw'}
                  height={'auto'}
                  style={{}}
                />
              )
            })}
          </StartFlex>
        </Flex>
      </ScrollView>
    </Flex>
  ) : null
}
const BorderRadiusLeft = styled(CenterFlex)`
  position: absolute;
  bottom: 0;
  left: -10px;
  background-color: #f6f9fe;
  width: 10px;
  height: 10px;
  ::before {
    content: '';
    width: 100%;
    height: 100%;
    clip-path: circle(100% at 0 0);
    background-color: ${p => p.theme.colors.active};
    position: absolute;
    left: 0;
    top: 0;
  }
`
const BorderRadiusRight = styled(CenterFlex)`
  position: absolute;
  bottom: 0;
  right: -10px;
  background-color: #f6f9fe;
  width: 10px;
  height: 10px;
  ::before {
    content: '';
    width: 100%;
    height: 100%;
    clip-path: circle(100% at 100% 0);
    background-color: ${p => p.theme.colors.active};
    position: absolute;
    left: 0;
    top: 0;
  }
`
const CateTabItem = ({ tab, active }) => {
  return (
    <CenterFlex
      height="40px"
      width="82%"
      bg={active ? '#f6f9fe' : 'transparent'}
      borderRadius="10px 10px 0 0"
      flexDirection="column"
      style={{ position: 'relative' }}
    >
      {active ? (
        <>
          <Img
            src={require(`assets/home/YuleCateIcon/${tab.key}.png`)}
            height="20px"
            width="auto"
          />
          {active && <BorderRadiusLeft />}
          {active && <BorderRadiusRight />}
        </>
      ) : (
        <CenterFlex
          color={'#fff'}
          fontWeight={'600'}
          fontSize={'14px'}
          style={{ position: 'relative', top: active ? '0' : '-6px' }}
        >
          {tab.title}
        </CenterFlex>
      )}
    </CenterFlex>
  )
}
const CateTab = ({ tabs = [], activeKey, setActiveKey }) => {
  return (
    <CenterFlex height="auto">
      <Tabs
        tabs={tabs}
        activeKey={activeKey}
        onChange={setActiveKey}
        visibleCount={tabs.length}
        style={{ height: '40px', overflow: 'hidden' }}
        renderTab={p => <CateTabItem {...p} />}
      />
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
    cate_tab = window.sessionStorage.getItem('YULE_ACTIVE_CATE_TAB') || 'slot'
  } = parse(location.search)
  const setActiveKey = useCallback(v => {
    navigate(`/yule?cate_tab=${v}`)
  }, [])
  const Content = ContentMap[cate_tab] || NouFound
  return (
    <Layout>
      <Header />
      <HotGames />
      <CenterFlex
        height="auto"
        bg="active"
        padding="6px 6px 0"
        style={{
          position: 'sticky',
          top: '48px',
          zIndex: 1
        }}
      >
        <CateTab
          tabs={tabs}
          activeKey={cate_tab}
          setActiveKey={v => {
            window.sessionStorage.setItem('YULE_ACTIVE_CATE_TAB', v)
            setActiveKey(v)
          }}
        />
      </CenterFlex>
      <Content
        key={cate_tab}
        tabs={tabs}
        activeKey={cate_tab}
        setActiveKey={setActiveKey}
      />
      <Weight />
    </Layout>
  )
}

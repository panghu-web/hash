import React, { useCallback, useEffect } from 'react'
import styled from 'styled-components'
import { CenterFlex, BetweenFlex, Flex, Text, Img } from 'components/El'
import { setLocalCache, getLocalCache } from 'utils'
import HotGames from './HotGames'
import BlockLottery from './BlockLottery'
import HashGame from './HashGame'
import Empty from 'components/Empty'
import { navigate, useLocation } from '@reach/router'
import { parse } from 'query-string'

const cateTabDataMap = {
  HotGames: {
    label: '热门游戏',
    value: 'HotGames',
    iconFont: 'icon-hot',
    Component: HotGames
  },
  BlockLottery: {
    label: '区块彩票',
    value: 'BlockLottery',
    iconFont: 'icon-qkcp1',
    Component: BlockLottery
  },
  HashGame: {
    label: '哈希游戏',
    value: 'HashGame',
    iconFont: 'icon-qkl1',
    Component: HashGame
  }
}

const CateTabItemView = styled(CenterFlex)``

const cateTabDataList = Object.values(cateTabDataMap)
const CateTabItem = ({ item, handleToggleTab, active }) => {
  return (
    <CateTabItemView
      bg={active ? '#5180f6' : 'transparent'}
      borderRadius="8px"
      boxShadow={active ? '0 0 4px 0 #5180f6' : 'none'}
      onClick={() => {
        handleToggleTab(item.value)
      }}
    >
      {active && (
        <Img
          src={require(`assets/cate/${item.value}.png`)}
          width={'14px'}
          height="auto"
          mr="4px"
        />
      )}
      <Text
        color={active ? '#fff' : '#575e71'}
        fontWeight="600"
        fontSize="12px"
      >
        {item.label}
      </Text>
    </CateTabItemView>
  )
}
const CateTab = ({ cateTab, handleToggleTab }) => {
  return (
    <CenterFlex
      padding="10px"
      height="auto"
      bg="#f6f9fe"
      style={{
        zIndex: 1,
        position: 'sticky',
        top: '48px'
      }}
    >
      <BetweenFlex
        bg="#fff"
        height="36px"
        borderRadius="8px"
        boxShadow="0 0 12px 0 #cfdff0"
      >
        {cateTabDataList.map((item, index) => {
          const active = item.value === cateTab
          return (
            <CateTabItem
              key={index}
              active={active}
              item={item}
              handleToggleTab={handleToggleTab}
            />
          )
        })}
      </BetweenFlex>
    </CenterFlex>
  )
}

export default () => {
  const location = useLocation()
  const INDEX_CATE_TAB = getLocalCache('INDEX_CATE_TAB')
  const { cate_tab = INDEX_CATE_TAB || 'HotGames' } = parse(location.search)
  const _cate_tab = cateTabDataMap[cate_tab] ? cate_tab : 'HotGames'
  useEffect(() => {
    setLocalCache('INDEX_CATE_TAB', _cate_tab)
  }, [_cate_tab])
  const handleToggleTab = useCallback(v => {
    navigate(`/?cate_tab=${v}`)
  }, [])
  const Component = cateTabDataMap?.[_cate_tab]?.Component || Empty
  return (
    <>
      <CateTab cateTab={_cate_tab} handleToggleTab={handleToggleTab} />
      <Flex
        height="auto"
        flexDirection="column"
        borderRadius="8px"
        padding="0 10px"
      >
        <Component />
      </Flex>
    </>
  )
}

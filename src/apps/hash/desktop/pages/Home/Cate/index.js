import React, { useCallback, useEffect, useState } from 'react'
import styled from 'styled-components'
import { CenterFlex, BetweenFlex, Flex, Text, Img } from 'components/El'
import IconFont from 'components/IconFont2'
import { setLocalCache, getLocalCache } from 'utils'
import HotGames from './HotGames'
import BlockLottery from './BlockLottery'
import HashGame from './HashGame'
import YuLe from './YuLe'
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
  },
  YuLe: {
    label: '娱乐游戏',
    value: 'YuLe',
    iconFont: 'icon-zrdz',
    Component: YuLe
  }
}

const CateTabItemView = styled(CenterFlex)`
  cursor: pointer;
  width: 300px;
  height: 46px;
  clip-path: path(
    'M45,0
    L255,0
    A30 30 0 0 1 277.5,23
    A30 30 0 0 0 300,46
    L0,46
    A30 30 0 0 0 22.5,23
    A30 30 0 0 1 45,0
    Z'
  );
`

const cateTabDataList = Object.values(cateTabDataMap)
const CateTabItem = ({ item, handleToggleTab, active }) => {
  const [hover, setHover] = useState(false)
  const _active = active || hover
  return (
    <CateTabItemView
      bg={_active ? '#f6f9fe' : '#5180f6'}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => {
        handleToggleTab(item.value)
      }}
    >
      {_active ? (
        <Img
          src={require(`assets/cate/${item.value}.png`)}
          width={'28px'}
          height="auto"
        />
      ) : (
        <IconFont
          className={item.iconFont}
          style={{ fontSize: '28px', color: '#fff' }}
        />
      )}
      <Text
        color={_active ? '#5180f6' : '#fff'}
        fontSize="24px"
        fontWeight="500"
        ml="8px"
      >
        {item.label}
      </Text>
    </CateTabItemView>
  )
}
const CateTab = ({ cateTab, handleToggleTab }) => {
  return (
    <CenterFlex height="60px" bg="#5180f6" alignItems="flex-end">
      <BetweenFlex width="1300px" margin="0 auto" height="46px">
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
      <CateTab cateTab={cate_tab} handleToggleTab={handleToggleTab} />
      <Flex
        width="1300px"
        height="auto"
        margin="20px auto 0"
        flexDirection="column"
        boxShadow="0 0 12px 0 #cfdff0"
        bg="#fff"
        borderRadius="8px"
        padding="0 15px"
      >
        <Component />
      </Flex>
    </>
  )
}

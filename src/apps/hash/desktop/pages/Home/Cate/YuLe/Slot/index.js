import React, { Fragment, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import {
  CenterFlex,
  Img,
  Flex,
  Text,
  StartFlex,
  BetweenFlex,
  Grid
} from 'components/El'
import IconFont from 'components/IconFont2'
import { fetchThirdGames } from 'slices/games'
import Empty from 'components/Empty'
import { ListLoading } from 'components/Loading'
import useFetchList from 'hooks/useFetchList'
import { Pagination } from 'antd'
import NoData from 'components/NoData'
import useSlotState from 'hooks/useSlotState'
import GameItem from 'components/GameItem'
import GameStyleModal from 'components/GameStyleModal'

const Input = styled.input`
  width: 180px;
  height: 32px;
  line-height: 32px;
  font-size: 14px;
  padding: 0 30px;
  border: 1px solid #e7ebf9;
  background-color: #f6f9fe;
  box-sizing: border-box;
  border-radius: 8px;
  color: rgba(0, 0, 0, 0.65);
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
  :focus {
    border: 1px solid #5180f6;
  }
`

const Filter = ({ slotState, resultState }) => {
  const {
    pageTab,
    setPageTab,
    inputText,
    setInputText,
    handleSearch,
    searchText,
    setSearchData,
    pageTabList,
    setGameStyleModalVisible
  } = slotState
  const { setFilterValues } = resultState
  return (
    <BetweenFlex height="auto" mt="10px">
      <StartFlex width="auto" style={{ gap: '20px' }}>
        {pageTabList.map((s, i) => {
          const active = s.value === pageTab
          const isGameStyle = s.value === 'gameStyle'
          const isAll = s.value === 'result'
          return (
            <CenterFlex
              key={i}
              width="auto"
              height="32px"
              fontSize="14px"
              color={active ? 'active' : '#909fbb'}
              fontWeight={active ? 'bold' : 'normal'}
              borderBottom={
                active ? '3px solid #4080ff' : '3px solid transparent'
              }
              style={{
                cursor: 'pointer'
              }}
              onClick={() => {
                if (isGameStyle) {
                  setGameStyleModalVisible(true)
                  return
                }
                if (active) return
                setPageTab(s.value)
                if (isAll) {
                  setFilterValues({
                    page: 1,
                    theme_category_ork: null,
                    feature_ork: null,
                    winning_line_ork: null
                  })
                }
              }}
            >
              {isGameStyle && (
                <Img
                  src={require('assets/cate/biaoqing.png')}
                  width={'18px'}
                  height={'auto'}
                  mr="2px"
                />
              )}
              <Text>{s.label}</Text>
              {isGameStyle && (
                <IconFont
                  className={'icon-xl'}
                  style={{ fontSize: '6px' }}
                  ml="2px"
                  mt="2px"
                />
              )}
            </CenterFlex>
          )
        })}
      </StartFlex>
      <StartFlex width="auto" style={{ gap: '10px' }}>
        <StartFlex
          width="auto"
          height="32px"
          style={{
            position: 'relative'
          }}
        >
          <Input
            value={inputText}
            onChange={e => {
              setInputText(e.target.value)
            }}
            placeholder="输入游戏名"
            onFocus={() => {
              if ('search' !== pageTab) {
                searchText.current = ''
                setSearchData([])
              }
              setPageTab('search')
            }}
          />
          <Img
            src={require('assets/agent/search.png')}
            width="14px"
            height="auto"
            style={{
              position: 'absolute',
              left: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 0
            }}
          />
          {Boolean(inputText) && (
            <Img
              src={require('assets/agent/clear.png')}
              width="14px"
              height="auto"
              onClick={() => {
                setInputText('')
              }}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                cursor: 'pointer'
              }}
            />
          )}
        </StartFlex>
        <Text
          fontSize="14px"
          color={'#5180f6'}
          onClick={() => {
            handleSearch(inputText)
          }}
          style={{
            cursor: 'pointer'
          }}
        >
          搜索
        </Text>
      </StartFlex>
    </BetweenFlex>
  )
}

const per_page = 24
const Result = ({ slotState, resultState }) => {
  const { list, loading, total, filters, setFilterValues } = resultState
  function onChange(page, pageSize) {
    setFilterValues({ page })
  }
  return (
    <Fragment>
      {loading && <ListLoading relativeParent="absolute" />}
      {list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(6, 1fr)" gridGap="10px">
          {list?.map((s, i) => (
            <GameItem item={s} key={s.id} />
          ))}
        </Grid>
      ) : (
        <NoData />
      )}
      <CenterFlex padding="10px" height="auto">
        {total > filters.limit && (
          <Pagination
            onChange={onChange}
            current={filters.page}
            total={total}
            pageSize={filters.limit}
          />
        )}
      </CenterFlex>
    </Fragment>
  )
}

const ComList = ({ slotState, extra = {} }) => {
  const { setPageTab } = slotState
  const state = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      page: 1,
      limit: 299,
      is_hall: false,
      enabled: true,
      type: 'slot',
      platform: 'PG',
      ...extra
    }
  })
  const { list, loading } = state
  return (
    <Fragment>
      {loading && <ListLoading relativeParent="absolute" />}
      {list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(6, 1fr)" gridGap="10px">
          {list?.map((s, i) => (
            <GameItem item={s} key={s.id} />
          ))}
        </Grid>
      ) : (
        <NoData
          extra={
            <CenterFlex
              width="70px"
              height="34px"
              bg="active"
              color="#fff"
              fontSize="14px"
              borderRadius="6px"
              mt="15px"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setPageTab('result')
              }}
            >
              去投注
            </CenterFlex>
          }
        />
      )}
    </Fragment>
  )
}

const Newest = props => {
  return <ComList {...props} extra={{ new: true }} />
}

const Hot = props => {
  return <ComList {...props} extra={{ hot: true }} />
}

const Collect = ({ slotState }) => {
  const {
    fetchCollectList,
    thirdGameCollectsList: list,
    setPageTab
  } = slotState
  useEffect(fetchCollectList, [fetchCollectList])
  return (
    <Fragment>
      {list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(6, 1fr)" gridGap="10px">
          {list?.map((s, i) => (
            <GameItem item={s} key={s.id} />
          ))}
        </Grid>
      ) : (
        <NoData
          extra={
            <CenterFlex
              width="70px"
              height="34px"
              bg="active"
              color="#fff"
              fontSize="14px"
              borderRadius="6px"
              mt="15px"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setPageTab('result')
              }}
            >
              去收藏
            </CenterFlex>
          }
        />
      )}
    </Fragment>
  )
}

const Recent = ({ slotState }) => {
  const { recentList, setPageTab } = slotState
  const state = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      page: 1,
      limit: 299,
      is_hall: false,
      enabled: true,
      platform: 'PG',
      type: 'slot',
      id_in: recentList
    }
  })
  const { list, loading } = state
  const _list = useMemo(() => {
    const orderMap = new Map(recentList.map((id, index) => [id, index]))
    return [...list].sort((a, b) => orderMap.get(a.id) - orderMap.get(b.id))
  }, [list, recentList])
  return (
    <Fragment>
      {loading && <ListLoading relativeParent="absolute" />}
      {_list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(6, 1fr)" gridGap="10px">
          {_list?.map((s, i) => (
            <GameItem item={s} key={s.id} />
          ))}
        </Grid>
      ) : (
        <NoData
          extra={
            <CenterFlex
              width="70px"
              height="34px"
              bg="active"
              color="#fff"
              fontSize="14px"
              borderRadius="6px"
              mt="15px"
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setPageTab('result')
              }}
            >
              去投注
            </CenterFlex>
          }
        />
      )}
    </Fragment>
  )
}

const Search = ({ slotState }) => {
  const { list: hotRecommendList } = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      page: 1,
      limit: 299,
      is_hall: false,
      enabled: true,
      type: 'slot',
      platform: 'PG',
      recommend: true
    }
  })

  const {
    searchData,
    searchText,
    searchLoading,
    searchRecord,
    handleSearch,
    clearSearchRecord
  } = slotState

  return (
    <Fragment>
      {searchRecord?.length > 0 && (
        <>
          <BetweenFlex height="40px">
            <StartFlex
              height="14px"
              pl="4px"
              fontSize="14px"
              color="#575E71"
              fontWeight="bold"
              borderLeft="3px solid #4080ff"
              width="auto"
            >
              历史搜索
            </StartFlex>
            <StartFlex
              width="auto"
              style={{ cursor: 'pointer' }}
              onClick={clearSearchRecord}
            >
              <IconFont
                className={'icon-a-1'}
                style={{
                  fontSize: '14px',
                  color: '#aab7cf'
                }}
              />
              <Text fontSize="14px" color="#aab7cf" ml="4px">
                清空
              </Text>
            </StartFlex>
          </BetweenFlex>
          <StartFlex height="auto" flexWrap="wrap">
            {searchRecord?.map((s, i) => {
              return (
                <CenterFlex
                  key={i}
                  width="auto"
                  height="36px"
                  borderRadius="6px"
                  border="1px solid  #e7ebf9"
                  bg="#f6f9fe"
                  color="#575E71"
                  fontSize="12px"
                  padding="0 10px"
                  style={{ cursor: 'pointer' }}
                  mr="10px"
                  onClick={() => {
                    handleSearch(s)
                  }}
                >
                  {s}
                </CenterFlex>
              )
            })}
          </StartFlex>
        </>
      )}
      {searchData?.length > 0 && (
        <>
          <BetweenFlex height="40px">
            <Text fontSize="14px" color="#575E71">
              共搜索到
              <Text fontSize="14px" color="active" fontWeight="bold">
                &nbsp;{searchData?.length}&nbsp;
              </Text>
              条关于“
              <Text fontSize="14px" color="active" fontWeight="bold">
                &nbsp;{searchText.current}&nbsp;
              </Text>
              ”的结果。
            </Text>
          </BetweenFlex>
          <Grid gridTemplateColumns="repeat(6, 1fr)" gridGap="10px">
            {searchData?.map((s, i) => (
              <GameItem item={s} key={s.id} />
            ))}
          </Grid>
        </>
      )}
      {Boolean(searchText.current) && !searchData?.length && !searchLoading && (
        <NoData text="未搜索到相关数据，请重新输入" />
      )}

      {hotRecommendList?.length > 0 && (
        <>
          <BetweenFlex height="40px">
            <StartFlex
              height="14px"
              pl="4px"
              fontSize="14px"
              color="#575E71"
              fontWeight="bold"
              borderLeft="3px solid #4080ff"
            >
              热门搜索
            </StartFlex>
          </BetweenFlex>
          <Grid gridTemplateColumns="repeat(6, 1fr)" gridGap="10px">
            {hotRecommendList?.map((s, i) => (
              <GameItem item={s} key={s.id} />
            ))}
          </Grid>
        </>
      )}
    </Fragment>
  )
}

const MAP = {
  result: Result,
  new: Newest,
  hot: Hot,
  collect: Collect,
  recent: Recent,
  search: Search,
  gameStyle: Result
}

const Slot = ({ tab, setTab }) => {
  const slotState = useSlotState()
  const { pageTab, gameStyleModalVisible, setGameStyleModalVisible } = slotState
  const Com = MAP[pageTab] || Empty
  const resultState = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      page: 1,
      limit: per_page,
      is_hall: false,
      enable: true,
      platform: 'PG',
      type: 'slot'
    }
  })
  return (
    <Fragment>
      <Filter slotState={slotState} resultState={resultState} />
      <Flex
        height="auto"
        flexDirection="column"
        padding="15px 0"
        style={{ position: 'relative' }}
      >
        <Com slotState={slotState} resultState={resultState} />
        <GameStyleModal
          visible={gameStyleModalVisible}
          extra={{ slotState, resultState }}
          handleToggle={() => {
            setGameStyleModalVisible(false)
          }}
        />
      </Flex>
    </Fragment>
  )
}

export default Slot

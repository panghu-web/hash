import React, { Fragment, useEffect, useMemo } from 'react'
import { navigate } from '@reach/router'
import useFetchList from 'hooks/useFetchList'
import useSlotState from 'hooks/useSlotState'
import { fetchThirdGames } from 'slices/games'
import NoData from 'components/NoData'
import { ListLoading } from 'components/Loading'
import {
  CenterFlex,
  Flex,
  StartFlex,
  BetweenFlex,
  Grid,
  Text
} from 'components/El'
import IconFont from 'components/IconFont2'
import Pagination from '../../../../components/Pagination'
import GameItem from 'components/GameItem'
import GameStyleModal from 'components/GameStyleModal'

const Filter = ({ slotState, resultState }) => {
  const {
    pageTab,
    setPageTab,
    pageTabList,
    setGameStyleModalVisible
  } = slotState
  const { setFilterValues } = resultState
  return (
    <BetweenFlex height="30px">
      <StartFlex width="auto" style={{ gap: '2px' }}>
        {pageTabList.map((s, i) => {
          const active = s.value === pageTab
          const isGameStyle = s.value === 'gameStyle'
          const isAll = s.value === 'result'
          return (
            <CenterFlex
              key={i}
              width="auto"
              padding="0 10px"
              borderRadius="6px"
              fontSize="14px"
              lineHeight="30px"
              color={active ? '#fff' : '#909fbb'}
              fontWeight={active ? 'bold' : 'normal'}
              bg={active ? 'active' : 'transparent'}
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
              <Text>{s.label}</Text>
              {isGameStyle && (
                <IconFont
                  className="icon-xl"
                  style={{ fontSize: '7px' }}
                  ml="2px"
                />
              )}
            </CenterFlex>
          )
        })}
      </StartFlex>
      <StartFlex
        width="auto"
        onClick={() => {
          navigate('/slot-search')
        }}
      >
        <IconFont
          className={'icon-sousuo'}
          style={{
            fontSize: '20px',
            color: '#5180f6'
          }}
        />
      </StartFlex>
    </BetweenFlex>
  )
}

const per_page = 10
const Result = ({ slotState, resultState }) => {
  const { list, loading, total, filters, setFilterValues } = resultState
  function onChange(page, pageSize) {
    setFilterValues({ page })
  }
  return (
    <Fragment>
      {loading && <ListLoading relativeParent="absolute" />}
      {list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(2, 1fr)" gridGap="10px">
          {list?.map((s, i) => (
            <GameItem item={s} key={s.id} minHeight="100px" />
          ))}
        </Grid>
      ) : (
        <NoData />
      )}
      {total > filters.limit && (
        <CenterFlex height="auto" mt="10px">
          <Pagination
            showPrevNextJumpers={true}
            current={filters?.page}
            total={total}
            pageSize={per_page}
            disabled={loading}
            onChange={onChange}
          />
        </CenterFlex>
      )}
    </Fragment>
  )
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
        <Grid gridTemplateColumns="repeat(2, 1fr)" gridGap="10px">
          {list?.map((s, i) => (
            <GameItem item={s} key={s.id} minHeight="100px" />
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

const ComList = ({ slotState, extra = {} }) => {
  const { setPageTab } = slotState
  const state = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      page: 1,
      limit: 299,
      is_hall: false,
      h5_enable: true,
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
        <Grid gridTemplateColumns="repeat(2, 1fr)" gridGap="10px">
          {list?.map((s, i) => (
            <GameItem item={s} key={s.id} minHeight="100px" />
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

const Recent = ({ slotState }) => {
  const { recentList, setPageTab } = slotState
  const state = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      page: 1,
      limit: 299,
      is_hall: false,
      h5_enable: true,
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
        <Grid gridTemplateColumns="repeat(2, 1fr)" gridGap="10px">
          {_list?.map((s, i) => (
            <GameItem item={s} key={s.id} minHeight="100px" />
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

const MAP = {
  result: Result,
  new: Newest,
  hot: Hot,
  collect: Collect,
  recent: Recent,
  gameStyle: Result
}

export default () => {
  const slotState = useSlotState()
  const { pageTab, gameStyleModalVisible, setGameStyleModalVisible } = slotState
  const Com = MAP[pageTab] || Result
  const resultState = useFetchList({
    action: fetchThirdGames,
    cacheMapKey: 'Slot',
    initialFilters: {
      page: 1,
      limit: per_page,
      is_hall: false,
      h5_enable: true,
      platform: 'PG',
      type: 'slot'
    }
  })
  console.log('slotState', slotState, resultState)
  return (
    <Flex height="auto" flexDirection="column" padding="10px">
      <Filter slotState={slotState} resultState={resultState} />
      <Flex
        height="auto"
        flexDirection="column"
        padding="10px 0"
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
    </Flex>
  )
}

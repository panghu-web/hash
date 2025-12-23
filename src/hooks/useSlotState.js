import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchThirdGames,
  collectOrCencelThirdGame,
  fetchThirdGameCollect
} from 'slices/games'
import { Toast } from 'antd-mobile'
import { getLocalCache, setLocalCache, hasMobile } from 'utils'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'

const pageTabList = [
  { label: '全部', value: 'result' },
  { label: '最新', value: 'new' },
  { label: '热门', value: 'hot' },
  { label: '最近', value: 'recent' },
  { label: '收藏', value: 'collect' },
  { label: '主题', value: 'gameStyle' }
]

export default () => {
  const location = useLocation()
  const { slot_cate_tab = 'result' } = parse(location.search)
  const [pageTab, setPageTab] = useState(slot_cate_tab)
  useEffect(()=>{
    setPageTab(slot_cate_tab)
  },[slot_cate_tab])
  const dispatch = useDispatch()
  const isMobile = hasMobile()
  const { isAuthenticated } = useSelector(state => state.user)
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

  //收藏/取消
  const toggleCollect = useCallback(
    (id, platform, loading, isCollect) => {
      if (loading) return
      dispatch(
        collectOrCencelThirdGame({
          id,
          platform,
          method: isCollect ? 'DELETE' : 'POST'
        })
      )
        .then(res => {
          Toast.success(`${isCollect ? '取消收藏成功' : '收藏成功'}`, 1.5)
        })
        .catch(error => {
          error && Toast.fail(error.message, 1.5)
        })
    },
    [dispatch]
  )

  //收藏列表
  const { thirdGameCollectsMap } = useSelector(state => state.games)
  const thirdGameCollectsList = useMemo(
    () => Object.values(thirdGameCollectsMap || {}) || [],
    [thirdGameCollectsMap]
  )

  const [inputText, setInputText] = useState('')
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchData, setSearchData] = useState([])
  const searchText = useRef('')
  const [searchRecord, setSearchRecord] = useState(
    getLocalCache('SLOT_SEARCH_RECORD') || []
  )
  const clearSearchRecord = useCallback(() => {
    setLocalCache('SLOT_SEARCH_RECORD', [])
    setSearchRecord([])
  }, [])
  const handleSearch = useCallback(
    async v => {
      if (searchLoading) return
      if (!v) {
        Toast.fail('请输入游戏名', 1.5)
        return
      }
      setSearchLoading(true)
      const _searchRecord = [v, ...searchRecord.filter(s => s !== v)]
      setLocalCache('SLOT_SEARCH_RECORD', _searchRecord)
      setSearchRecord(_searchRecord)
      searchText.current = v
      try {
        const res = await dispatch(
          fetchThirdGames({
            page: 1,
            limit: 299,
            filters: {
              is_hall: false,
              ...(isMobile ? { h5_enable: true } : { enabled: true }),
              type: 'slot',
              platform: 'PG',
              name_k: v
            }
          })
        )
        setSearchData(res.data)
      } catch (error) {
        error && Toast.fail(error.message, 1.5)
      } finally {
        setSearchLoading(false)
      }
    },
    [searchLoading, searchRecord, dispatch, isMobile]
  )
  const [gameStyleModalVisible, setGameStyleModalVisible] = useState(false)
  return {
    pageTabList,
    pageTab,
    setPageTab,
    toggleCollect,
    fetchCollectList,
    thirdGameCollectsList,
    recentList:getLocalCache('RECENT_LIST') || [],
    inputText,
    setInputText,
    handleSearch,
    searchLoading,
    setSearchLoading,
    searchData,
    setSearchData,
    searchText,
    searchRecord,
    clearSearchRecord,
    gameStyleModalVisible,
    setGameStyleModalVisible
  }
}

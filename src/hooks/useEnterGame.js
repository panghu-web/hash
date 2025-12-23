import { useCallback, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { fetchGamingUrl } from 'slices/games'
import { openIframeLaunchGame } from 'slices/global'
import useCheckBinding from 'hooks/useCheckBinding'
import { hasMobile, getLocalCache, setLocalCache } from 'utils'
import { Toast } from 'antd-mobile'
import { setShowModal, setVisible } from 'slices/ui'
import useStartBehavior from './useStartBehavior'
import { ColumnFlex, Text } from 'components/El'
import React from 'react'

// 本地存储的 key
const GAME_INTERCEPTOR_CACHE_KEY = 'GAME_INTERCEPTOR_SHOWN'

// 检查某个游戏拦截提示是否已显示过
const hasShownInterceptor = gameKey => {
  const cache = getLocalCache(GAME_INTERCEPTOR_CACHE_KEY) || {}
  return cache[gameKey] === true
}

// 标记某个游戏拦截提示已显示
const markInterceptorShown = gameKey => {
  const cache = getLocalCache(GAME_INTERCEPTOR_CACHE_KEY) || {}
  cache[gameKey] = true
  setLocalCache(GAME_INTERCEPTOR_CACHE_KEY, cache)
}

// 进入游戏前拦截器
const useEnterGameInterceptor = () => {
  const dispatch = useDispatch()
  // 需要做前置操作的拦截名单
  const interceptList = [
    {
      key: 'AGIN',
      content: (
        <ColumnFlex
          style={{
            gap: '15px'
          }}
          alignItems="start"
        >
          <Text>PA场馆:只允许玩真人百家乐。</Text>
          <Text error>
            禁止：投注21点、炸金花、XIN电子
            游戏、YP电子游戏、捕鱼等盈利无效，亏损自负。
          </Text>
        </ColumnFlex>
      )
    },
    {
      key: 'DBSport',
      content: (
        <ColumnFlex
          style={{
            gap: '15px'
          }}
          alignItems="start"
        >
          <Text>
            体育赛事只允许投注：五大联赛、欧冠、欧联、世俱杯、世界杯。
          </Text>
          <Text error>禁止：投注滚球及其他赛事则盈利无效，亏损自负。</Text>
        </ColumnFlex>
      )
    }
  ]
  const enterGameInterceptor = useCallback(
    (game, continueCallback) => {
      if (interceptList.some(item => item?.key === game?.game_name)) {
        const currentItem = interceptList.find(
          item => item?.key === game?.game_name
        )

        // 检查是否已经显示过该游戏的拦截提示
        if (hasShownInterceptor(currentItem.key)) {
          return false // 已显示过，不拦截
        }
        // 标记该游戏的拦截提示已显示
        markInterceptorShown(currentItem.key)
        dispatch(
          setShowModal({
            type: 'Message',
            extra: {
              game,
              maxWidth: '500px',
              layoutStyle: {
                width: '90%'
              },
              Custom: currentItem?.content,
              confirmText: '我已知道',
              onConfirm: () => {
                dispatch(setVisible(false))
                // 关闭弹窗后继续执行游戏启动逻辑
                continueCallback && continueCallback()
              },
              showCloseIcon: false,
              isAutoClose: () => {
                return {
                  time: 10,
                  onAutoClose: () => {
                    // 自动关闭时继续执行游戏启动逻辑
                    dispatch(setVisible(false))
                    continueCallback && continueCallback()
                  }
                }
              }
            }
          })
        )
        return true // 已拦截，等待用户确认后继续
      }
      return false // 未拦截
    },
    [dispatch, interceptList]
  )
  return { enterGameInterceptor }
}
const useEnterGame = () => {
  const { isAuthenticated, account, security } = useSelector(
    state => state.user
  )
  const { enterGameInterceptor } = useEnterGameInterceptor()
  const { startLogin } = useStartBehavior()
  const { balance } = account || {}
  const is_dangerous = security?.is_dangerous
  const dispatch = useDispatch()
  const { handleOpenBindingAddress } = useCheckBinding()
  const { currency } = useSelector(state => state.wallet)
  const currencyRef = useRef(currency)
  useEffect(() => {
    currencyRef.current = currency
  }, [currency])
  //第三方游戏
  const startThirdGame = useCallback(
    (game, successCallback, failCallback) => {
      const { platform, h5_code, code, id } = game
      const isMobile = hasMobile()
      const params = {
        platform,
        code: isMobile ? h5_code : code,
        device: isMobile ? 'h5' : 'pc',
        currency: currencyRef.current,
        extra: { back_url: window.location.href, dm: window.location.href }
      }
      dispatch(fetchGamingUrl(params))
        .then(res => {
          // window._open(res.data.url)
          dispatch(openIframeLaunchGame(res.data))
          successCallback && successCallback(res.data)
          if (platform === 'PG' && id) {
            const recentList = getLocalCache('RECENT_LIST') || []
            setLocalCache(
              'RECENT_LIST',
              [id, ...recentList?.filter(s => s !== id)].slice(0, 21)
            )
          }
        })
        .catch(error => {
          error && Toast.fail(error.message, 3)
          failCallback && failCallback(error)
        })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [dispatch, currency]
  )
  //彩票游戏
  const startHashLotteryGame = useCallback(
    (game, successCallback, failCallback) => {
      const { tab } = game
      navigate(`/hashLottery?tab=${tab}`)
      successCallback && successCallback()
    },
    []
  )

  //哈希游戏
  const startHashGame = useCallback((game, successCallback, failCallback) => {
    const { tab } = game
    navigate(`/hashGame?tab=${tab}`)
    successCallback && successCallback()
  }, [])

  const { user_bet_disabled } = useSelector(state => state.hash)
  const enterGame = useCallback(
    (game, successCallback, failCallback) => {
      // 定义继续执行游戏启动的函数
      const continueStartGame = () => {
        const {
          isApiGame,
          isHashLottery,
          isHashGame,
          isMultiplayerGame /*,amount_min*/
        } = game
        if (isAuthenticated && is_dangerous)
          return handleOpenBindingAddress({ entrance: 'dangerous' })
        if (isHashGame) {
          if (user_bet_disabled && !isAuthenticated) return startLogin()
          return startHashGame(game)
        }
        if (!isAuthenticated) return startLogin()
        if (isHashLottery)
          return startHashLotteryGame(game, successCallback, failCallback)

        if (isApiGame && isMultiplayerGame) {
          if (![0, 4].includes(Number(currencyRef.current))) {
            dispatch(
              setShowModal({
                type: 'exchangeUsdtModal',
                extra: { game }
              })
            )
            return
          }
          startThirdGame(game, successCallback, failCallback)
          return
        }
        startThirdGame(game, successCallback, failCallback)
      }

      // 检查拦截器，如果被拦截，传递继续执行的回调
      const isIntercept = enterGameInterceptor(game, continueStartGame)
      if (isIntercept) return // 被拦截，等待用户确认后会执行 continueStartGame

      // 未被拦截，直接执行
      continueStartGame()
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      startHashGame,
      isAuthenticated,
      is_dangerous,
      dispatch,
      startHashLotteryGame,
      balance,
      currency,
      user_bet_disabled,
      enterGameInterceptor
    ]
  )
  return {
    enterGame,
    startThirdGame
  }
}
export default useEnterGame

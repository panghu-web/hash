import { useEffect, useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchGames,
  fetchSiteInfo,
  fetchHashBots,
  fetchExchangeRate,
  fetchOutSitekfInfo
  // fetchSecurityQuestions
} from 'slices/hash'
import { fetchLotteryGamesRules, fetchLotteryGames } from 'slices/lottery'
import {
  fetchGamingGames,
  fetchTransferIn,
  fetchThirdGameHallMaintain,
  fetchThirdGames,
  setAGIN,
  setDBSport,
  setDTSGames
} from 'slices/games'
// import { Toast } from 'antd-mobile'
import { getChannels } from 'slices/channel'
import { fetchRealtimeRate } from 'slices/agent'
import { fetchMySecurityQuestion, profile } from 'slices/user'
import { hasMobile } from 'utils'
import { useDiscount } from 'hooks/useDiscount'

const Fetch = () => {
  const isMobile = hasMobile()
  const dispatch = useDispatch()
  const { token, isAuthenticated, two_factor_auth = {} } = useSelector(
    state => state.user
  )
  useDiscount()

  const { enabled_security } = two_factor_auth || {}
  const fetchAG = useCallback(async () => {
    try {
      const res = await dispatch(
        fetchThirdGames({
          filters: {
            is_hall: true,
            ...(isMobile ? { h5_enable: true } : { enabled: true }),
            platform: 'AGIN'
          }
        })
      )
      const _AGIN = res.data?.find(s => s.platform === 'AGIN')
      _AGIN
        ? dispatch(
            setAGIN({
              ..._AGIN,
              game_name: 'AGIN',
              typeKey: 'AGIN'
            })
          )
        : dispatch(setAGIN(null))
    } catch (error) {
    } finally {
    }
  }, [dispatch, isMobile])
  useEffect(() => {
    fetchAG()
  }, [fetchAG])
  const fetchDBSport = useCallback(async () => {
    try {
      const res = await dispatch(
        fetchThirdGames({
          filters: {
            is_hall: true,
            ...(isMobile ? { h5_enable: true } : { enabled: true }),
            platform: 'DBSport'
          }
        })
      )
      const _DBSport = res.data?.find(s => s.platform === 'DBSport')
      _DBSport
        ? dispatch(
            setDBSport({
              ..._DBSport,
              game_name: 'DBSport',
              typeKey: 'DBSport'
            })
          )
        : dispatch(setDBSport(null))
    } catch (error) {
    } finally {
    }
  }, [dispatch, isMobile])
  useEffect(() => {
    fetchDBSport()
  }, [fetchDBSport])
  const fetchDTS = useCallback(async () => {
    try {
      const res = await dispatch(
        fetchThirdGames({
          filters: {
            ...(isMobile ? { h5_enable: true } : { enabled: true }),
            platform: 'DTS'
          }
        })
      )
      dispatch(setDTSGames(res.data))
    } catch (error) {
    } finally {
    }
  }, [dispatch, isMobile])
  useEffect(() => {
    fetchDTS()
  }, [fetchDTS])

  useEffect(() => {
    dispatch(fetchSiteInfo()).catch(error => {
      // error && Toast.fail(error.message, 1.5)
      console.warn(error.message)
    })
    dispatch(fetchHashBots()).catch(error => {
      // error && Toast.fail(error.message, 1.5)
      console.warn(error.message)
    })
    dispatch(fetchGamingGames()).catch(error => {
      // error && Toast.fail(error.message, 1.5)
      console.warn(error.message)
    })
    dispatch(fetchLotteryGames()).catch(error => {
      // error && Toast.fail(error.message, 1.5)
      console.warn(error.message)
    })
    dispatch(fetchLotteryGamesRules()).catch(error => {
      // error && Toast.fail(error.message, 1.5)
      console.warn(error.message)
    })
    dispatch(fetchThirdGameHallMaintain()).catch(error => {
      // error && Toast.fail(error.message, 1.5)
      console.warn(error.message)
    })
  }, [dispatch])
  useEffect(() => {
    dispatch(fetchExchangeRate()).catch(console.warn)
  }, [dispatch])
  useEffect(() => {
    dispatch(fetchOutSitekfInfo(isAuthenticated)).catch(console.warn)
  }, [dispatch, isAuthenticated])
  useEffect(() => {
    // 奖池余额
    if (!isAuthenticated || !token) {
      dispatch(fetchGames()).catch(error => {
        // error && Toast.fail(error.message, 1.5)
        console.warn(error.message)
      })
      return
    }
    setTimeout(() => {
      dispatch(fetchTransferIn()).catch(error => {
        // error && Toast.fail(error.message, 1.5)
        console.warn(error.message)
      })
    }, 1000)
    dispatch(getChannels()).catch(error => {
      // error && Toast.fail(error.message, 1.5)
      console.warn(error.message)
    })
    dispatch(fetchRealtimeRate())
      .catch(error => {
        // error && Toast.fail(error.message, 1.5)
        console.warn(error.message)
      })
      .finally(() => {
        setTimeout(() => {
          dispatch(fetchGames()).catch(error => {
            // error && Toast.fail(error.message, 1.5)
            console.warn(error.message)
          })
        }, 0)
      })
    enabled_security && dispatch(fetchMySecurityQuestion()).catch(console.warn)
    dispatch(profile()).catch(error => {
      // error && Toast.fail(error.message, 1.5)
      console.warn(error.message)
    })
  }, [dispatch, enabled_security, isAuthenticated, token])
  return null
}
export default Fetch

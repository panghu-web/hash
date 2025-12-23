import { useEffect, useState, useContext, useMemo, useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { profile } from 'slices/user'
import {
  fetchLotteryLogs,
  fetchLotteryLog101s,
  fetchLotteryLog25s,
  fetchLotteryLog05s,
  fetchLotteryLog1s,
  fetchLotteryLog3s,
  fetchLotteryLog5s,
  fetchLotteryLog05s03s,
  fetchLotteryLog1s03s,
  fetchLotteryLog3s03s,
  fetchLotteryLog5s03s,
  fetchLotteryLog2403s,
  fetchEthBlockLogs,
  fetchEthLotteryLogs,
  fetchEthLotteryLog3s,
  fetchEthLotteryLog5s,
  fetchBscLotteryLogs,
  fetchBscLotteryLog3s,
  fetchBscLotteryLog5s,
  fetchTwLotteryLog5s,
  fetchFc3dLotteryLogs,
  fetchPl35LotteryLogs,
  fetchFcpl3dLotteryLogs
} from 'slices/hash'
import WsContext from 'helpers/WsContext'
import useSoundEffects from 'hooks/useSoundEffects'
import { setShowModal } from 'slices/ui'

const actionMap = {
  //时时彩
  hxjsc: fetchLotteryLog05s,
  hxyfc: fetchLotteryLog1s,
  hxsfc: fetchLotteryLog3s,
  hxwfc: fetchLotteryLog5s,

  hxjsc03s: fetchLotteryLog05s03s,
  hxyfc03s: fetchLotteryLog1s03s,
  hxsfc03s: fetchLotteryLog3s03s,
  hxwfc03s: fetchLotteryLog5s03s,

  ethjsc: fetchEthBlockLogs,
  newethffc: fetchEthLotteryLogs,
  ethyfc: fetchEthLotteryLogs,
  ethsfc: fetchEthLotteryLog3s,
  ethwfc: fetchEthLotteryLog5s,

  bscyfc: fetchBscLotteryLogs,
  bscsfc: fetchBscLotteryLog3s,
  bscwfc: fetchBscLotteryLog5s,

  twwfc: fetchTwLotteryLog5s,
  plsw: fetchPl35LotteryLogs,

  //11选五
  tronsyxw: fetchLotteryLog1s03s,
  tronsfsyxw: fetchLotteryLog3s03s,
  tronwfsyxw: fetchLotteryLog5s03s,

  ethsyxw: fetchEthLotteryLogs,
  ethsfsyxw: fetchEthLotteryLog3s,
  ethwfsyxw: fetchEthLotteryLog5s,

  bscsyxw: fetchBscLotteryLogs,
  bscsfsyxw: fetchBscLotteryLog3s,
  bscwfsyxw: fetchBscLotteryLog5s,

  twpk10: fetchTwLotteryLog5s,

  //PK10
  tronjssc: fetchLotteryLog05s03s,
  ethjssc: fetchEthLotteryLogs,
  ethwfsc: fetchEthLotteryLog5s,
  bscjsft: fetchBscLotteryLogs,
  bscwfft: fetchBscLotteryLog5s,

  //快三
  tronjsks: fetchLotteryLog05s03s,
  tronyfks: fetchLotteryLog1s03s,
  tronsfks: fetchLotteryLog3s03s,
  tronwfks: fetchLotteryLog5s03s,

  ethks: fetchEthLotteryLogs,
  ethsfks: fetchEthLotteryLog3s,
  ethwfks: fetchEthLotteryLog5s,

  bscyfks: fetchBscLotteryLogs,
  bscsfks: fetchBscLotteryLog3s,
  bscwfks: fetchBscLotteryLog5s,

  //PC28,
  tw28: fetchTwLotteryLog5s,

  //3D
  fcsd: fetchFc3dLotteryLogs,
  fcplsd: fetchFcpl3dLotteryLogs,

  //快速彩
  bcsmc: fetchLotteryLogs,
  bclmc: fetchLotteryLog101s,
  bcswmc: fetchLotteryLog25s,

  //六合彩
  bcyflhc: fetchLotteryLog1s03s,
  bcsflhc: fetchLotteryLog3s03s,
  bcwflhc: fetchLotteryLog5s03s,
  bclhc: fetchLotteryLog2403s
}

export default ({ data, recordTotal }) => {
  const { message, leave } = useContext(WsContext)
  const { playSound } = useSoundEffects()
  const dispatch = useDispatch()
  const { type, blockField } = data
  const action = useMemo(() => actionMap[type], [type])
  const [updateCount, setUpdateCount] = useState(1)
  const [lotteryDrawData, setLotteryDrawData] = useState([])
  const limit = useMemo(() => recordTotal, [recordTotal])
  const initFetch = useCallback(async () => {
    if (!action) {
      console.log('no useHashLotteryDrawData')
      setLotteryDrawData([])
      setUpdateCount(1)
      return
    }
    dispatch(
      action({
        page: 1,
        limit
      })
    )
      .then(res => {
        setLotteryDrawData(
          res.data?.map(s => ({
            ...s,
            ...(s.periods ? {} : { periods: `${s.block_num}` })
          }))
        )
      })
      .catch(console.warn)
      .finally(() => {})
  }, [dispatch, action, limit])
  useEffect(() => {
    initFetch()
  }, [initFetch, leave])

  useEffect(() => {
    const _issue_number = message[blockField]
    if (
      [
        'lottery_v2_broadcast',
        'bsc_lottery_v2_broadcast',
        'eth_lottery_v2_broadcast',
        'tw_lottery_v2_broadcast',
        'fc3d_lottery_v2_broadcast',
        'pl35_lottery_v2_broadcast',
        'fc_pl3d_lottery_v2_broadcast'
      ].includes(message.type) &&
      _issue_number &&
      (typeof _issue_number === 'object' ||
        (['bcsmc'].includes(type) &&
          ['lottery_v2_broadcast'].includes(message.type)))
    ) {
      const issue_number =
        typeof _issue_number === 'object'
          ? _issue_number
          : {
              next_periods: `${Number(message.block_num) + 1}`,
              periods: `${message.block_num}`
            }
      setLotteryDrawData(old => [
        { ...message, ...(issue_number || {}) },
        ...(old?.slice(0, old.length - 1) || [])
      ])
      setUpdateCount(r => r + 1)
    } else if (message.type === 'web_bet.combo_net_amount') {
      dispatch(profile()).catch(console.warn)
      if (Number(message?.net_amount) > 0) {
        playSound('ld')
        // Toast.info(<LotteryDraw item={message} />, 4)
        dispatch(
          setShowModal({
            type: 'HashLotteryDraw',
            extra: {
              item: message,
              duration: 4000
            }
          })
        )
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, message])
  return {
    lotteryDrawData,
    updateCount
  }
}

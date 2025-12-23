import { useEffect, useState, useContext } from 'react'
import { useDispatch } from 'react-redux'
import { fetchBillNo } from 'slices/hash'
import WsContext from 'helpers/WsContext'
import useSoundEffects from 'hooks/useSoundEffects'
import { LOTTERY_LIST } from 'enum'
import { profile } from 'slices/user'

const useRealData = ({
  leave,
  pageState,
  onLotteryDraw = () => {},
  onNotLotteryDraw = () => {},
  onManualBetLotteryDraw = () => {},
  onComboNetAmount = () => {}
}) => {
  const { message: data } = useContext(WsContext)
  const dispatch = useDispatch()
  const [visible1, setVisible1] = useState(false) //检测弹窗
  const [visible2, setVisible2] = useState(false) //开奖提示弹窗
  const [updateCount, setUpdateCount] = useState(1)
  const [billNoData, setBillNoData] = useState({})
  const [gameName, setGameName] = useState('')
  const [newResult, setNewResult] = useState(false)
  const [lotteryDrawList, setLotteryDrawList] = useState([])
  const { type, blockField, blockSpace, isFusionModel } = pageState
  const isLottery = LOTTERY_LIST.includes(type)
  const isNewLottery = isFusionModel // 6/9/15/30秒新游戏（融合游戏）
  const { playSound } = useSoundEffects()
  useEffect(() => {
    setLotteryDrawList([])
  }, [leave])
  useEffect(() => {
    if (data.type === 'new_bet') {
      //转账投注新下注提示
      setBillNoData(data)
      const DetectTime = JSON.parse(localStorage.getItem('DetectTime'))
      if (!DetectTime || Date.now() - DetectTime > 24 * 60 * 60 * 1000) {
        setVisible1(true)
      }
    } else if (data.type === 'settled') {
      //转账投注新开奖提示
      setGameName(data.game_name)
      dispatch(fetchBillNo(data.bill_no))
        .then(res => {
          setBillNoData(res)
        })
        .catch(console.warn)
        .finally(() => {
          const LotteryTipsTime = JSON.parse(
            localStorage.getItem('LotteryTipsTime')
          )
          if (
            !LotteryTipsTime ||
            Date.now() - LotteryTipsTime > 24 * 60 * 60 * 1000
          ) {
            setVisible2(true)
          }
          setUpdateCount && setUpdateCount(r => r + 1)
        })
    } else if (data.type === 'no_auto') {
      //手动投注开奖
      // onManualBetLotteryDraw && onManualBetLotteryDraw(data)
      // dispatch(profile()).catch(console.warn)
      // setUpdateCount && setUpdateCount(r => r + 1)
    } else if (data.type === 'lottery_v2_broadcast' && !isLottery && !isNewLottery) {
      onNotLotteryDraw(data)
    } else if (data.type === 'lottery_v2_broadcast' && isLottery && data[blockField]) {
      onLotteryDraw({
        ...data,
        ...data[blockField],
      })
    } else if (data.type === 'lottery_v2_broadcast' && isNewLottery) {
      // 6/9/15/30秒新游戏：只在开奖区块时更新
      const blockNum = Number(data.block_num)
      if (blockNum && blockSpace && blockNum % blockSpace === 0) {
        onLotteryDraw(data)
      }
    } else if (data.type === 'web_bet.combo_net_amount') {
      onComboNetAmount && onComboNetAmount(data)
      setLotteryDrawList(old => [...old, data])
      setUpdateCount && setUpdateCount(r => r + 1)
      dispatch(profile()).catch(console.warn)
      if (Number(data?.net_amount) > 0) playSound('ld')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, data, type])
  return {
    newResult,
    setNewResult,
    gameName,
    setGameName,
    billNoData,
    setBillNoData,
    updateCount,
    setUpdateCount,
    visible1,
    visible2,
    setVisible1,
    setVisible2,
    lotteryDrawList,
    setLotteryDrawList
  }
}
export default useRealData

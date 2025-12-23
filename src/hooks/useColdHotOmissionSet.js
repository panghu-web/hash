import { useEffect, useState, useMemo, useCallback, useContext } from 'react'
import {
  /*************** 时时彩 *******************/
  //波场链
  fetchLotteryLog05sColdHot,
  fetchLotteryLog1sColdHot,
  fetchLotteryLog3sColdHot,
  fetchLotteryLog5sColdHot,
  fetchLotteryLog05sOmission,
  fetchLotteryLog1sOmission,
  fetchLotteryLog3sOmission,
  fetchLotteryLog5sOmission,

  //03波场链
  fetchLotteryLog05s03sColdHot,
  fetchLotteryLog1s03sColdHot,
  fetchLotteryLog3s03sColdHot,
  fetchLotteryLog5s03sColdHot,
  fetchLotteryLog05s03sOmission,
  fetchLotteryLog1s03sOmission,
  fetchLotteryLog3s03sOmission,
  fetchLotteryLog5s03sOmission,

  //以太坊链
  fetchEthLotteryLogsColdHot,
  fetchEthLotteryLog1sColdHot,
  fetchEthLotteryLog3sColdHot,
  fetchEthLotteryLog5sColdHot,
  fetchEthLotteryLogsOmission,
  fetchEthLotteryLog1sOmission,
  fetchEthLotteryLog3sOmission,
  fetchEthLotteryLog5sOmission,
  //新以太坊链
  fetchNewEthLotteryLog1sColdHot,
  fetchNewEthLotteryLog1sOmission,
  //币安链
  fetchBscLotteryLog1sColdHot,
  fetchBscLotteryLog3sColdHot,
  fetchBscLotteryLog5sColdHot,
  fetchBscLotteryLog1sOmission,
  fetchBscLotteryLog3sOmission,
  fetchBscLotteryLog5sOmission,

  //台湾彩
  fetchTwLotteryLog5sColdHot,
  fetchTwLotteryLog5sOmission,

  //排列35
  fetchPl35LotteryLogsColdHot,
  fetchPl35LotteryLogsOmission,

  /*************** 十一选五 *******************/
  //波场 11选五
  fetchSyxwLotteryLog1sColdHot,
  fetchSyxwLotteryLog3sColdHot,
  fetchSyxwLotteryLog5sColdHot,
  fetchSyxwLotteryLog1sOmission,
  fetchSyxwLotteryLog3sOmission,
  fetchSyxwLotteryLog5sOmission,

  //以太坊 11选五
  fetchSyxwEthLotteryLog1sColdHot,
  fetchSyxwEthLotteryLog3sColdHot,
  fetchSyxwEthLotteryLog5sColdHot,
  fetchSyxwEthLotteryLog1sOmission,
  fetchSyxwEthLotteryLog3sOmission,
  fetchSyxwEthLotteryLog5sOmission,

  //币安 11选五
  fetchSyxwBscLotteryLog1sColdHot,
  fetchSyxwBscLotteryLog3sColdHot,
  fetchSyxwBscLotteryLog5sColdHot,
  fetchSyxwBscLotteryLog1sOmission,
  fetchSyxwBscLotteryLog3sOmission,
  fetchSyxwBscLotteryLog5sOmission,

  /*************** PK10 *******************/
  //波场PK10
  fetchPK10LotteryLog05sColdHot,
  fetchPK10LotteryLog05sOmission,

  //以太坊PK10
  fetchPK10EthLotteryLog1sColdHot,
  fetchPK10EthLotteryLog5sColdHot,
  fetchPK10EthLotteryLog1sOmission,
  fetchPK10EthLotteryLog5sOmission,

  //币安PK10
  fetchPK10BscLotteryLog1sColdHot,
  fetchPK10BscLotteryLog5sColdHot,
  fetchPK10BscLotteryLog1sOmission,
  fetchPK10BscLotteryLog5sOmission,

  //台湾彩PK10
  fetchPK10TwLotteryLog5sColdHot,
  fetchPK10TwLotteryLog5sOmission,

  /*************** 3D *******************/
  //福彩3D
  fetchFc3dLotteryLogsColdHot,
  fetchFc3dLotteryLogsOmission,
  //福彩排列3D
  fetchFcpl3dLotteryLogsColdHot,
  fetchFcpl3dLotteryLogsOmission,

  /*************** 快速彩 *******************/
  //波场3秒
  fetchLotteryLogsColdHot,
  fetchLotteryLogsOmission,
  //波场6秒
  fetchLotteryLog101sColdHot,
  fetchLotteryLog101sOmission,
  //波场15秒
  fetchLotteryLog125sColdHot,
  fetchLotteryLog125sOmission
} from 'slices/lottery'
import { useDispatch } from 'react-redux'
import WsContext from 'helpers/WsContext'
import { setLocalCache, getLocalCache } from 'utils'

const actionColdHotMap = {
  /*************** 时时彩 *******************/
  //波场链
  hxjsc_ColdHot: fetchLotteryLog05sColdHot,
  hxyfc_ColdHot: fetchLotteryLog1sColdHot,
  hxsfc_ColdHot: fetchLotteryLog3sColdHot,
  hxwfc_ColdHot: fetchLotteryLog5sColdHot,
  //03波场链
  hxjsc03s_ColdHot: fetchLotteryLog05s03sColdHot,
  hxyfc03s_ColdHot: fetchLotteryLog1s03sColdHot,
  hxsfc03s_ColdHot: fetchLotteryLog3s03sColdHot,
  hxwfc03s_ColdHot: fetchLotteryLog5s03sColdHot,
  //以太坊链
  ethjsc_ColdHot: fetchEthLotteryLogsColdHot,
  ethyfc_ColdHot: fetchEthLotteryLog1sColdHot,
  ethsfc_ColdHot: fetchEthLotteryLog3sColdHot,
  ethwfc_ColdHot: fetchEthLotteryLog5sColdHot,
  //新以太坊
  newethffc_ColdHot: fetchNewEthLotteryLog1sColdHot,
  //币安链
  bscyfc_ColdHot: fetchBscLotteryLog1sColdHot,
  bscsfc_ColdHot: fetchBscLotteryLog3sColdHot,
  bscwfc_ColdHot: fetchBscLotteryLog5sColdHot,
  //台湾彩
  twwfc_ColdHot: fetchTwLotteryLog5sColdHot,
  //排列35
  plsw_ColdHot: fetchPl35LotteryLogsColdHot,

  /*************** 十一选五 *******************/
  //波场链
  tronsyxw_ColdHot: fetchSyxwLotteryLog1sColdHot,
  tronsfsyxw_ColdHot: fetchSyxwLotteryLog3sColdHot,
  tronwfsyxw_ColdHot: fetchSyxwLotteryLog5sColdHot,
  //以太坊
  ethsyxw_ColdHot: fetchSyxwEthLotteryLog1sColdHot,
  ethsfsyxw_ColdHot: fetchSyxwEthLotteryLog3sColdHot,
  ethwfsyxw_ColdHot: fetchSyxwEthLotteryLog5sColdHot,
  //币安链
  bscsyxw_ColdHot: fetchSyxwBscLotteryLog1sColdHot,
  bscsfsyxw_ColdHot: fetchSyxwBscLotteryLog3sColdHot,
  bscwfsyxw_ColdHot: fetchSyxwBscLotteryLog5sColdHot,

  /*************** PK10 *******************/
  //波场链
  tronjssc_ColdHot: fetchPK10LotteryLog05sColdHot,

  //以太坊
  ethjssc_ColdHot: fetchPK10EthLotteryLog1sColdHot,
  ethwfsc_ColdHot: fetchPK10EthLotteryLog5sColdHot,
  //币安链
  bscjsft_ColdHot: fetchPK10BscLotteryLog1sColdHot,
  bscwfft_ColdHot: fetchPK10BscLotteryLog5sColdHot,
  //台湾彩
  twpk10_ColdHot: fetchPK10TwLotteryLog5sColdHot,
  /*************** 3D *******************/
  //福彩3D
  fcsd_ColdHot: fetchFc3dLotteryLogsColdHot,
  //福彩排列3D
  fcplsd_ColdHot: fetchFcpl3dLotteryLogsColdHot,

  /*************** 快速彩 *******************/
  bcsmc_ColdHot: fetchLotteryLogsColdHot,
  bclmc_ColdHot: fetchLotteryLog101sColdHot,
  bcswmc_ColdHot: fetchLotteryLog125sColdHot
}

const actionOmissionMap = {
  /*************** 时时彩 *******************/
  //波场链
  hxjsc_Omission: fetchLotteryLog05sOmission,
  hxyfc_Omission: fetchLotteryLog1sOmission,
  hxsfc_Omission: fetchLotteryLog3sOmission,
  hxwfc_Omission: fetchLotteryLog5sOmission,
  //03波场链
  hxjsc03s_Omission: fetchLotteryLog05s03sOmission,
  hxyfc03s_Omission: fetchLotteryLog1s03sOmission,
  hxsfc03s_Omission: fetchLotteryLog3s03sOmission,
  hxwfc03s_Omission: fetchLotteryLog5s03sOmission,
  //以太坊链
  ethjsc_Omission: fetchEthLotteryLogsOmission,
  ethyfc_Omission: fetchEthLotteryLog1sOmission,
  ethsfc_Omission: fetchEthLotteryLog3sOmission,
  ethwfc_Omission: fetchEthLotteryLog5sOmission,
  //新以太坊
  newethffc_Omission: fetchNewEthLotteryLog1sOmission,
  //币安链
  bscyfc_Omission: fetchBscLotteryLog1sOmission,
  bscsfc_Omission: fetchBscLotteryLog3sOmission,
  bscwfc_Omission: fetchBscLotteryLog5sOmission,
  //台湾彩
  twwfc_Omission: fetchTwLotteryLog5sOmission,
  //排列35
  plsw_Omission: fetchPl35LotteryLogsOmission,

  /*************** 十一选五 *******************/
  //波场链
  tronsyxw_Omission: fetchSyxwLotteryLog1sOmission,
  tronsfsyxw_Omission: fetchSyxwLotteryLog3sOmission,
  tronwfsyxw_Omission: fetchSyxwLotteryLog5sOmission,
  //以太坊
  ethsyxw_Omission: fetchSyxwEthLotteryLog1sOmission,
  ethsfsyxw_Omission: fetchSyxwEthLotteryLog3sOmission,
  ethwfsyxw_Omission: fetchSyxwEthLotteryLog5sOmission,
  //币安链
  bscsyxw_Omission: fetchSyxwBscLotteryLog1sOmission,
  bscsfsyxw_Omission: fetchSyxwBscLotteryLog3sOmission,
  bscwfsyxw_Omission: fetchSyxwBscLotteryLog5sOmission,

  /*************** PK10 *******************/
  //波场链
  tronjssc_Omission: fetchPK10LotteryLog05sOmission,

  //以太坊
  ethjssc_Omission: fetchPK10EthLotteryLog1sOmission,
  ethwfsc_Omission: fetchPK10EthLotteryLog5sOmission,
  //币安链
  bscjsft_Omission: fetchPK10BscLotteryLog1sOmission,
  bscwfft_Omission: fetchPK10BscLotteryLog5sOmission,

  //台湾彩
  twpk10_Omission: fetchPK10TwLotteryLog5sOmission,
  /*************** 3D *******************/
  //福彩3D
  fcsd_Omission: fetchFc3dLotteryLogsOmission,
  //福彩排列3D
  fcplsd_Omission: fetchFcpl3dLotteryLogsOmission,

  /*************** 快速彩 *******************/
  bcsmc_Omission: fetchLotteryLogsOmission,
  bclmc_Omission: fetchLotteryLog101sOmission,
  bcswmc_Omission: fetchLotteryLog125sOmission
}

const coldHot_STORE_KEY = 'ColdHotSet'

const omission_STORE_KEY = 'OmissionSet'

const limitList = [30, 50, 100]

const omissionTypeList = [
  {
    label: '当前遗留',
    o_type: 'cur'
  },
  {
    label: '最大遗留',
    o_type: 'max'
  }
]

const useColdHotOmissionSet = ({ updateCount, data }) => {
  const { leave } = useContext(WsContext)
  //冷热
  const [coldHotData, setColdHotData] = useState(null)
  const [coldHotOption, setColdHotOption] = useState(
    getLocalCache(coldHot_STORE_KEY) || {
      type: 'CloseColdHot',
      limit: limitList[0]
    }
  )
  const [limitTab, setLimitTab] = useState(coldHotOption.limit)
  const handleSaveColdHotOption = t => {
    const _option = {
      type: t,
      limit: limitTab
    }
    setColdHotOption(_option)
    setLocalCache(coldHot_STORE_KEY, _option)
  }
  const actionColdHot = useMemo(
    () => actionColdHotMap[`${data.type}_${coldHotOption.type}`] || null,
    [data.type, coldHotOption.type]
  )
  const coldHotPrams = useMemo(() => {
    if (coldHotOption.type === 'ColdHot') {
      return {
        limit: coldHotOption.limit
      }
    }
    return {}
  }, [coldHotOption])
  const dispatch = useDispatch()
  const fetchColdHotData = useCallback(() => {
    if (!actionColdHot) {
      console.log('no fetchColdHotData')
    }
    actionColdHot &&
      dispatch(actionColdHot(coldHotPrams))
        .then(res => setColdHotData(res.data))
        .catch(console.warn)
  }, [dispatch, actionColdHot, coldHotPrams])
  useEffect(() => {
    fetchColdHotData()
  }, [fetchColdHotData, updateCount, leave])

  //遗留
  const [omissionData, setOmissionData] = useState(null)
  const [omissionOption, setOmissionOption] = useState(
    getLocalCache(omission_STORE_KEY) || {
      type: 'CloseOmission',
      limit: 100,
      o_type: omissionTypeList[0].o_type
    }
  )
  const [omissionType, setOmissionType] = useState(omissionOption.o_type)
  const handleSaveOmissionOption = t => {
    const _option = {
      type: t,
      o_type: omissionType
    }
    setOmissionOption(_option)
    setLocalCache(omission_STORE_KEY, _option)
  }
  const actionOmission = useMemo(
    () => actionOmissionMap[`${data.type}_${omissionOption.type}`] || null,
    [data.type, omissionOption.type]
  )
  const OmissionPrams = useMemo(() => {
    if (omissionOption.type === 'CloseOmission') {
      return {}
    }
    if (omissionOption.type === 'ColdHot') {
      return {
        limit: omissionOption.limit
      }
    }
    return { ...(omissionOption?.o_type === 'max' ? { o_type: 'max' } : {}) }
  }, [omissionOption])

  const fetchOmissionData = useCallback(() => {
    if (!actionOmission) {
      console.log('no fetchOmissionData')
    }
    actionOmission &&
      dispatch(actionOmission(OmissionPrams))
        .then(res => setOmissionData(res.data))
        .catch(console.warn)
  }, [dispatch, actionOmission, OmissionPrams])
  useEffect(() => {
    fetchOmissionData()
  }, [fetchOmissionData, updateCount, leave])

  useEffect(() => {
    setColdHotData(null)
    setOmissionData(null)
  }, [data.type])

  return {
    coldHotData: coldHotOption.type === 'CloseColdHot' ? null : coldHotData,
    coldHotOption,
    handleSaveColdHotOption,
    omissionData: omissionOption.type === 'CloseOmission' ? null : omissionData,
    omissionOption,
    handleSaveOmissionOption,
    limitList,
    limitTab,
    setLimitTab,
    omissionTypeList,
    omissionType,
    setOmissionType
  }
}

export default useColdHotOmissionSet

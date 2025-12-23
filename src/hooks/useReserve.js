import { useCallback, useEffect, useMemo } from 'react'
import { Toast } from 'antd-mobile'
import { useDispatch, useSelector } from 'react-redux'
import useInterval from 'hooks/useInterval'
import { fetchTransBalance } from 'slices/tron'
import CONFIG from 'config'

const data = [
  {
    title: '奖金池',
    address: CONFIG.prize_pool_address,
    tips: '备付金低于200,000 USDT时，奖金池金额将自动转入备付金'
  },
  {
    title: '备付金1',
    address: CONFIG.reserve_address,
    tips: '派彩地址低于50,000时，备付金将自动转入派彩地址'
  },
  {
    title: '备付金2',
    address: CONFIG.reserve_address2,
    tips: '派彩地址低于50,000时，备付金将自动转入派彩地址'
  },
  {
    title: '派彩地址1',
    address: CONFIG.payout_address,
    tips: '',
    outTotal: 0,
    hasOut: true
  },
  {
    title: '派彩地址2',
    address: CONFIG.small_payout_address,
    tips: '',
    outTotal: 0,
    hasOut: true
  },
  {
    title: '其他地址1',
    address: CONFIG.other1,
    tips: '',
    outTotal: 0,
    hasOut: true,
    isOther: true
  },
  {
    title: '其他地址2',
    address: CONFIG.other2,
    tips: '',
    outTotal: 0,
    hasOut: true,
    isOther: true
  },
  {
    title: '其他地址3',
    address: CONFIG.other3,
    tips: '',
    outTotal: 0,
    hasOut: true,
    isOther: true
  }
]
const useReserve = () => {
  const { transBalance } = useSelector(state => state.tron)
  const dispatch = useDispatch()
  const address_balance = useMemo(
    () => data.map(s => s.address)?.join(',') || '',
    []
  )
  const address_transactions = useMemo(
    () =>
      data
        .filter(s => s.hasOut)
        .map(s => s.address)
        ?.join(',') || '',
    []
  )
  const fetchData = useCallback(() => {
    dispatch(fetchTransBalance({
      address_balance,address_transactions
    })).catch(error => {
      Toast.fail(error.message || '错误', 3)
    })
  }, [dispatch, address_balance,address_transactions])
  useEffect(()=>{
    fetchData()
  },[fetchData])
  useInterval(fetchData, 100 * 1000)
  //总金额
  const total = useMemo(
    () => ({
          balance: transBalance?.balance?.balance_trc20 || 0,
          trx_balance: transBalance?.balance?.balance_trx || 0,
        }),
    [transBalance]
  )
  //带金额的所有地址和出款次数
  const _data = useMemo(
    () =>
      data.map((d, i) => {
        const o = transBalance?.balance?.[d?.address]
        return {
          ...d,
          data: {
            balance: o?.trc20 || 0,
            trx_balance: o?.trx || 0,
          },
          outTotal:transBalance?.transactions?.[d?.address] || 0
        }
      }),
    [ transBalance]
  )
  //其他地址
  const othersData = useMemo(() => _data?.filter(s => s.isOther), [_data])
  //其他地址统计
  const othersTotal = useMemo(
    () =>
      othersData?.reduce(
        (pre, cur) => {
          return {
            balance:
              Number(pre?.balance || 0) + Number(cur?.data?.balance || 0),
            trx_balance:
              Number(pre?.trx_balance || 0) +
              Number(cur?.data?.trx_balance || 0),
            outTotal: Number(pre?.outTotal || 0) + Number(cur?.outTotal || 0),
            outTotalBalance:
              Number(pre?.outTotalBalance || 0) + Number(cur?.outBalance || 0),
            outTotalTrxBalance:
              Number(pre?.outTotalTrxBalance || 0) +
              Number(cur?.outTrxBalance || 0)
          }
        },
        {
          balance: 0,
          trx_balance: 0,
          outTotal: 0,
          outTotalBalance: 0,
          outTotalTrxBalance: 0
        }
      ),
    [othersData]
  )
  const groupData = useMemo(
    () => [
      ..._data?.filter(s => !s.isOther),
      {
        title: '其他地址',
        tips: '',
        isOther: true,
        data: {
          balance: othersTotal?.balance || 0,
          trx_balance: othersTotal?.trx_balance || 0
        },
        outTotal: othersTotal?.outTotal || 0,
        outTotalBalance: othersTotal?.outTotalBalance || 0,
        outTotalTrxBalance: othersTotal?.outTotalTrxBalance || 0,
        list: othersData
      }
    ],
    [_data, othersData, othersTotal]
  )
  return {
    outTotal: transBalance?.transactions?.total || 0,
    total,
    data: _data,
    groupData
  }
}
export default useReserve

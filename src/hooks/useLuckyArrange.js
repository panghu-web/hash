import { useState, useEffect, useCallback, useContext } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from '@reach/router'
import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import duration from 'dayjs/plugin/duration'
import { getPl35LotteryLogsActivity, getRechargesCount } from 'slices/discount'
import WsContext from 'helpers/WsContext'
import { setLocalCache, removeLocalCache } from 'utils'
import useModal from 'hooks/useModal';

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(duration)

const tz = 'Asia/Shanghai'

export default () => {
    const dispatch = useDispatch()
    const location = useLocation()
    const { handleOpenModal } = useModal();
    const { message } = useContext(WsContext)
    const [winningData, setWinningData] = useState(null) // 开奖消息
    const [isExpired, setIsExpired] = useState(false) // 奖票是否发放完
    const statusMap = {
        'pending': '待开奖',
        'settled': '已开奖'
    }
    // const [lotteryActivityLogs, setLotteryActivityLogs] = useState([])
    /**
     * 获取充值时间区间（北京时间 09:10 ~ 次日 09:10）
     * @returns {{ start: string, end: string }}
     */
    const getRechargeDrRange = () => {
        // 今天的 09:10
        const startOfToday = dayjs().tz(tz).hour(21).minute(10).second(0).millisecond(0)

        // 如果当前时间小于今天 09:10，就取昨天 09:10 为开始
        const start = dayjs().tz(tz).isBefore(startOfToday)
            ? startOfToday.subtract(1, 'day')
            : startOfToday

        // 结束时间 = 开始时间 + 1 天
        const end = start.add(1, 'day')

        return {
            start: start.format('YYYY-MM-DD HH:mm:ss'),
            end: end.format('YYYY-MM-DD HH:mm:ss')
        }
    }

    const getPlActivityLogs = useCallback(async (params) => {
        try {
            const res = await dispatch(getPl35LotteryLogsActivity(params))
            if (res?.data) {
                return res?.data || []
            }
            return []
        } catch (error) { return []}
        
        },[dispatch])

     const getPlActivityLogs2 = useCallback(async (params) => {
        try {
            const res = await dispatch(getPl35LotteryLogsActivity(params))
            if (res?.data) {
                return res
            }
            return {}
        } catch (error) { return {}}
        
        },[dispatch])

    const getPlActivityRechargesCount = useCallback(async () => {
        try {
            const {start, end } = getRechargeDrRange()
            const res = await dispatch(getRechargesCount({ filters: {recharge_dr: `${start}~${end}`} }))
            if (res?.data) {
                return res?.data.total_c
            }
            return []
        } catch (error) { return 0}
        
        },[dispatch])

    useEffect(() => {
        if (message?.type === 'pl35_active_settled') {
            setWinningData(message)
        }
        if (message?.type === 'pl35_active_done') {
            if (location?.pathname === '/discount/detail' && location?.state?.current?.name === '幸运排列5') {
                setTimeout(() => {
                    handleOpenModal('ConfirmDialog', {
                        okText: '我知道了',
                        content: '本期奖票已经派发完毕，请您耐心等待开奖，预祝您中大奖！',
                        closeOnAction: false,
                        onConfirm: () => {
                            removeLocalCache('pl35_active_done')
                        }
                    })
                }, 1000)
            } else {
                setLocalCache('pl35_active_done', 'done')
            }
            
        }
        
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [message])
    
    return { statusMap, winningData, setWinningData, isExpired, setIsExpired, getPlActivityLogs, getPlActivityLogs2, getPlActivityRechargesCount }
}

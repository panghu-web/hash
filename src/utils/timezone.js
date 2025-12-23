import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import duration from 'dayjs/plugin/duration'

dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(duration)

export const dayjsWithUTC = date => dayjs(date).utc()
export const dayjsWithTZ = date => dayjs(date).tz('Asia/Shanghai')

export const formatDate = s => dayjs(s).format('YYYY-MM-DD')

export const formatTime = (s, format) => dayjs(s).format(format)

export const formatDateTime = s => dayjs(s).format('YYYY-MM-DD HH:mm:ss')

export const formatMatchesTime = s => dayjs(s).format('MM-DD HH:mm:ss')
export const formatMatchesMDTime = s => dayjs(s).format('MM-DD')
export const formatMatchesDHMTime = s => dayjs(s).format('DD号HH:mm')

export const getToday = () =>
  dayjs()
    .startOf('days')
    .subtract(0, 'day')

export const getNow = () => dayjs()
export const formatTimeOfSec = sec => {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0')
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0')
  const s = String(sec % 60).padStart(2, '0')
  return `${h}:${m}:${s}`
}

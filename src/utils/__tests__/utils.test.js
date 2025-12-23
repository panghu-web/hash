import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore'
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter'
import { calculateWeeks } from '../utils'

// Mock Redux Toolkit
jest.mock('@reduxjs/toolkit', () => ({
  createSlice: () => ({
    reducer: jest.fn(),
    actions: {}
  }),
  configureStore: jest.fn()
}))

// Mock store
jest.mock('../../store', () => ({
  __esModule: true,
  default: {
    getState: () => ({
      discount: {
        data: []
      }
    }),
    dispatch: jest.fn()
  }
}))

// Mock CONFIG
jest.mock('../../config', () => ({
  __esModule: true,
  default: {
    iosAppDomain: [],
    androidAppDomain: []
  }
}))

// Mock dayjs
jest.mock('dayjs', () => {
  const mockDayjs = jest.requireActual('dayjs')
  mockDayjs.tz = jest.fn(date => mockDayjs(date))
  return mockDayjs
})

// 配置 dayjs
dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.extend(isSameOrBefore)
dayjs.extend(isSameOrAfter)
dayjs.tz.setDefault('Asia/Shanghai')

// 辅助函数：统一打印
let logs = []

beforeEach(() => {
  logs = []
})

afterEach(() => {
  if (logs.length > 0) {
    console.log(`\n【TestCase: ${expect.getState().currentTestName}】`)
    logs.forEach((log, i) => {
      console.log(`[Step ${i + 1}]`, log)
    })
  }
})

// 每一步日志记录
const stepLog = (step, msg, data) => {
  console.log(`[Step ${step}]`, msg)
  if (data) {
    console.log(data)
  }
}

describe('周计算测试', () => {
  const testCases = [
    {
      date: dayjs('2025-04-28T00:00:00.000Z').tz('Asia/Shanghai'), // 周一
      expected: {
        currentWeek: {
          weekNumber: 18,
          startDate: '04/28',
          endDate: '05/04',
          status: '进行中'
        },
        previousWeek: {
          weekNumber: 17,
          startDate: '04/21',
          endDate: '04/27',
          status: '已结束'
        },
        nextWeek: {
          weekNumber: 19,
          startDate: '05/05',
          endDate: '05/11',
          status: '未开启'
        }
      }
    },
    {
      date: dayjs('2025-05-06T00:00:00.000Z').tz('Asia/Shanghai'), // 周二
      expected: {
        currentWeek: {
          weekNumber: 19,
          startDate: '05/05',
          endDate: '05/11',
          status: '进行中'
        },
        previousWeek: {
          weekNumber: 18,
          startDate: '04/28',
          endDate: '05/04',
          status: '已结束'
        },
        nextWeek: {
          weekNumber: 20,
          startDate: '05/12',
          endDate: '05/18',
          status: '未开启'
        }
      }
    },
    {
      date: dayjs('2025-05-07T00:00:00.000Z').tz('Asia/Shanghai'), // 周三
      expected: {
        currentWeek: {
          weekNumber: 19,
          startDate: '05/05',
          endDate: '05/11',
          status: '进行中'
        },
        previousWeek: {
          weekNumber: 18,
          startDate: '04/28',
          endDate: '05/04',
          status: '已结束'
        },
        nextWeek: {
          weekNumber: 20,
          startDate: '05/12',
          endDate: '05/18',
          status: '未开启'
        }
      }
    },
    {
      date: dayjs('2025-05-14T00:00:00.000Z').tz('Asia/Shanghai'), // 周三
      expected: {
        currentWeek: {
          weekNumber: 20,
          startDate: '05/12',
          endDate: '05/18',
          status: '进行中'
        },
        previousWeek: {
          weekNumber: 19,
          startDate: '05/05',
          endDate: '05/11',
          status: '已结束'
        },
        nextWeek: {
          weekNumber: 21,
          startDate: '05/19',
          endDate: '05/25',
          status: '未开启'
        }
      }
    }
  ]

  testCases.forEach(({ date, expected }) => {
    test(`测试日期: ${date.format('YYYY-MM-DD')}`, () => {
      // 设置当前时间为测试日期
      const originalDate = Date.now
      Date.now = jest.fn(() => date.valueOf())
      
      const result = calculateWeeks(date)
      
      // 获取当前周
      const currentWeek = result.weeks.find(week => week.isCurrentWeek)
      
      // 获取上一周
      const previousWeek = result.weeks.find(week => week.weekNumber === expected.previousWeek.weekNumber)
      
      // 获取下一周
      const nextWeek = result.weeks.find(week => week.weekNumber === expected.nextWeek.weekNumber)
      
      // 打印周信息
      console.log(`\n【测试日期: ${date.format('YYYY-MM-DD')}】`)
      console.log('上一周:', {
        周数: `第${previousWeek.weekNumber}周`,
        日期范围: `${previousWeek.startDate} - ${previousWeek.endDate}`,
        状态: previousWeek.status
      })
      console.log('当前周:', {
        周数: `第${currentWeek.weekNumber}周`,
        日期范围: `${currentWeek.startDate} - ${currentWeek.endDate}`,
        状态: currentWeek.status
      })
      console.log('下一周:', {
        周数: `第${nextWeek.weekNumber}周`,
        日期范围: `${nextWeek.startDate} - ${nextWeek.endDate}`,
        状态: nextWeek.status
      })

      // 验证当前周
      expect(currentWeek.weekNumber).toBe(expected.currentWeek.weekNumber)
      expect(currentWeek.startDate).toBe(expected.currentWeek.startDate)
      expect(currentWeek.endDate).toBe(expected.currentWeek.endDate)
      expect(currentWeek.status).toBe(expected.currentWeek.status)

      // 验证上一周
      expect(previousWeek.weekNumber).toBe(expected.previousWeek.weekNumber)
      expect(previousWeek.startDate).toBe(expected.previousWeek.startDate)
      expect(previousWeek.endDate).toBe(expected.previousWeek.endDate)
      expect(previousWeek.status).toBe(expected.previousWeek.status)

      // 验证下一周
      expect(nextWeek.weekNumber).toBe(expected.nextWeek.weekNumber)
      expect(nextWeek.startDate).toBe(expected.nextWeek.startDate)
      expect(nextWeek.endDate).toBe(expected.nextWeek.endDate)
      expect(nextWeek.status).toBe(expected.nextWeek.status)

      // 恢复原始 Date.now
      Date.now = originalDate
    })
  })
})

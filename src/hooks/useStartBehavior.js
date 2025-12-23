/*
 * Copyright (c) 2025.
 * Author: ph
 * Team: front engineer
 * License: private
 * Effect: 功能启动统一封装 例 登录 注册 找回密码 弹框/页面/跳转
 */

import { useDispatch, useSelector } from 'react-redux'
import { setShowModal, setVisible } from 'slices/ui'
import { useCallback, useMemo } from 'react'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import React from 'react'
import ConfirmUpdate from 'components/PopupKitComponents/components/ConfirmUpdate'
import { formatTimeOfSec, hasMobile } from 'utils'
import { useWithdrawalLimitStatus } from './useWithdrawalLimitStatus'
import { ColumnFlex, Text } from 'components/El'
import useService from './useService'
const useStartBehavior = () => {
  const isMobile = hasMobile()
  const { handleOpenServiceModel } = useService()

  const { isWithinLimit, countDown } = useWithdrawalLimitStatus()
  const dispatch = useDispatch()
  const state = useSelector(state => state.user)
  const handleCloseModal = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])

  // 提示用户 修改当前账号后不可提现24小时
  const handleUpdateAccount = useCallback(
    ({ modalType, afterSuccess }) => {
      dispatch(
        setShowModal({
          type: 'Message',
          extra: {
            maxWidth: '500px',
            borderRadius: '10px',
            modalLocation: isMobile ? 'bottom' : 'center',
            showCloseIcon: false,
            contentStyle: {
              padding: '20px',
              backgroundColor: '#fff',
              borderRadius: '10px'
            },
            showTitle: false,
            Custom: (
              <ConfirmUpdate
                name={modalType}
                hideClick={handleCloseModal}
                afterSuccess={() => {
                  handleCloseModal()
                  afterSuccess && afterSuccess()
                }}
              />
            )
          }
        })
      )
    },
    [dispatch, handleCloseModal, isMobile]
  )
  // 策略配置对象
  const strategies = useMemo(
    () => ({
      // 登录
      login: (extra = {}) => {
        dispatch(setShowModal({ type: 'Login', extra }))
      },

      // 注册
      register: (extra = {}) => {
        dispatch(setShowModal({ type: 'Register', extra }))
      },

      // 邮箱
      email: (extra = { type: 'bind' }) => {
        const { email_confirmed } = state
        const action = email_confirmed ? '修改邮箱' : '绑定邮箱'
        const type = email_confirmed ? 'update' : 'bind'

        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: action,
              affterSuccess: () => {
                if (email_confirmed) {
                  handleUpdateAccount({
                    modalType: '修改邮箱',
                    afterSuccess: () => {
                      navigate('/user/email', { state: { ...extra, type } })
                    }
                  })
                } else {
                  navigate('/user/email', { state: { ...extra, type } })
                }
              }
            }
          })
        )
      },

      // 手机
      phone: (extra = { type: 'bind' }) => {
        const { phone_confirmed } = state
        const type = phone_confirmed ? 'update' : 'bind'
        const action = phone_confirmed ? '修改手机' : '绑定手机'

        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: action,
              affterSuccess: () => {
                if (phone_confirmed) {
                  handleUpdateAccount({
                    modalType: action,
                    afterSuccess: () => {
                      navigate('/user/phone', { state: { ...extra, type } })
                    }
                  })
                } else {
                  navigate('/user/phone', { state: { ...extra, type } })
                }
              }
            }
          })
        )
      },

      // 谷歌验证器
      google: (extra = {}) => {
        const { two_factor_auth, wp_confirmed } = state
        console.log(state, 'state')

        const { verified_google, enabled_security } = two_factor_auth || {}
        const { type } = extra || {}

        const actionMap = {
          bind: () => dispatch(setShowModal({ type: 'googleVerify' })),
          close: () =>
            navigate('/user/security', { state: { ...extra, type: 'close' } }),
          update: () => {
            navigate('/user/security', { state: { ...extra, type: 'update' } })
          }
        }

        // 未传递type时，根据绑定状态自行判断
        if (!type) {
          if (verified_google) {
            handleUpdateAccount({
              modalType: '修改谷歌验证器',
              afterSuccess: () => {
                dispatch(setShowModal({ type: 'googleVerify' }))
              }
            })
          } else {
            // 未绑定资金密码 并且未绑定密保
            if (!wp_confirmed && !enabled_security) {
              Toast.fail('绑定谷歌验证器前需先绑定密保', 3)
              return navigate('/user/wp_password', {
                state: {
                  tabList: [
                    {
                      label: '绑定密保',
                      value: 'security'
                    }
                  ],
                  nextAction: 'goToAuthenticator'
                }
              })
            }
            // 绑定了资金密码 未绑定密保
            else if (wp_confirmed && !enabled_security) {
              Toast.fail('绑定谷歌验证器前需先绑定密保', 3)
              return navigate('/user/secret_security')
            }
            // 绑定了密保 未绑定资金密码
            else if (enabled_security && !wp_confirmed) {
              Toast.fail('绑定谷歌验证器前需先绑定资金密码', 3)
              return navigate('/user/wp_password')
            }
            dispatch(
              setShowModal({
                type: 'SecurityLockTips',
                extra: {
                  current: '绑定谷歌',
                  affterSuccess: () => {
                    navigate('/user/authenticator', {
                      state: { ...extra, type: 'bind' }
                    })
                  }
                }
              })
            )
          }
          return
        }

        if (actionMap[type]) {
          actionMap[type]()
        }
      },

      // 密保
      secretSecurity: (extra = { type: 'bind' }) => {
        const { two_factor_auth } = state
        const { enabled_security } = two_factor_auth || {}
        const action = enabled_security ? '修改密保' : '设置密保'
        const type = enabled_security ? 'update' : 'bind'

        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: action,
              affterSuccess: () => {
                navigate('/user/secret_security', { state: { ...extra, type } })
              }
            }
          })
        )
      },

      // 实名认证
      realName: (extra = {}) => {
        navigate('/user/name', { state: extra })
      },

      // 安全中心
      securityCenter: (extra = {}) => {
        navigate('/user/safety')
      },

      // 资金密码
      wp: (extra = {}) => {
        const { wp_confirmed } = state

        if (wp_confirmed) {
          dispatch(
            setShowModal({
              type: 'SecurityLockTips',
              extra: {
                current: '修改资金密码',
                affterSuccess: () => {
                  navigate('/user/wp_password', {
                    state: { ...extra, type: 'update' }
                  })
                }
              }
            })
          )
        } else {
          navigate('/user/wp_password', { state: extra })
        }
      },

      // 密码
      password: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '修改登录密码',
              affterSuccess: () => {
                navigate('/user/password', { state: extra })
              }
            }
          })
        )
      },

      // 数据安全锁
      dataSecurityLock: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '数据锁',
              affterSuccess: () => {
                dispatch(setShowModal({ type: 'dataSecurityLock' }))
              }
            }
          })
        )
      },
      // 账户管理
      accountManage: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '账户管理',
              affterSuccess: () => {
                navigate('/user/accountForm', { state: extra })
              }
            }
          })
        )
      },
      // 汇旺提现
      hwWithdraw: (extra = {}) => {
        const { affterSuccess } = extra || {}
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '汇旺提现',
              affterSuccess: () => {
                affterSuccess && affterSuccess()
              }
            }
          })
        )
      },
      // 汇旺绑定地址
      hwBindAddress: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '汇旺绑定地址',
              affterSuccess: () => {
                navigate('/user/accountForm', {
                  state: { ...extra, type: 'hwpay' }
                })
              }
            }
          })
        )
      },
      // TRC绑定地址
      trcBindAddress: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: 'TRC绑定地址',
              affterSuccess: () => {
                navigate('/user/accountForm', {
                  state: { ...extra, accountName: 'TRC20' }
                })
              }
            }
          })
        )
      },
      // TRC提现
      trcWithdraw: (extra = {}) => {
        const { affterSuccess } = extra || {}
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: 'TRC提现',
              affterSuccess: () => {
                affterSuccess && affterSuccess()
              }
            }
          })
        )
      },
      // 进入提现
      withdraw: (extra = {}) => {
        if (isWithinLimit) {
          dispatch(
            setShowModal({
              type: 'Message',
              extra: {
                title: `温馨提示`,
                maxWidth: '400px',
                onConfirm: a => {},
                confirmText: '确定',
                cancelText: '联系客服',
                onCancel: a => {
                  handleOpenServiceModel()
                },
                Custom: (
                  <ColumnFlex style={{ gap: '10px' }}>
                    <Text>
                      因修改安全设置提现剩余时间:
                      <Text color="#ff3636">{formatTimeOfSec(countDown)}</Text>
                    </Text>
                    <Text color="#ff3636"> 非本人修改及时联系客服</Text>
                  </ColumnFlex>
                )
              }
            })
          )
          return
        }
        navigate('/user/withdraw')
      },
      // 绑定银行卡
      bindBank: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '绑定银行卡',
              affterSuccess: () => {
                navigate('/user/accountForm', {
                  state: { ...extra, accountName: 'bank' }
                })
              }
            }
          })
        )
      },
      // 进入转为游戏余额
      transfer: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '转为游戏余额',
              affterSuccess: () => {
                navigate('/user/transfer')
              }
            }
          })
        )
      },
      // 进入提现至钱包
      withdrawToWallet: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '提现至钱包',
              affterSuccess: () => {
                navigate('/user/withdraw?tab=c_flow')
              }
            }
          })
        )
      },
      // 进入绑定波币地址
      bindBopay: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '绑定波币地址',
              affterSuccess: () => {
                navigate('/user/accountForm', {
                  state: { ...extra, accountName: 'bopay' }
                })
              }
            }
          })
        )
      },
      // 进入绑定支付宝
      bindAlipay: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '绑定支付宝',
              affterSuccess: () => {
                navigate('/user/accountForm', {
                  state: { ...extra, accountName: 'alipay' }
                })
              }
            }
          })
        )
      },
      // 进入绑定K-Plus
      bindKpay: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '绑定K-Plus',
              affterSuccess: () => {
                navigate('/user/accountForm', {
                  state: { ...extra, accountName: 'kkpay' }
                })
              }
            }
          })
        )
      },
      // 进入绑定TOPAY
      bindTopay: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '绑定TOPAY',
              affterSuccess: () => {
                navigate('/user/accountForm', {
                  state: { ...extra, accountName: 'topay' }
                })
              }
            }
          })
        )
      },
      // 进入绑定GOPAY
      bindGopay: (extra = {}) => {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '绑定GOPAY',
              affterSuccess: () => {
                navigate('/user/accountForm', {
                  state: { ...extra, accountName: 'gopay' }
                })
              }
            }
          })
        )
      },
      // 进入能量租赁
      energyRental: (extra = {}) => {
        const { isAuthenticated } = state
        // 参数归一
        function normalizeEnergyRentalPath(extra, isAuthenticated) {
          const strategies = {
            string: extra => {
              const url = extra.startsWith('/user/energy_rental')
                ? new URL(extra, window.location.origin)
                : new URL(
                    `/user/energy_rental${
                      extra.startsWith('?') ? extra : '?' + extra
                    }`,
                    window.location.origin
                  )

              const params = new URLSearchParams(url.search)
              const tabIndex = params.get('tabIndex')

              if (!isAuthenticated) {
                return tabIndex === 'Bandwidth'
                  ? '/user/energy_rental?tabIndex=Bandwidth&type=Transfer'
                  : '/user/energy_rental?tabIndex=Energy&type=Transfer'
              }

              return `/user/energy_rental?${params.toString()}`
            },

            object: extra => {
              const { tabIndex, type } = extra || {}

              if (!isAuthenticated) {
                return tabIndex === 'Bandwidth'
                  ? '/user/energy_rental?tabIndex=Bandwidth&type=Transfer'
                  : '/user/energy_rental?tabIndex=Energy&type=Transfer'
              }

              const params = new URLSearchParams()
              if (tabIndex) params.set('tabIndex', tabIndex)
              if (type) params.set('type', type)

              return `/user/energy_rental?${params.toString()}`
            },

            default: () => {
              if (!isAuthenticated) {
                return '/user/energy_rental?tabIndex=Energy&type=Transfer'
              }
              return '/user/energy_rental'
            }
          }

          const handler = strategies[typeof extra] || strategies.default
          return handler(extra)
        }

        const path =
          normalizeEnergyRentalPath(extra, isAuthenticated) ||
          '/user/energy_rental'
        console.log(path, 'path')
        navigate(path)
      },
      // 能量租赁确定
      energyRentalConfirm: (extra = {}) => {
        const { callback } = extra || {}
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: '能量租赁',
              affterSuccess: () => {
                callback && callback()
              }
            }
          })
        )
      }
    }),
    [
      countDown,
      dispatch,
      handleOpenServiceModel,
      handleUpdateAccount,
      isWithinLimit,
      state
    ]
  )

  // 通用执行函数
  const executeStrategy = useCallback(
    (strategyName, extra) => {
      const strategy = strategies[strategyName]
      if (strategy) {
        strategy(extra)
      } else {
        console.warn(`Strategy "${strategyName}" not found`)
      }
    },
    [strategies]
  )

  // 返回简化的API
  return useMemo(
    () => ({
      startLogin: extra => executeStrategy('login', extra),
      startRegister: extra => executeStrategy('register', extra),
      startEmail: extra => executeStrategy('email', extra),
      startPhone: extra => executeStrategy('phone', extra),
      startGoogle: extra => executeStrategy('google', extra),
      startSecretSecurity: extra => executeStrategy('secretSecurity', extra),
      startRealName: extra => executeStrategy('realName', extra),
      startSecurityCenter: extra => executeStrategy('securityCenter', extra),
      startWp: extra => executeStrategy('wp', extra),
      startPassword: extra => executeStrategy('password', extra),
      startDataSecurityLock: extra =>
        executeStrategy('dataSecurityLock', extra),
      startAccountManage: extra => executeStrategy('accountManage', extra),
      startHwWithdraw: extra => executeStrategy('hwWithdraw', extra),
      startHwBindAddress: extra => executeStrategy('hwBindAddress', extra),
      startTrcBindAddress: extra => executeStrategy('trcBindAddress', extra),
      startTrcWithdraw: extra => executeStrategy('trcWithdraw', extra),
      startWithdraw: extra => executeStrategy('withdraw', extra),
      startBindBank: extra => executeStrategy('bindBank', extra),
      startTransfer: extra => executeStrategy('transfer', extra),
      startWithdrawToWallet: extra =>
        executeStrategy('withdrawToWallet', extra),
      startBindBopay: extra => executeStrategy('bindBopay', extra),
      startBindAlipay: extra => executeStrategy('bindAlipay', extra),
      startBindKpay: extra => executeStrategy('bindKpay', extra),
      startBindTopay: extra => executeStrategy('bindTopay', extra),
      startBindGopay: extra => executeStrategy('bindGopay', extra),
      startEnergyRental: extra => executeStrategy('energyRental', extra),
      startEnergyRentalConfirm: extra =>
        executeStrategy('energyRentalConfirm', extra),
      // 通用执行方法，可以直接调用任意策略
      execute: executeStrategy
    }),
    [executeStrategy]
  )
}

export default useStartBehavior

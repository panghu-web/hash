import React, { useState, useEffect, useMemo, useCallback } from 'react'
import styled from 'styled-components'
import { useLocation } from '@reach/router'
import { Header } from 'components/Header'
import { useDispatch, useSelector } from 'react-redux'
import TabContent from './components/TabContent'
import AddCardForm from './components/AddCardForm'
import TRCForm from './components/TRCForm'
import KPlusForm from './components/KPlusForm'
import AlipayForm from './components/AlipayForm'
import ActivationBoPay from './components/ActivationBoPay'
import BankForm from './components/BankForm'
import CardBounds from './components/CardBounds'
import { setShowModal, setVisible } from 'slices/ui'
import { CenterFlex } from 'components/El'
import { usePaymentStrategies } from 'hooks/usePaymentStrategies'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import ConfirmUpdate from 'components/PopupKitComponents/components/ConfirmUpdate'

const Layout = styled.div`
  position: relative;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  padding: 50px 15px 60px;
`

const bindingMap = {
  TRC20: TRCForm,
  kkpay: KPlusForm,
  bopay: ActivationBoPay,
  alipay: AlipayForm,
  gopay: AddCardForm,
  topay: AddCardForm,
  okpay: AddCardForm,
  bank: BankForm
}

export default () => {
  const { t } = useTranslation()
  const { cards = [] } = useSelector(state => state.cards)
  const { state = {} } = useLocation()

  const backPath = state?.backPath || ''
  const dispatch = useDispatch()
  const { address } = useSelector(state => state.user)
  const { type } = state || {}

  // 使用支付策略 hook
  const { handleWatch, handleCopy, handleDelete } = usePaymentStrategies()

  const isBindedList = useMemo(() => {
    return {
      TRC20: {
        isBinded: Boolean(address)
      },
      alipay: {
        isBinded: cards?.find(i => i?.name === 'alipay')?.items?.length > 0
      },
      kkpay: {
        isBinded: cards?.find(i => i?.name === 'kkpay')?.items?.length > 0
      },
      bopay: {
        isBinded: cards?.find(i => i?.name === 'bopay')?.items?.length > 0
      },
      gopay: {
        isBinded: cards?.find(i => i?.name === 'gopay')?.items?.length > 0
      },
      topay: {
        isBinded: cards?.find(i => i?.name === 'topay')?.items?.length > 0
      },
      okpay: {
        isBinded: cards?.find(i => i?.name === 'okpay')?.items?.length > 0
      },
      bank: {
        isBinded: cards?.find(i => i?.name === 'bank')?.items?.length > 0
      }
    }
  }, [address, cards])

  // w排序 越小越前
  const cardFilters = cards
    .filter(
      i =>
        [
          'TRC20',
          'alipay',
          'kkpay',
          'bopay',
          'gopay',
          'topay',
          'okpay',
          'bank'
        ].includes(i.name) && i.can_withdrawal
    )
    .sort((a, b) => a.w - b.w)

  console.log(cardFilters, cards)
  const accountName = state?.accountName || ''
  const [tabItem, setTabItem] = useState(
    cardFilters.find(s => s.name === accountName || type) || cardFilters[0]
  )

  const [step, setStep] = useState(
    tabItem?.confirmed
      ? 'content'
      : tabItem?.name === 'alipay'
      ? 'content'
      : 'form'
  )

  const currentIsBinded = isBindedList[tabItem.name]?.isBinded
  const [title, setTitle] = useState(tabItem.alias || 'TRC20地址')
  const BindingCom = bindingMap[tabItem.name]
  const Component = step === 'content' ? CardBounds : BindingCom

  useEffect(() => {
    setTitle(tabItem.alias)
  }, [tabItem.alias, type])
  const handleCloseModal = useCallback(() => {
    dispatch(setVisible(false))
  }, [dispatch])
  const handleEditForm = item => {
    if (currentIsBinded) {
      const modalType = tabItem.name === 'TRC20' ? '修改TRC20地址' : '修改地址'
      if (tabItem.name === 'TRC20') {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: modalType,
              affterSuccess: () => {
                dispatch(
                  setShowModal({
                    type: 'Message',
                    extra: {
                      modalLocation: 'bottom',
                      showCloseIcon: false,
                      contentStyle: {
                        padding: '20px',
                        backgroundColor: '#fff'
                      },
                      showTitle: false,
                      Custom: (
                        <ConfirmUpdate
                          name={modalType}
                          hideClick={handleCloseModal}
                          afterSuccess={() => {
                            handleCloseModal()
                            navigate('/user/editAccountForm', {
                              state: {
                                accountType: tabItem.name,
                                accountItem: item,
                                backPath: '/user/accountForm'
                              }
                            })
                          }}
                        />
                      )
                    }
                  })
                )
              }
            }
          })
        )
      } else {
        navigate('/user/editAccountForm', {
          state: {
            accountType: tabItem.name,
            accountItem: item,
            backPath: '/user/accountForm'
          }
        })
      }
    }
  }
  const handleDeleteForm = item => {
    if (currentIsBinded) {
      const modalType = tabItem.name === 'TRC20' ? '删除TRC20地址' : '删除地址'
      if (tabItem.name === 'TRC20') {
        dispatch(
          setShowModal({
            type: 'SecurityLockTips',
            extra: {
              current: modalType,
              affterSuccess: () => {
                dispatch(
                  setShowModal({
                    type: 'Message',
                    extra: {
                      modalLocation: 'bottom',
                      showCloseIcon: false,
                      contentStyle: {
                        padding: '20px',
                        backgroundColor: '#fff'
                      },
                      showTitle: false,
                      Custom: (
                        <ConfirmUpdate
                          name={modalType}
                          hideClick={handleCloseModal}
                          afterSuccess={() => {
                            handleCloseModal()
                            handleDelete(tabItem)
                          }}
                        />
                      )
                    }
                  })
                )
              }
            }
          })
        )
      } else {
        handleDelete(tabItem)
      }
    }
  }
  return (
    <Layout>
      <Header
        title={t(`账户管理`)}
        right={<CenterFlex width="20px" />}
        handleClick={() => {
          if (backPath) {
            navigate(backPath, { replace: true })
          } else {
            window.history.go(-1)
          }
        }}
      />
      <TabContent
        cards={cardFilters}
        tabItem={tabItem}
        title={title}
        setTabItem={item => {
          const value = item?.confirmed
            ? 'content'
            : item?.name === 'alipay'
            ? 'content'
            : 'form'
          setStep(value)
          setTabItem(item)
          setTitle(item.alias)
        }}
      />
      <CenterFlex mt="10px">
        <Component
          isBindedList={isBindedList}
          item={tabItem}
          onAddForm={() => {
            setStep('form')
          }}
          onEditForm={handleEditForm}
          onDelete={handleDeleteForm}
          onSuccess={() => {
            navigate('/user/safety')
          }}
          onWatch={(item, setIsShowDetail) => {
            // 确保 item 有 account_detail 属性
            if (!item.account_detail) {
              item.account_detail = ''
            }

            handleWatch(item, setIsShowDetail)
          }}
          onCopy={() => {
            handleCopy(tabItem)
          }}
        />
      </CenterFlex>
    </Layout>
  )
}

import React, { useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { useLocation } from '@reach/router'
import { Header } from 'components/Header'
import { useSelector } from 'react-redux'
import TRCForm from './components/TRCForm'
import KPlusForm from './components/KPlusForm'
import AlipayForm from './components/AlipayForm'
import AddCardForm from './components/AddCardForm'
import BankForm from './components/BankForm'
import { CenterFlex } from 'components/El'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'

const Layout = styled.div`
  position: relative;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  padding: 40px 15px 60px;
`

const editComponentMap = {
  TRC20: TRCForm,
  kkpay: KPlusForm,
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

  const { accountType, accountItem, backPath = '/user/accountForm' } =
    state || {}

  // 查找对应的卡片信息
  const cardInfo = useMemo(() => {
    return cards.find(card => card.name === accountType)
  }, [cards, accountType])

  console.log('cardInfo', cardInfo)

  const EditComponent = editComponentMap[accountType]

  useEffect(() => {
    // 如果没有传入必要参数，返回上一页
    if (!accountType || !accountItem || !EditComponent) {
      navigate(backPath, { replace: true })
    }
  }, [accountType, accountItem, EditComponent, backPath])

  const handleSuccess = () => {
    navigate(backPath, {
      replace: true,
      state: {
        refreshData: true
      }
    })
  }

  const handleCancel = () => {
    navigate(backPath, { replace: true })
  }

  if (!EditComponent || !cardInfo) {
    return null
  }

  return (
    <Layout>
      <Header
        title={t(`修改${cardInfo.alias || accountType}`)}
        right={<CenterFlex width="20px" />}
        handleClick={handleCancel}
      />

      <CenterFlex mt="10px">
        <EditComponent
          item={cardInfo}
          accountItem={accountItem}
          saveFormType="edit"
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </CenterFlex>
    </Layout>
  )
}

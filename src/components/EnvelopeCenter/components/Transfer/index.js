import React from 'react'
import styled from 'styled-components'
// import { Toast } from 'antd-mobile'
// import { CenterFlex, BetweenFlex, StartFlex } from 'components/El'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import TransferForm from './TransferForm'
import TransferSuccess from './TransferSuccess'
import { useTranslation } from 'react-i18next'
import { CenterFlex } from 'components/El'
import { navigate } from '@reach/router'
import CommissionForm from './CommissionForm'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 40px;
  margin-top: 25px;
`

export const ErrorText = styled.div`
  color: red;
  position: absolute;
  bottom: -14px;
  left: 10px;
  font-size: 12px;
`
const SubTab = ({ data = [], subTabIndex }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex
      height="auto"
      bg="white"
      padding="0 12px"
      style={{
        position: 'fixed',
        top: '84px',
        zIndex: 1,
        maxWidth: '500px',
        left: 0
      }}
    >
      <CenterFlex height="28px" borderRadius="6px" bg="#f2f7ff">
        {data.map((s, i) => {
          const active = subTabIndex === s.value
          return (
            <CenterFlex
              fontSize="12px"
              borderRadius="6px"
              key={i}
              color={active ? '#fff' : '#575e71'}
              bg={active ? 'active' : 'white'}
              active={active}
              onClick={() => {
                navigate(
                  `/user/envelope?tabIndex=Transfer&subTabIndex=${s.value}`
                )
              }}
            >
              {t(s.label)}
            </CenterFlex>
          )
        })}
      </CenterFlex>
    </CenterFlex>
  )
}

const map = {
  form: TransferForm,
  done: TransferSuccess
}
const commissionMap = {
  form: CommissionForm,
  done: TransferSuccess
}
const MAP = {
  Transfer: step => map[step],
  Commission: step => commissionMap[step]
}
const Content = () => {
  const location = useLocation()
  const { step = 'form' } = parse(location.search)
  const { subTabIndex = 'Transfer' } = parse(location.search)

  const tabData = [
    {
      label: '余额转账',
      value: 'Transfer'
    },
    {
      label: '佣金转账',
      value: 'Commission'
    }
  ]
  const Component = MAP[subTabIndex](step)

  return (
    <Layout>
      <SubTab data={tabData} subTabIndex={subTabIndex} />

      {/* <Com /> */}
      <Component />
    </Layout>
  )
}
export default Content

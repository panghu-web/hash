import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useLocation } from '@reach/router'
import { parse } from 'query-string'
import TransferForm from './TransferForm'
import TransferSuccess from './TransferSuccess'
import CommissionForm from './CommissionForm'
import { AroundFlex, CenterFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import { navigate } from '@reach/router'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  padding: 10px 10px 40px;
`

export const ErrorText = styled.div`
  color: red;
  position: absolute;
  bottom: -14px;
  left: 10px;
  font-size: 12px;
`
const TabItem = styled(CenterFlex)`
  position: relative;
  flex: 1 1 20%;
  cursor: pointer;
`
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
  const queryParams = parse(location.search)
  const step = queryParams.step || 'form'
  const tabIndex = queryParams.subTabIndex || 'Transfer'
  // const [tabIndex, setTabIndex] = useState('Transfer')
  const { t } = useTranslation()

  const tabData = useMemo(
    () => [
      { label: '余额转账', value: 'Transfer', showTab: true },
      { label: '佣金转账', value: 'Commission', showTab: true }
    ],
    []
  )

  const data = tabData.filter(s => s.showTab)

  // 确保 `MAP[item.value]` 是有效的组件
  const Component = MAP[tabIndex](step)

  return (
    <Layout>
      {/* <PageTab
        route="/user/envelope"
        data={tabData.filter(s => s.showTab)}
        tabIndex={tabIndex}
      /> */}
      <AroundFlex
        width="400px"
        height="40px"
        margin="0 auto"
        bg="#f6f9fe"
        borderRadius="8px"
        marginBottom="20px"
        // style={{ position: 'fixed', top: '44px', zIndex: 1, maxWidth: '500px' }}
      >
        {data.map((s, i) => {
          const active = tabIndex === s.value
          return (
            <TabItem
              borderRadius={
                i === 0
                  ? '8px 0 0 8px'
                  : i === data.length - 1
                  ? '0 8px 8px 0'
                  : '8px'
              }
              width="auto"
              fontSize="14px"
              key={i}
              bg={active ? '#5180f6' : '#f6f9fe'}
              color={active ? '#fff' : '#5180f6'}
              active={active}
              onClick={() => {
                navigate(
                  `/user/envelope?tabIndex=Transfer&subTabIndex=${s.value}`
                )
              }}
            >
              {t(s.label)}
            </TabItem>
          )
        })}
      </AroundFlex>
      <Component />
      {/* <CommissionForm /> */}
    </Layout>
  )
}

export default Content

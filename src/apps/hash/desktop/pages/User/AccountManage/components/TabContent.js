import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import CurrencyIcon from 'components/CurrencyIcon'
import { CenterFlex, Text, BetweenFlex } from 'components/El'

const TabView = styled(BetweenFlex)`
  height: 100%;
  touch-action: auto;
  justify-content: center;
  gap: 20px;
`
const Layout = styled.div`
  padding: 40px;
`

const BorderBottom = styled.div`
  padding-bottom: 20px;
  border-bottom: 1px solid #e7ebf9;
  width: 100%;
  margin-bottom: 20px;
`
const Title = () => (
  <BorderBottom>
    <Text color={'#575e71'} fontSize={'20px'}>
      安全中心
    </Text>
  </BorderBottom>
)

export default props => {
  const { t } = useTranslation()
  const { cards = [], tabItem, setTabItem } = props
  return (
    <Layout>
      <Title />
      <CenterFlex height="auto" padding="5px 10px 0 10px">
        <TabView>
          {cards.map((s, i) => {
            const active = s.name === tabItem.name
            return (
              <CenterFlex
                flexDirection="column"
                width="88px"
                pb="6px"
                borderBottom={
                  active ? '3px solid #4080ff' : '3px solid transparent'
                }
                style={{ touchAction: 'auto' }}
                key={i.toString()}
                onClick={() => setTabItem(s)}
              >
                <CurrencyIcon width="26px" height="26px" type={s.name} />
                <Text
                  mt="15px"
                  color={active ? 'active' : '#575e71'}
                  fontSize="16px"
                >
                  {t(s.alias)}
                </Text>
              </CenterFlex>
            )
          })}
        </TabView>
      </CenterFlex>
    </Layout>
  )
}

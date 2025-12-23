import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import CurrencyIcon from 'components/CurrencyIcon'
import { CenterFlex, Text, StartFlex } from 'components/El'
import { FAIT_INFO } from 'enum'

// 容器：可横向滚动 + 隐藏滚动条
const ScrollView = styled.div`
  gap: 5px;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`

const TabView = styled(StartFlex)`
  height: 100%;
`

// 单个 Tab：固定宽度 91px，刚好 5.5 个
const TabItem = styled(CenterFlex)`
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 63px;
  padding-bottom: 6px;
  border-bottom: 3px solid transparent;
  cursor: pointer;
`

export default props => {
  const { t } = useTranslation()
  const { cards = [], tabItem, setTabItem } = props

  return (
    <StartFlex height="auto" padding="5px 0 0 0" bg="#fff"> 
      <ScrollView>
        <TabView>
          {cards
            .map((s, i) => {
              const active = s.name === tabItem.name
              return (
                <TabItem
                  key={i}
                  style={{
                    borderBottomColor: active ? '#4080ff' : 'transparent'
                  }}
                  onClick={() => setTabItem(s)}
                >
                  <CurrencyIcon type={s.name} size={28} />
                  <Text
                    mt="4px"
                    fontSize="12px"
                    color={active ? '#4080ff' : '#333'}
                    style={{ whiteSpace: 'nowrap' }}
                  >
                    {t(s.alias || FAIT_INFO[s.name]?.alias || '')}
                  </Text>
                </TabItem>
              )
            })}
        </TabView>
      </ScrollView>
    </StartFlex>
  )
}

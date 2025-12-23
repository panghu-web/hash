import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Flex, CenterFlex, StartFlex } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import Special from './Special'

const SpecialLayout = styled.div`
  position: relative;
  box-sizing: border-box;
  padding: 0 10px;
  height: auto;
  display: grid;
  grid-template-columns: repeat(${p => p.span}, 1fr);
  grid-auto-rows: max-content;
  gap: 10px;
  ${p => p.layoutStyleStr || ''}
`

export default ({
  item,
  privateState,
  publicState,
  sectionIndex,
  span = 3,
  layoutStyle = {},
  layoutStyleStr = '',
  badgeStyle = {},
  specialStyle = {},
  ...props
}) => {
  const { t } = useTranslation()
  const { betList, handleSingleSelect } = privateState
  const betSection = betList[sectionIndex]

  return (
    <GameBlockLayout style={{ boxShadow: 'none', padding: '5px 15px' }}>
      <Flex height="auto">
        <StartFlex width="auto" height="30px">
          <CenterFlex
            width="auto"
            minWidth="30px"
            color="#575e71"
            fontSize="12px"
          >
            {t(item?.title)}
          </CenterFlex>
        </StartFlex>
        <SpecialLayout
          span={span}
          style={layoutStyle}
          layoutStyleStr={layoutStyleStr}
        >
          {item.list.map((s, i) => {
            const active = betSection.includes(s)
            const badge = null
            const extraText = item.group?.[i] ? `x${item.group?.[i]}` : ''
            const _content = `${s}${extraText}`
            return (
              <Special
                key={i}
                content={_content}
                badge={badge}
                active={active}
                specialStyle={specialStyle}
                badgeStyle={badgeStyle}
                onClick={() => {
                  handleSingleSelect(sectionIndex, s)
                }}
              />
            )
          })}
        </SpecialLayout>
      </Flex>
    </GameBlockLayout>
  )
}

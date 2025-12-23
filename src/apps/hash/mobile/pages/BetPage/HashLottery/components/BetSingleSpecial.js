import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Flex, CenterFlex, StartFlex } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import Special from './Special'

const SpecialLayout = styled.div`
  position: relative;
  box-sizing: border-box;
  padding: 10px 0;
  height: auto;
  width: 100%;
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
    <GameBlockLayout>
      <Flex height="auto" flexDirection="column">
        <StartFlex height="50px" borderBottom="1px solid #e7ebf9">
          <CenterFlex
            width="auto"
            minWidth="38px"
            fontWeight="600"
            color="#575e71"
            fontSize="18px"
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
              <CenterFlex key={i}>
                <Special
                  content={_content}
                  badge={badge}
                  active={active}
                  badgeStyle={badgeStyle}
                  specialStyle={specialStyle}
                  onClick={() => {
                    handleSingleSelect(sectionIndex, s)
                  }}
                />
              </CenterFlex>
            )
          })}
        </SpecialLayout>
      </Flex>
    </GameBlockLayout>
  )
}

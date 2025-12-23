import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, CenterFlex, StartFlex } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import Num from './Num'

const NumbersLayout = styled.div`
  position: relative;
  box-sizing: border-box;
  padding: 10px 10px 10px 60px;
  height: auto;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  grid-auto-rows: max-content;
  gap: 10px;
`

export default ({
  item,
  privateState,
  publicState,
  sectionIndex,
  ...props
}) => {
  const { t } = useTranslation()
  const { betList, handleSingleSelect } = privateState
  const betSection = betList[sectionIndex]

  return (
    <GameBlockLayout>
      <BetweenFlex height="38px" borderBottom="1px solid #e7ebf9">
        <StartFlex width="80px">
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
      </BetweenFlex>
      <NumbersLayout>
        {item.list.map((s, i) => {
          const active = betSection.includes(s)
          const badge = null
          return (
            <CenterFlex key={i}>
              <Num
                content={s}
                badge={badge}
                active={active}
                onClick={() => {
                  handleSingleSelect(sectionIndex, s)
                }}
              />
            </CenterFlex>
          )
        })}
      </NumbersLayout>
    </GameBlockLayout>
  )
}

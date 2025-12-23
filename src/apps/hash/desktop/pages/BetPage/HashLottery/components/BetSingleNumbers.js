import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { BetweenFlex, CenterFlex, StartFlex } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'
import Num from './Num'

const NumbersLayout = styled.div`
  position: relative;
  box-sizing: border-box;
  flex: 1;
  padding: 0 240px 0 10px;
  display: grid;
  height: auto;
  height: 100%;
  grid-template-columns: repeat(10, 1fr);
  grid-auto-rows: max-content;
  gap: 8px;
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
    <GameBlockLayout style={{ boxShadow: 'none', padding: '5px 15px' }}>
      <BetweenFlex height="auto" alignItems="flex-start">
        <StartFlex width="auto" height="40px">
          <CenterFlex
            width="auto"
            minWidth="40px"
            color="#575e71"
            fontSize="12px"
          >
            {t(item?.title?.length === 1 ? `${item?.title}位` : item?.title)}
          </CenterFlex>
        </StartFlex>
        <NumbersLayout>
          {item.list.map((s, i) => {
            const active = betSection.includes(s)
            return (
              <CenterFlex key={i}>
                <Num
                  content={s}
                  badge={null}
                  active={active}
                  onClick={() => {
                    handleSingleSelect(sectionIndex, s)
                  }}
                />
              </CenterFlex>
            )
          })}
        </NumbersLayout>
      </BetweenFlex>
    </GameBlockLayout>
  )
}

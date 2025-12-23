import React from 'react'
import {
  BetweenFlex,
  CenterFlex,
  Grid,
  StartFlex,
  Text,
  Img
} from 'components/El'
import { GameBlockLayout } from '../GameLayoutCom'
import LHCNum from './LHCNum'
import { Toast } from 'antd-mobile'

const IMAGES = {
  checked: require('assets/icons/c.png'),
  unChecked: require('assets/icons/unc.png')
}

const NumbersTpl = ({ active = false, item }) => {
  return (
    <Grid
      gridTemplateColumns={`repeat(${item.tplSpan}, 1fr)`}
      gridGap="10px"
      padding="10px"
    >
      {item.list.map((s, i) => {
        return <LHCNum active={active} content={s} key={i} />
      })}
    </Grid>
  )
}

const SHENGXIAOTEXT = ({ active = false, item }) => {
  return (
    <Grid
      gridTemplateColumns={`repeat(${item.tplSpan}, 1fr)`}
      gridGap="10px"
      padding="10px"
    >
      {item.list.map((s, i) => {
        return (
          <CenterFlex
            key={i}
            height="45px"
            lineHeight="45px"
            borderRadius="8px"
            border={`1px solid ${active ? '#4080Ff' : '#e7ebf9'}`}
            bg={active ? 'active' : 'transparent'}
            color={active ? '#fff' : '#575e71'}
            fontSize="16px"
            fontWeight="600"
          >
            {s}
          </CenterFlex>
        )
      })}
    </Grid>
  )
}

const TPLS_MAP = {
  Numbers: NumbersTpl,
  SHENGXIAOTEXT
}

const CardItem = ({ item, active, ...props }) => {
  const TPLCom = TPLS_MAP[item.tpl] || NumbersTpl
  return (
    <GameBlockLayout style={{ padding: '0 10px', margin: 0, height: '100%' }}>
      <BetweenFlex height="50px" borderBottom="1px solid #c5cee0">
        <StartFlex height="20px" width="auto" style={{ gap: '10px' }}>
          <CenterFlex
            color={item.titleColor || 'active'}
            bg={item.titleBg || '#e1f1ff'}
            borderRadius="4px"
            width="auto"
            height="20px"
            lineHeight="20px"
            padding="0 10px"
            fontSize="14px"
            fontWeight="600"
          >
            {item.title}
          </CenterFlex>
          <CenterFlex
            color={'#cf2020'}
            border={'1px solid #cf2020'}
            borderRadius="4px"
            width="auto"
            height="20px"
            lineHeight="20px"
            padding="0 10px"
            fontSize="12px"
          >
            赔率：{item.odds}
          </CenterFlex>
        </StartFlex>
        <StartFlex width="auto" style={{ gap: '4px' }}>
          <Img
            src={active ? IMAGES.checked : IMAGES.unChecked}
            width="16px"
            height="auto"
          />
          <Text color="#575e71" fontSize="12px">
            选择
          </Text>
        </StartFlex>
      </BetweenFlex>
      <TPLCom item={item} active={active} {...props} />
    </GameBlockLayout>
  )
}

export default ({
  item,
  privateState,
  publicState,
  sectionIndex,
  span = 1,
  maxNumbers = null,
  extra = null,
  isSingle = false,
  wrapStyle = {},
  ...props
}) => {
  const { betList, handleSelect, handleSingleSelect } = privateState
  const betSection = betList[sectionIndex]
  const _handleSelect = isSingle ? handleSingleSelect : handleSelect
  return (
    <>
      {extra}
      <Grid
        gridTemplateColumns={`repeat(${span}, 1fr)`}
        gridGap="15px"
        style={{ ...wrapStyle }}
        {...props}
      >
        {item.list.map((s, i) => {
          const active = betSection.includes(s.value)
          return (
            <CenterFlex
              key={i}
              style={{ cursor: 'pointer' }}
              onClick={() => {
                if (!active && maxNumbers && betSection.length >= maxNumbers) {
                  Toast.fail(
                    `${publicState?.game?.full_name}玩法最大只能选择${maxNumbers}组号码`,
                    2
                  )
                  return
                }
                _handleSelect(sectionIndex, s.value)
              }}
            >
              <CardItem active={active} {...s.extra} item={s} />
            </CenterFlex>
          )
        })}
      </Grid>
    </>
  )
}

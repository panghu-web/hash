/**
 * 选择银行弹出框
 */

import React from 'react'
import hasData from 'hoc/hasData'
import styled from 'styled-components'

import CenterFlex, { BetweenFlex, StartFlex } from '../Flex'
import { CommonSpan } from '../Text'
import { BankLogo } from '../IconFont'
import FillImg from '../Img'
import bankData from 'data/bank'

const Img = {
  cha: require('../../assets/img/user/chacha.png')
}

const Layout = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  z-index: 5;
  left: 0;
  display: ${props => (props.mask ? 'block' : 'none')};
`

const MaskLayout = styled.div`
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
`
const ContentLayout = styled.div`
  width: 100%;
  height: 280px;
  z-index: 2;
  position: absolute;
  bottom: 0;
`
const Header = styled(BetweenFlex)`
  margin: auto;
  height: 40px;
  padding: 0 5px;
  background: ${props => props.theme.colors.active};
`
const MainLayout = styled.div`
  width: 100%;
  height: 321px;
  background: rgba(1, 28, 84, 0.5);
  overflow-y: scroll;
`
const ItemLayout = styled(CenterFlex)`
  width: 25%;
  height: 86px;
  flex-direction: column;
  border-right: 1px solid #a1a1a1;
  border-bottom: 1px solid #a1a1a1;
  color: ${props => (props.active ? '#edcc5e' : '#A1A1A1')};
`

const Item = ({
  value,
  label,
  handleChange,
  setMask,
  selectedBankValue,
  ...props
}) => {
  return (
    <ItemLayout
      active={selectedBankValue === value}
      onClick={() => {
        setMask(false)
        handleChange(value)
      }}
    >
      <BankLogo code={value} />
      <div style={{ textAlign: 'center', fontSize: '12px' }}>{label}</div>
    </ItemLayout>
  )
}

const Main = ({ data, ...props }) => {
  return (
    <MainLayout>
      <StartFlex height="auto" background="red" flexWrap="wrap" pb="80px">
        {data.map((s, i) => (
          <Item key={i} {...s} {...props} />
        ))}
      </StartFlex>
    </MainLayout>
  )
}

const Content = ({ data, handleChange, setMask, selectedBankValue }) => (
  <ContentLayout>
    <Header style={{ background: 'rgba(237, 204, 94, 1)' }}>
      <CommonSpan color="#5D2C14" fontSiz="16px">
        选择开户银行
      </CommonSpan>
      <CommonSpan
        style={{ display: 'inline-block', width: '16px', height: '16px' }}
        onClick={() => setMask(false)}
      >
        <FillImg src={Img.cha} />
      </CommonSpan>
    </Header>
    <Main
      data={data}
      handleChange={handleChange}
      setMask={setMask}
      selectedBankValue={selectedBankValue}
    />
  </ContentLayout>
)

const Mask = ({ handClick }) => <MaskLayout onClick={() => handClick()} />

const SelectBankScollview = ({
  mask,
  setMask,
  data,
  handleChange,
  selectedBankValue,
  ...props
}) => {
  return (
    <Layout mask={mask ? 1 : 0}>
      <Mask handClick={() => setMask(false)} />
      <Content
        setMask={setMask}
        data={data}
        handleChange={handleChange}
        selectedBankValue={selectedBankValue}
      />
    </Layout>
  )
}

const parseBankData = bankData =>
  Object.keys(bankData)
    .map(code => ({
      value: code,
      label: bankData[code]
    }))
    .reduce((acc, i) => acc.concat([i]), [])

const bankOptions = parseBankData(bankData)

export default hasData(bankOptions)(SelectBankScollview)

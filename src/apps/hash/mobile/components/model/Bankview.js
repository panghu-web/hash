/**
 * 下拉选择
 */

import React from 'react'
import styled from 'styled-components'
import { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import FillImg from '../Img'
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
const ContentLayout = styled.div`
  width: 100%;
  height: 280px;
  z-index: 2;
  position: absolute;
  bottom: 0;
`
const MaskLayout = styled.div`
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.8);
  z-index: 1;
`
const Header = styled(BetweenFlex)`
  margin: auto;
  height: 40px;
  padding: 0 5px;
  background: rgba(251, 219, 116, 1);
`
const MainLayout = styled.div`
  width: 100%;
  height: 246px;
  background: rgba(0, 0, 0, 0.3);
  overflow-y: scroll;
`
const ItemContent = styled(BetweenFlex)`
  height: 40px;
  padding: 0 5px;
  border-bottom: 1px solid #f2f2f2;
  -color: ${props => (props.active ? '#b8741a' : '#a1a1a1')};
  color: #fff;
`

const Main = ({ data, optionClick, setMask }) => {
  return (
    <MainLayout>
      <div>
        {data.map((s, i) => (
          <ItemContent
            key={i}
            onClick={() => {
              optionClick(s)
              setMask(false)
            }}
          >
            <div style={{ lineHeight: '40px', display: 'flex' }}>
              <CommonSpan mx="1">{s.label}</CommonSpan>
            </div>
          </ItemContent>
        ))}
      </div>
    </MainLayout>
  )
}

const Content = ({ data, optionClick, setMask }) => (
  <ContentLayout>
    <Header>
      <CommonSpan color="black" fontSiz="16px">
        选择开户银行
      </CommonSpan>
      <CommonSpan
        style={{ display: 'inline-block', width: '16px', height: '16px' }}
        onClick={() => setMask(false)}
      >
        <FillImg src={Img.cha} />
      </CommonSpan>
    </Header>
    <Main data={data} optionClick={optionClick} setMask={setMask} />
  </ContentLayout>
)

const parseBankData = bankData =>
  Object.keys(bankData)
    .map(code => ({
      value: code,
      label: bankData[code]
    }))
    .reduce((acc, i) => acc.concat([i]), [])

const Mask = ({ handClick }) => <MaskLayout onClick={() => handClick()} />
const Scollview = ({ mask, setMask, data, optionClick }) => {
  return (
    <Layout mask={mask ? 1 : 0}>
      <Mask handClick={() => setMask(false)} />
      <Content
        setMask={setMask}
        data={parseBankData(data)}
        optionClick={optionClick}
      />
    </Layout>
  )
}

export default Scollview

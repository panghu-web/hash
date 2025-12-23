/**
 * 存款选择金额弹出框
 */

import React from 'react'
import styled from 'styled-components'

import { BetweenFlex, AroundFlex } from '../Flex'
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
  background: rgba(1, 28, 84, 0.5);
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
  background: ${props => props.theme.colors.active};
`
const MainLayout = styled.div`
  width: 100%;
  background: rgba(0, 0, 0, 0.3);
  overflow-y: scroll;
  padding-top: 20px;
`

const Item = styled.div`
  width: 23%;
  height: 36px;
  background-color: ${props =>
    props.active ? 'rgba(237, 204, 94, 1)' : ' rgba(255, 255, 255, 0)'};
  box-sizing: border-box;
  border: 1px solid rgba(237, 204, 94, 1);
  border-radius: 6px;
  color: ${props => (props.active ? 'rgb(93, 44, 20)' : '#edcc5e')};
  text-align: center;
  line-height: 36px;
  margin: 5px 3px;
`

const Content = ({ data, optionClick, setMask, values }) => (
  <ContentLayout>
    <Header style={{ background: 'rgba(237, 204, 94, 1)' }}>
      <CommonSpan color="#5D2C14" fontSiz="16px">
        选择金额
      </CommonSpan>
      <CommonSpan
        style={{ display: 'inline-block', width: '16px', height: '16px' }}
        onClick={() => setMask(false)}
      >
        <FillImg src={Img.cha} />
      </CommonSpan>
    </Header>
    <MainLayout>
      <AroundFlex flexWrap={'wrap'} style={{ justifyContent: 'flex-start' }}>
        {data &&
          data.map((s, i) => (
            <Item
              active={values.amount === s ? true : false}
              key={i}
              onClick={() => optionClick(s)}
            >
              {s}
            </Item>
          ))}
      </AroundFlex>
    </MainLayout>
  </ContentLayout>
)

const Mask = ({ handClick }) => <MaskLayout onClick={() => handClick()} />
const AmountSelectScollview = ({
  mask,
  setMask,
  data,
  optionClick,
  values
}) => {
  return (
    <Layout mask={mask ? 1 : 0}>
      <Mask handClick={() => setMask(false)} />
      <Content
        setMask={setMask}
        data={data}
        optionClick={optionClick}
        values={values}
      />
    </Layout>
  )
}

export default AmountSelectScollview

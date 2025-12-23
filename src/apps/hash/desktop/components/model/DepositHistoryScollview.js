/**
 * 存款历史记录弹出框
 */

import React from 'react'
import styled from 'styled-components'

import { BetweenFlex, AroundFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Icon, { BankLogo } from '../IconFont'
import FillImg from '../Img'
import BANKDATA from 'data/bank.json'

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
  height: 246px;
  background: rgba(0, 0, 0, 0.3);
  overflow-y: scroll;
`
const ItemContent = styled(BetweenFlex)`
  height: 40px;
  padding: 0 5px;
  border-bottom: 1px dashed ${props => (props.active ? '#53513f' : '#252d39')};
  color: ${props => props.active && props.theme.colors.other};
`

const Item = ({ description, open_name, optionClick, setMask, values }) => (
  <ItemContent
    active={values.description === description}
    onClick={() => {
      optionClick(description, open_name)
      setMask(false)
    }}
  >
    <AroundFlex>
      <AroundFlex style={{ lineHeight: '40px', width: '95%' }}>
        <div style={{ width: '80%', display: 'flex' }}>
          <BankLogo
            active={values.description === description}
            style={{
              fontSize: '16px!important',
              lineHeight: '40px'
            }}
            mx="1"
            code={description}
          />
          <CommonSpan
            mx="1"
            color="#e4e4e4"
            style={{ whileSpace: 'nowrap' }}
            active={values.description === description}
          >
            {BANKDATA[description]}
          </CommonSpan>
        </div>
        {/* <div style={{ width: '25%', textAlign: 'center' }}>
          <CommonSpan color="#e4e4e4" active={values.last_6 === last_6}>
            {last_6}
          </CommonSpan>
        </div> */}
        <div style={{ width: '25%', textAlign: 'center' }}>
          <CommonSpan
            color="#e4e4e4"
            active={values.description === description}
          >
            {open_name}
          </CommonSpan>
        </div>
      </AroundFlex>
      <div style={{ lineHeight: '40px', width: '5%' }}>
        <Icon
          className={
            values.description === description
              ? 'icon-yuanxingxuanzhong'
              : 'icon-yuan'
          }
          active
          fontSize="18px"
        />
      </div>
    </AroundFlex>
  </ItemContent>
)

const Content = ({ data, optionClick, setMask, values }) => (
  <ContentLayout>
    <Header style={{ background: 'rgba(237, 204, 94, 1)' }}>
      <CommonSpan color="#5D2C14" fontSiz="16px">
        历史记录
      </CommonSpan>
      <CommonSpan
        style={{ display: 'inline-block', width: '16px', height: '16px' }}
        onClick={() => setMask(false)}
      >
        <FillImg src={Img.cha} />
      </CommonSpan>
    </Header>
    <MainLayout>
      {data &&
        data.map((s, i) => (
          <Item
            key={i}
            {...s}
            optionClick={optionClick}
            setMask={setMask}
            values={values}
          />
        ))}
    </MainLayout>
  </ContentLayout>
)

const Mask = ({ handClick }) => <MaskLayout onClick={() => handClick()} />
const DepositHistoryScollview = ({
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

export default DepositHistoryScollview

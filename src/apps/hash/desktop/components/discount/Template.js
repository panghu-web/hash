import React from 'react'
import styled from 'styled-components'
import FillImg from '../Img'
const Content = styled.div`
  width: 100%;
  height: 100%;
`
const Top = styled.div`
  height: 22%;
  border-bottom: 1px solid #edcc5e;
  position: relative;
`
const Hot = styled.div`
  position: absolute;
  left: 0px;
  top: 0px;
  width: 38px;
  height: 16px;
  background: inherit;
  background-color: rgba(237, 204, 94, 1);
  border: none;
  border-radius: 6px;
  border-top-right-radius: 0px;
  border-bottom-left-radius: 0px;
  z-index: 1;
  font-size: 12px;
  color: #3e1401;
  line-height: 16px;
  text-align: center;
  display: ${props => (props.hot ? 'block' : 'none')};
`
const Action = styled.div`
  height: 78%;
  overflow: hidden;
  overflow-y: auto;
`
const Contenting = data => {
  return (
    <div>
      <FillImg src={data.data.content}></FillImg>
    </div>
  )
}

const Template = data => {
  return (
    <Content>
      <Top>
        <Hot hot={data.data.hot}>热门</Hot>
        <FillImg src={data.data.bg}></FillImg>
      </Top>
      <Action>
        <Contenting data={data.data} />
      </Action>
    </Content>
  )
}

export default Template

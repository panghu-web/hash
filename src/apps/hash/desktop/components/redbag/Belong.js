import React from 'react'
import styled from 'styled-components'
import { CommonSpan } from '../Text'
import CONFIG from 'config'

const Img = {
  bg: require('../../assets/img/redbag/service.png'),
  close: require('../../assets/img/redbag/close.png')
}
const All = styled.div`
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2;
  display: ${props => (props.mask ? 'block' : 'none')};
`
const Box = styled.div`
  width: 100%;
  height: 344px;
  background: url(${Img.bg}) no-repeat;
  background-size: 100%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 3;
`
const Close = styled.div`
  width: 30px;
  height: 30px;
  background: url(${Img.close}) no-repeat;
  background-size: 100%;
  position: absolute;
  top: 50%;
  right: 50%;
  transform: translate(525%, -525%);
  z-index: 3;
`
const Center = styled.div`
  width: 60%;
  height: 100%;
  margin: 0 auto;
  padding-top: 34vw;
  box-sizing: border-box;
`
const TextBox = styled.div`
  width: 80%;
  margin: 0 auto;
  text-align: center;
  margin-bottom: 10px;
`
const Little = styled.img`
  display: block;
  width: 26vw;
  height: 26vw;
  margin: 0 auto;
`

const Belong = ({ changeModel }) => {
  return (
    <All mask="true" changeModel={changeModel}>
      <Box>
        <Center>
          <TextBox>
            <CommonSpan color="#ffffff" fontSize="12px">
              您已完成首次存款，扫描或长按二维码添加微信客服即可领取奖金
            </CommonSpan>
          </TextBox>
          <Little src={CONFIG.wechatPublicAccountImg} />
        </Center>
      </Box>
      <Close
        onClick={() => {
          changeModel('')
        }}
      />
    </All>
  )
}

export default Belong

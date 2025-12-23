import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import CenterFlex from '../Flex'
import { CommonSpan } from '../Text'
import { getRedBag } from 'slices/ws'
import Toast from '../Toast'
import { navigate } from '@reach/router'
const Img = {
  bg: require('../../assets/img/redModel/bg.png'),
  open: require('../../assets/img/redModel/open.png'),
  close: require('../../assets/img/redModel/close.png'),
  continue: require('../../assets/img/redModel/continue.png')
}

const LayoutBox = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  z-index: 5;
  left: 0;
  display: ${props => (props.show ? 'block' : 'none')};
  background: rgba(0, 0, 0, 0.6);
`
const CenterBox = styled.div`
  width: 100%;
  margin: 0 auto;
  height: 350px;
  position: absolute;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  background: url(${Img.bg}) left center no-repeat;
  background-size: 100% 100%;
`
const TextBox = styled.div`
  width: 40%;
  height: 160px;
  position: absolute;
  bottom: -20%;
  left: 50%;
  text-align: center;
  transform: translate(-50%, -50%);
`
const Close = styled.div`
  width: 30px;
  height: 30px;
  position: absolute;
  bottom: -15%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  background: url(${Img.close}) left center no-repeat;
  background-size: 100% 100%;
`
const Open = styled(CenterFlex)`
  width: 100px;
  height: 100px;
  margin: 0 auto;
  background: url(${Img.open}) left center no-repeat;
  background-size: 100% 100%;
`
const Continue = styled(CenterFlex)`
  width: 125px;
  height: 30px;
  margin: 0 auto;
  margin-top: 10px;
  background: url(${Img.continue}) left center no-repeat;
  background-size: 100% 100%;
`

const RedModel = () => {
  const dispatch = useDispatch()
  const { redEnvelope } = useSelector(state => state.ws)
  const red = redEnvelope !== null ? { red_id: redEnvelope.red_id } : {}
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (redEnvelope !== null) {
      setShow(true)
    }
  }, [redEnvelope])
  //const [show, setShow] = useState(true)
  const [money, setMoney] = useState('0')
  const [open, setOpen] = useState(false)
  return (
    <LayoutBox show={show}>
      <CenterBox>
        {open === false ? (
          <TextBox>
            <CommonSpan
              color="#fff"
              fontWeight="bold"
              fontSize="14px"
              mt="10px"
              style={{ display: 'block' }}
            >
              点击按钮可以开启
            </CommonSpan>
            <Open
              onClick={() => {
                dispatch(getRedBag(red))
                  .then(data => {
                    if (data.data.hasOwnProperty('envelope_money')) {
                      setMoney(data.data.envelope_money)
                      setOpen(!open)
                    } else {
                      Toast.fail(data.data.status)
                    }
                  })
                  .catch(console.warn)
              }}
            />
          </TextBox>
        ) : (
          <TextBox>
            <CommonSpan
              color="#fff"
              fontWeight="bold"
              fontSize="18px"
              mt="10px"
              style={{ display: 'block' }}
            >
              恭喜您获得红包
            </CommonSpan>
            <CommonSpan
              color="#fff"
              fontWeight="bold"
              fontSize="40px"
              mt="10px"
              style={{ display: 'block' }}
            >
              {money}
              <CommonSpan
                color="#fff"
                fontWeight="bold"
                fontSize="18px"
                ml="5px"
              >
                元
              </CommonSpan>
            </CommonSpan>
            <Continue
              onClick={() => {
                setShow(!show)
                navigate('/user/deposit')
              }}
            />
          </TextBox>
        )}
        <Close
          onClick={() => {
            setShow(!show)
          }}
        />
      </CenterBox>
    </LayoutBox>
  )
}

export default RedModel

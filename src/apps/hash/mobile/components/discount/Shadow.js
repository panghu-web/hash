import React, { useState } from 'react'
import styled from 'styled-components'
import CenterFlex, { BetweenFlex } from '../Flex'
import FillImg from '../Img'
import Button from '../Button'
import { navigate } from '@reach/router'
import Service from './Service'
import Template from './Template'
import { fetchActivity } from 'slices/jobs'
import { useDispatch } from 'react-redux'
import Toast from '../Toast'

const discountImg = {
  close: require('../../assets/img/user/cuo.png'),
  prev: require('../../assets/img/user/prev.png'),
  next: require('../../assets/img/user/next.png')
}

const All = styled.div`
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  display: ${props => (props.mark ? 'block' : 'none')};
`
const Contenting = styled.div`
  width: 80%;
  height: 90%;
  margin: 30px auto;
  background: rgb(34, 49, 90);
`
const BigBox = styled.div`
  width: 100%;
  height: 100%;
  overflow: hidden;
  position: relative;
`
const Close = styled.div`
  width: 11px;
  height: 11px;
  position: absolute;
  top: 5px;
  right: 5px;
  z-index: 1;
`
const Bottom = styled(BetweenFlex)`
  height: 15%;
  width: 100%;
`
const BLeft = styled(CenterFlex)`
  width: 10%;
  height: 100%;
`
const BCenter = styled(CenterFlex)`
  width: 60%;
  height: 100%;
`
const BRight = styled(CenterFlex)`
  width: 10%;
  height: 100%;
  text-align: right;
`
const Father = styled.div`
  height: 85%;
  width: ${props => props.length * 100 + '%'};
  transform: translateX(
    ${props => (-100 / props.length).toFixed(2) * props.currentIndex + '%'}
  );

  display: flex;
  ${props => props.showTransition && 'transition: all 0.3s'}
`
const Item = styled.div`
  height: 100%;
  width: ${props => props.width};
  box-sizing: border-box;
`
const handleOnTransitionEnd = (
  len,
  currentIndex,
  setCurrentIndex,
  setShowTransition
) => {
  if (currentIndex <= 0) {
    setShowTransition(false)
    setCurrentIndex(len - 2)
  } else if (currentIndex >= len - 1) {
    setShowTransition(false)
    setCurrentIndex(1)
  }
}
const handleChange = (
  flag,
  currentIndex,
  setCurrentIndex,
  setShowTransition
) => {
  setShowTransition(true)
  flag ? setCurrentIndex(currentIndex + 1) : setCurrentIndex(currentIndex - 1)
}

const Shadow = ({
  data,
  mark,
  handClose,
  currentIndex,
  setCurrentIndex,
  activity
}) => {
  const [showTransition, setShowTransition] = useState(true) //是否使用渐变
  data = [data[data.length - 1], ...data, data[0]]
  const dispatch = useDispatch()
  return (
    <All mark={mark ? 1 : 0} onClick={() => handClose()}>
      <Contenting>
        <BigBox>
          <Close onClick={() => handClose()}>
            <FillImg src={discountImg.close} />
          </Close>
          <Father
            onClick={event => event.stopPropagation()}
            length={data.length}
            showTransition={showTransition}
            currentIndex={currentIndex}
            onTransitionEnd={() =>
              handleOnTransitionEnd(
                data.length,
                currentIndex,
                setCurrentIndex,
                setShowTransition
              )
            }
          >
            {data.map((item, index) => (
              <Item key={index} width={(100 / data.length).toFixed(2) + '%'}>
                {item.key === 'Service' ? <Service /> : <Template {...item} />}
              </Item>
            ))}
          </Father>
          <Bottom>
            <BLeft
              onClick={event => {
                event.stopPropagation()
                handleChange(
                  false,
                  currentIndex,
                  setCurrentIndex,
                  setShowTransition
                )
              }}
            >
              <FillImg src={discountImg.prev} width="10px" height="18px" />
            </BLeft>
            <BCenter>
              <Button
                variant="primary"
                fontSize="16px"
                style={{ border: 'none', color: 'rgb(62, 20, 1)' }}
                onClick={event => {
                  event.stopPropagation()
                  //window._open('https://hd.vns1k.com/', '_blank')
                  if (activity) {
                    dispatch(fetchActivity(activity))
                      .then(res => {
                        Toast.info(res.data)
                      })
                      .catch(e => {
                        Toast.info(e.message || '未知错误')
                      })
                  } else {
                    navigate('/user/deposit')
                  }
                }}
              >
                立即参加
              </Button>
            </BCenter>
            <BRight
              onClick={event => {
                event.stopPropagation()
                handleChange(
                  true,
                  currentIndex,
                  setCurrentIndex,
                  setShowTransition
                )
              }}
            >
              <FillImg src={discountImg.next} width="10px" height="18px" />
            </BRight>
          </Bottom>
        </BigBox>
      </Contenting>
    </All>
  )
}

export default Shadow

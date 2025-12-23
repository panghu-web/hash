/**钱包列表 */
import React from 'react'
import styled from 'styled-components'
import { CommonSpan } from '../Text'
import { StartFlex, BetweenFlex, AroundFlex } from '../Flex'
import FillImg from '../Img'
import { getEwallet, setDefaultCard, setActiveUsdt } from 'slices/card'
import { useDispatch } from 'react-redux'

const Imgs = {
  Mix: require('../../assets/img/withdraw/MIXPAY.jpg'),
  币安: require('../../assets/img/withdraw/bian.jpg'),
  中币: require('../../assets/img/withdraw/zb.jpg'),
  OKCOIN: require('../../assets/img/withdraw/OKCOIN.jpg'),
  火币: require('../../assets/img/withdraw/hb.jpg'),
  Mobi: require('../../assets/img/withdraw/Mobi.jpg'),
  其他: require('../../assets/img/withdraw/other.jpg'),
  自定义: require('../../assets/img/withdraw/self.jpg')
}

const Content = styled.div`
  width: 100%;
  height: auto;
  padding: 0 10px;
  box-sizing: border-box;
`
const Center = styled.div`
  height: auto;
  max-height: 240px;
  width: 100%;
  overflow: hidden;
  overflow-y: auto;
`
const CenterItem = styled(StartFlex)`
  height: 40px;
  width: 100%;
`

const ListBag = ({ ewallet, setType }) => {
  const data = ewallet.ewallets || []
  const dispatch = useDispatch()
  return (
    <Content
      onClick={event => {
        event.stopPropagation()
      }}
    >
      <Center>
        {data.map((item, index) => (
          <CenterItem key={index}>
            <BetweenFlex>
              <AroundFlex
                style={{ width: '85%' }}
                onClick={() => {
                  if (!item.default) {
                    dispatch(setDefaultCard(item.id))
                      .then(() => {
                        dispatch(getEwallet())
                          .then(() => {
                            setType({ show: false })
                          })
                          .catch(console.wran)
                      })
                      .catch(console.warn)
                  }
                }}
              >
                <FillImg
                  src={Imgs[item.platform] || Imgs['自定义']}
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '50%'
                  }}
                />
                <CommonSpan
                  ml="1"
                  color={item.default ? 'active' : 'silver'}
                  fontSize="12px"
                  width="25%"
                  style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}
                >
                  {item.platform}({' '}
                  {item.protocol && item.protocol.toLocaleUpperCase()})
                </CommonSpan>
                <CommonSpan
                  ml="2"
                  color={item.default ? 'active' : 'silver'}
                  fontSize="12px"
                  width="60%"
                  style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    flex: '1'
                  }}
                >
                  {item.address}
                </CommonSpan>
              </AroundFlex>
              <CommonSpan
                color="silver"
                width="10%"
                ml="1"
                fontSize="12px"
                onClick={() => {
                  dispatch(setActiveUsdt(item))
                  setType({ show: true, value: 'update' })
                }}
              >
                修改
              </CommonSpan>
            </BetweenFlex>
          </CenterItem>
        ))}
      </Center>
    </Content>
  )
}

export default ListBag

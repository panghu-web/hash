/**
 * 认证中心提示完善框
 */

import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
//import { CommonSpan } from '../Text'
import CenterFlex, { BetweenFlex, StartFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Icon from '../IconFont'

const Layout = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  z-index: 5;
  left: 0;
  display: ${props => (props.show ? 'block' : 'none')};
  background: rgba(0, 0, 0, 0.3);
`
const Box = styled.div`
  background-color: #fff;
  border-radius: 10px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  width: 80%;
`
const Header = styled(BetweenFlex)`
  height: 40px;
  padding: 0 10px;
`
const LeftHeader = styled.div`
  height: 40px;
  text-align: left;
  line-height: 40px;
`
const RightHeader = styled.div`
  width: 20px;
  height: 20px;
`
const Center = styled.div`
  width: 95%;
  padding: 10px 0;
  margin: 0 auto;
`
const Tip = styled(StartFlex)`
  height: 40px;
`
const ItemBox = styled.div``
const Item = styled(BetweenFlex)`
  height: 40px;
`
const Bottom = styled(CenterFlex)`
  height: 40px;
  background: ${p => p.theme.colors.active};
  border-radius: 0 0 10px 10px;
`
const ContentBox = ({ setOpen, setActiveTab, jump }) => {
  const { phone_confirmed, wp_confirmed, ident_confirmed } = useSelector(
    state => state.user
  )
  const list = [
    {
      name: '手机认证',
      bind: phone_confirmed,
      tab: 'phone',
      id: 'phone_block'
    },
    {
      name: '身份认证',
      bind: ident_confirmed,
      tab: 'ident',
      id: 'ident_block'
    },
    {
      name: '设置取款密码',
      bind: wp_confirmed,
      tab: 'wp',
      id: 'ident_block'
    }
  ]
  return (
    <Box>
      <Header>
        <LeftHeader>
          <CommonSpan color="active" fontSize="16px">
            温馨提示
          </CommonSpan>
        </LeftHeader>
        <RightHeader onClick={() => setOpen(false)}>
          <Icon className="icon-cuo" color="dark-gray" />
        </RightHeader>
      </Header>
      <Center>
        <Tip>
          <CommonSpan color="silver" fontSize="12px">
            为了保障您的账户取款安全，您需要完善一下信息：
          </CommonSpan>
        </Tip>
        <ItemBox>
          {list.map((i, k) => (
            <Item key={k}>
              <CommonSpan color="light-silver" fontSize="12px">
                {i.name}
              </CommonSpan>
              <CommonSpan
                color={i.bind ? 'active' : 'silver'}
                fontSize="12px"
                onClick={() => {
                  if (!i.bind) {
                    navigate(`/user/certification`)
                    setActiveTab(i.tab)
                    jump(i.tab)
                    setOpen(false)
                  }
                }}
              >
                {i.bind ? '已认证' : '待认证>'}
              </CommonSpan>
            </Item>
          ))}
        </ItemBox>
      </Center>
      <Bottom
        onClick={() => {
          setOpen(false)
        }}
      >
        <CommonSpan color="white" fontSize="12px">
          立即完善
        </CommonSpan>
      </Bottom>
    </Box>
  )
}
const NewCompleteModel = ({ open, setOpen, setActiveTab, jump }) => {
  return (
    <Layout show={open}>
      <ContentBox setOpen={setOpen} setActiveTab={setActiveTab} jump={jump} />
    </Layout>
  )
}

export default NewCompleteModel

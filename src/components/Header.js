import React from 'react'
import styled from 'styled-components'
import IconFont from 'components/IconFont'
import { CenterFlex, StartFlex, Text } from 'components/El'
import useService from 'hooks/useService'
import { navigate } from '@reach/router'
import Flex from './Flex'

export const HeaderBox = styled.div`
  position: fixed;
  top: 0;
  width: 100%;
  height: 44px;
  max-width: 500px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: row;
  box-sizing: border-box;
  z-index: 4;
  background: ${props => props.bgc || props.theme.colors.white};
`
const HeaderTitleLayout = styled.div`
  width: 70%;
  height: 100%;
  text-align: center;
  line-height: 44px;
  position: relative;
  font-size: ${props => props.fs || '16px'};
  color: ${props =>
    props.color
      ? props.color
      : props.light
      ? props.theme.colors.white
      : props.theme.colors.active};
`
//返回上一步箭头
export const GoBack = ({
  active = true,
  color,
  fs = '16px',
  style = {},
  handleClick = () => window.history.go(-1)
}) => (
  <StartFlex
    width="15%"
    alignItems="center"
    onClick={handleClick}
    style={style}
  >
    <IconFont
      className="icon-fanhui"
      style={{ fontSize: fs, marginLeft: '10px' }}
      color={color}
      active={active}
    />
  </StartFlex>
)
const HideGoBack = ({ active = true, color, fs = '16px', style = {} }) => (
  <StartFlex width="15%" alignItems="center" style={style}>
    <IconFont
      className="icon-fanhui"
      style={{ fontSize: fs, marginLeft: '10px' }}
      color={'transparent'}
      active={active}
    />
  </StartFlex>
)

//标题
export const HeaderTitle = ({ title, light, color, fs }) => (
  <HeaderTitleLayout light={light} color={color} fs={fs}>
    {title}
  </HeaderTitleLayout>
)

const ServiceModalButton = ({ color = '#4080FF' }) => {
  const { handleOpenServiceModel } = useService()
  return (
    <IconFont
      onClick={() => handleOpenServiceModel()}
      className="icon-kefu"
      style={{ fontSize: '20px', marginRight: '0px', color }}
    />
  )
}
export const Header = ({
  title,
  hideBack = false,
  bgc = 'white',
  textColor = '#333',
  serverColor = '#4080FF',
  right = null,
  left = null,
  handleClick
}) => (
  <HeaderBox bgc={bgc}>
    {left || !hideBack ? (
      <GoBack
        color={textColor}
        active={false}
        fs="14px"
        handleClick={handleClick}
      />
    ) : (
      <HideGoBack color={textColor} active={false} fs="14px" />
    )}
    <HeaderTitle color={textColor} title={title} fs="14px" />
    <div
      style={{
        position: 'absolute',
        right: '10px',
        top: '10px',
        minWidth: '20px',
        width: 'auto'
      }}
    >
      {right || <ServiceModalButton color={serverColor} />}
    </div>
  </HeaderBox>
)

export const FormHeader = ({ title = 'title', handleClick }) => {
  return (
    <CenterFlex
      height="44px"
      style={{
        position: 'fixed',
        maxWidth: '500px',
        top: 0,
        zIndex: 1,
        left: '50%',
        transform: 'translateX(-50%)'
      }}
    >
      <Text color="#575e71" fontWeight="600" fontSize="16px">
        {title}
      </Text>
      <IconFont
        onClick={() => {
          handleClick ? handleClick() : navigate(-1)
        }}
        className="icon-guanbi"
        color="#909fbb"
        style={{
          fontSize: '20px',
          position: 'absolute',
          right: '10px'
        }}
      />
    </CenterFlex>
  )
}

const BorderBottom = styled.div`
  padding-bottom: 20px;
  border-bottom: 1px solid #e7ebf9;
  width: 100%;
  margin-bottom: 20px;
`
export const TitleTop = ({
  title,
  titleTop = '安全中心',
  link = '/user/safety'
}) => (
  <div style={{ marginBottom: '20px' }}>
    <BorderBottom>
      <Text color={'#575e71'} fontSize={'20px'}>
        {titleTop}
      </Text>
    </BorderBottom>
    <Flex
      justifyContent={'space-between'}
      style={{ padding: '0 40px', width: '100%' }}
    >
      <Text color={'#575e71'} fontSize={'18px'}>
        {title}
      </Text>
      <Text>
        <IconFont
          className="icon-fanhui"
          style={{ fontSize: '16px', marginLeft: '10px' }}
          color={'#5180f6'}
        />
        <Text
          color={'#5180f6'}
          fontSize={'16px'}
          style={{ cursor: 'pointer' }}
          onClick={() => {
            navigate(link)
          }}
        >
          返回{titleTop}
        </Text>
      </Text>
    </Flex>
  </div>
)

export const TitleTopBorder = ({ titleTop = '安全中心' }) => (
  <div style={{ marginBottom: '20px' }}>
    <BorderBottom>
      <Text color={'#575e71'} fontSize={'20px'}>
        {titleTop}
      </Text>
    </BorderBottom>
  </div>
)

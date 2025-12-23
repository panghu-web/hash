import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-components'
// import { Container } from 'components/Layout'
import {
  CubeGrid,
  FadingCircle,
  ThreeBounce,
  WaveLoading,
  RotaingPlane,
  Circle
} from 'styled-spinkit'
import { ColumnCenterFlex, Text } from './El'

const Main = styled(ColumnCenterFlex)`
  min-height: 100vh;
  .spinner {
    margin: 0;
    color: #4080ff;
  }
`
const Layout = styled.div`
  display: ${props => (props.visible ? 'block' : 'none')};
  position: fixed;
  width: 150px;
  height: 150px;
  z-index: 5;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
`
const Layout2 = styled.div`
  position: ${p => p.relativeParent || 'fixed'};
  width: 100%;
  height: 100%;
  z-index: 500;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  // max-width: 500px;
`
const components = {
  wave: WaveLoading,
  cube: CubeGrid,
  circle: FadingCircle,
  plane: RotaingPlane,
  three: ThreeBounce
}

const Loading = ({
  name = 'circle',
  size = 40,
  color = '#4080FF',
  ...props
}) => {
  const Component = components[name]
  return (
    // <Container>
    <Main {...props}>
      <Component className={'spinner'} size={size} color={'#4080FF'} />
    </Main>
    // </Container>
  )
}

Loading.defaultProps = {
  name: 'circle',
  size: 40,
  color: '#fff'
}

Loading.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.number.isRequired,
  color: PropTypes.string.isRequired
}

const LoadingBox = styled(ColumnCenterFlex)``

export const LoadingWithText = ({
  text = '加载中',
  iconProps = {
    mr: 1,
    size: 14
  }
}) => (
  <LoadingBox>
    <Loading {...iconProps} />
    <Text variant={'small'}>{text}</Text>
  </LoadingBox>
)

LoadingWithText.defaultProps = {
  text: '加载中',
  iconProps: {
    mr: 1,
    size: 14
  }
}

LoadingWithText.propTypes = {
  text: PropTypes.string.isRequired,
  iconProps: PropTypes.object.isRequired
}

export const ListLoading = ({
  relativeParent = 'fixed',
  text = 'loading',
  color = '#4080FF'
}) => (
  <Layout2 relativeParent={relativeParent}>
    <Layout visible>
      <Circle size="40" color={color} />
      <Text color={color} fontWeight="bold">
        {text}
      </Text>
    </Layout>
  </Layout2>
)

const BackgroundLayout = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  z-index: -2;
`
export const MainLoading = () => (
  <Layout visible>
    <BackgroundLayout />
    <Circle size="40" color="#4080FF" />
  </Layout>
)

export default Loading

/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */
import styled from 'styled-components'
import {
  space,
  width,
  fontSize,
  color,
  layout,
  flexbox,
  border,
  position,
  typography
} from 'styled-system'
import withActive from 'hoc/withActive'

//主轴侧轴均居中弹性盒
const CenterFlex = styled.div`
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${layout};
  ${flexbox};
  ${border};
  ${position};
  ${typography};
  display: flex;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
`
CenterFlex.defaultProps = {
  width: '100%',
  height: '100%'
}

//主轴为y轴
const Column = styled.div`
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${layout};
  ${flexbox};
  ${border};
  ${position};
  ${typography};
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
`
Column.defaultProps = {
  width: '100%',
  height: '100%'
}
export const ColumnFlex = withActive(Column)

const Between = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${layout};
  ${flexbox};
  ${border};
  ${position};
  ${typography};
`
Between.defaultProps = {
  width: '100%',
  height: '100%'
}

export const BetweenFlex = withActive(Between)

const Around = styled.div`
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${layout};
  ${flexbox};
  ${border};
  ${position};
  ${typography};
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-sizing: border-box;
`
Around.defaultProps = {
  width: '100%',
  height: '100%'
}
export const AroundFlex = withActive(Around)

const Start = styled.div`
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${layout};
  ${flexbox};
  ${border};
  ${position};
  ${typography};
  display: flex;
  justify-content: flex-start;
  align-items: center;
  box-sizing: border-box;
`
Start.defaultProps = {
  width: '100%',
  height: '100%'
}
export const StartFlex = withActive(Start)

export default withActive(CenterFlex)

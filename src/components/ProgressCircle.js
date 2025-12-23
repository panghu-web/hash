import React, { useState, useReducer, useEffect, useMemo } from 'react'
import styled, { keyframes } from 'styled-components'

const renderStrokeDasharray = strokeDasharray => keyframes`
    from {
      stroke-dasharray: ${strokeDasharray};
    }
    to {
      stroke-dasharray: 106 107;
    }
`

const Layout = styled.div`
  position: relative;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
    'Hiragino Sans GB', 'Microsoft YaHei', 'Helvetica Neue', Helvetica, Arial,
    sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
  .my-progress-bar {
    width: 100%;
    position: relative;

    .circle-bg {
      stroke: #f4f1f1;
      fill: none;
    }
    .circle-path {
      fill: none;
      stroke-linecap: round;
      transform: rotate(-90deg);
      transform-origin: center;
      stroke-dasharray: 0 107;
      animation: ${p => renderStrokeDasharray(p.strokeDasharray)}
        ${p => p.seconds}s linear 0s infinite backwards;
    }
    .progress-text {
      fill: #000;
      text-anchor: middle;
      dominant-baseline: middle;
      font-size: 14px;
      font-weight: 500;
    }
  }

  .my-progress-content {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
`

const configure = {
  viewPortWidth: 44,
  viewPortHeight: 44,
  circleStrokeWidth: 5
}

const getViewBox = (width, height) => `0 0 ${width} ${height}`
const getPercentage = number => (number > 100 ? 100 : number < 0 ? 0 : number)

const initialState = {
  circle: {
    cx: configure.viewPortWidth / 2,
    cy: configure.viewPortHeight / 2,
    r: configure.viewPortWidth / 2 - configure.circleStrokeWidth,
    strokeWidth: configure.circleStrokeWidth
  },
  svg: {
    width: configure.viewPortWidth,
    height: configure.viewPortHeight,
    viewPortWidth: configure.viewPortWidth,
    viewPortHeight: configure.viewPortHeight
  },
  strokeDasharray: '0 107'
}

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_STROKE':
      return { ...state, strokeDasharray: action.payload }
    default:
      return state
  }
}

const ProgressCircle = ({
  created,
  width,
  height,
  strokeColor,
  isTextShown,
  seconds,
  secondsValue,
  blockSpace,
  children
}) => {
  const initDate = new Date(created).getTime()
  const [number, setNumber] = useState(
    ((Date.now() - initDate) / (blockSpace * 3 * 1000)) * 100
  )
  const [sec, setSec] = useState(secondsValue)
  useEffect(() => {
    const cur = Date.now()
    setNumber(((cur - initDate) / (blockSpace * 1000)) * 100)
    setSec(Math.ceil(blockSpace - (cur - initDate) / 1000))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initDate])
  const [{ circle, svg, strokeDasharray }, dispatch] = useReducer(
    reducer,
    initialState
  )
  const getStoke = useMemo(() => {
    const percentage = getPercentage(number)
    const perimeter = Math.PI * 2 * circle.r
    const path = Math.floor((perimeter * percentage) / 100)
    const fPerimeter = Math.ceil(perimeter)
    return `${path} ${fPerimeter}`
  }, [number, circle.r])

  useEffect(() => {
    dispatch({ type: 'SET_STROKE', payload: getStoke })
  }, [getStoke])
  return (
    <Layout strokeDasharray={strokeDasharray} seconds={sec + 1}>
      <div>
        <svg
          className="my-progress-bar"
          viewBox={getViewBox(svg.viewPortWidth, svg.viewPortHeight)}
          width={width || svg.width}
          height={height || svg.height}
        >
          <circle className="circle-bg" {...circle}></circle>
          <circle
            className="circle-path"
            {...circle}
            onAnimationEnd={() => {}}
            style={{
              // strokeDasharray: strokeDasharray,
              stroke: strokeColor || '#5116d0'
            }}
          ></circle>
          {isTextShown && (
            <text className="progress-text" x={circle.cx} y={circle.cy}>
              {/* {getPercentage(number)}  */}
              {seconds}
            </text>
          )}
        </svg>
      </div>
      <div className="my-progress-content">{children}</div>
    </Layout>
  )
}

export default ProgressCircle

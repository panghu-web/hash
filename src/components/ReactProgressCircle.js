import React from 'react'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

export default ({ value = 0, text = '', pathTransitionDuration = 1 }) => {
  return (
    <CircularProgressbar
      value={value}
      maxValue={1}
      minValue={0}
      text={text}
      counterClockwise={false}
      strokeWidth={12}
      styles={buildStyles({
        textSize: '32px',
        strokeLinecap: 'butt',
        pathTransitionDuration,
        textColor: '#000',
        trailColor: '#f4f1f1',
        pathColor: '#4080FF'
      })}
    />
  )
}

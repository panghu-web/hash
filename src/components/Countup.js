import React, { useRef, useEffect } from 'react'
import { useCountUp } from 'react-countup'

const Countup = ({
  name,
  start = 0,
  end,
  delay = 0,
  Component,
  decimals = 2,
  duration = 1,
  separator = ','
}) => {
  const previousEnd = useRef(0)
  const countupNum = useCountUp({
    ref: `countup-${name}`,
    start,
    end,
    duration,
    decimals,
    separator,
    delay
  })

  useEffect(() => {
    if (previousEnd.current !== end) {
      countupNum.start()
    }
  }, [countupNum, end])

  useEffect(() => {
    previousEnd.current = end
  }, [end])

  return <Component id={`countup-${name}`} />
}

export default Countup

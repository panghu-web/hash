import React from 'react'
import { useState, useEffect } from 'react'
import { Text } from 'components/El'
import { calculateTimeLeft, formatCountdown } from 'utils'

export default function Countdown({ endTime }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(endTime))

  useEffect(() => {
    let animationFrame

    const updateCountdown = () => {
      const remaining = calculateTimeLeft(endTime)
      setTimeLeft(remaining)

      if (remaining.total > 0) {
        animationFrame = requestAnimationFrame(updateCountdown)
      }
    }

    animationFrame = requestAnimationFrame(updateCountdown)

    return () => {
      cancelAnimationFrame(animationFrame)
    }
  }, [endTime])

  return (
    <Text color="#6476a0" fontSize="12px">
      {formatCountdown(timeLeft)}
    </Text>
  )
}

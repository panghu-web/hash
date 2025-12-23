import React, { useState } from 'react'
// import { navigate } from '@reach/router'
import CenterFlex from './Flex'
import FillImg from './Img'
import Countdown from 'react-countdown'
import useTgGroup from 'hooks/useTgGroup'
// import useCheckBinding from 'hooks/useCheckBinding'

const envelopeImg = require('assets/envelope/envelope.gif')

const Envelope = () => {
  const { gotoTgGroup, red_envelope_center } = useTgGroup()
  // const { handleCheckBindingDangerous } = useCheckBinding()
  const [visible] = useState(true)
  const [countdownKey, setCountdownKey] = useState(false)
  return visible && red_envelope_center ? (
    <CenterFlex
      height="80px"
      width="60px"
      style={{
        position: 'fixed',
        right: '15px',
        bottom: '120px',
        zIndex: '10'
      }}
      onClick={() => {
        gotoTgGroup()
        // handleCheckBindingDangerous(() => {
        //   navigate(`/user/envelope?tabIndex=EnvelopeForm`)
        // })
      }}
    >
      <FillImg src={envelopeImg} height="auto" width="60px" />
      <CenterFlex
        height="80px"
        width="60px"
        style={{
          position: 'absolute',
          right: '0',
          bottom: '-30px',
          zIndex: '10',
          color: '#fff',
          fontSize: '12px'
        }}
      >
        <Countdown
          key={countdownKey}
          daysInHours={true}
          date={Date.now() + 900000}
          onComplete={() => {
            setCountdownKey(key => !key)
          }}
        />
      </CenterFlex>
    </CenterFlex>
  ) : null
}
export default Envelope

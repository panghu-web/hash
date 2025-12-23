import React from 'react'
import { StepCredential } from '../../pages/user/Deposit'
import CenterFlex from '../Flex'
import CommonSpan from '../Text'

const Order = ({ original, setDetailFlag }) => {
  if (JSON.stringify(original.credential) === '{}') {
    return (
      <CenterFlex
        justifyContent="center"
        alignItems="center"
        style={{ height: '100%' }}
      >
        <CommonSpan color="emperor" fontSize="16px">
          尚未查询到订单信息
        </CommonSpan>
      </CenterFlex>
    )
  }
  const credential = { url: '', meta: {}, ...original.credential }
  const recharge = original
  const handleNext = () => {
    setDetailFlag(false)
  }
  const resetJump = () => {
    setDetailFlag(false)
  }
  const setStep = () => {
    setDetailFlag(false)
  }
  const channel = {}
  const actualAmount = 0
  return (
    <StepCredential
      credential={credential}
      recharge={recharge}
      setStep={setStep}
      handleNext={handleNext}
      resetJump={resetJump}
      channel={channel}
      actualAmount={actualAmount}
    />
  )
}
export default Order

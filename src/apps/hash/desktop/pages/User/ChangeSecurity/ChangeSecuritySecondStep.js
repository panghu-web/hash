import React from 'react'
import { StartFlex } from 'components/El'
import { ChangeSecuritySecondStepContent } from 'components/Security'
import { useLocation } from '@reach/router'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'

const ChangeSecuritySecondStep = () => {
  const location = useLocation()
  const security_key = location.state?.security_key
  return (
    <UserPageLayout>
      <UserHeader title="更换密保" />
      <StartFlex
        flexDirection="column"
        width="460px"
        height="auto"
        margin="0 auto"
      >
        <ChangeSecuritySecondStepContent security_key={security_key} />
      </StartFlex>
    </UserPageLayout>
  )
}
export default ChangeSecuritySecondStep

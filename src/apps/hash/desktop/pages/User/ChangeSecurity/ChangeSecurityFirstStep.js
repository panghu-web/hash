import React from 'react'
import { StartFlex } from 'components/El'
import { ChangeSecurityFirstStepContent } from 'components/Security'
import UserHeader from '../../../components/desktop/UserHeader'
import UserPageLayout from '../../../components/desktop/UserPageLayout'
import withData from 'hoc/withData'
import { ListLoading } from 'components/Loading'
import { fetchMySecurityQuestion } from 'slices/user'

const ChangeSecurityFirstStep = () => {
  return (
    <UserPageLayout>
      <UserHeader title="更换密保" />
      <StartFlex
        flexDirection="column"
        width="460px"
        height="auto"
        margin="0 auto"
      >
        <ChangeSecurityFirstStepContent />
      </StartFlex>
    </UserPageLayout>
  )
}
export default withData({
  action: fetchMySecurityQuestion,
  Loading: ListLoading
})(ChangeSecurityFirstStep)

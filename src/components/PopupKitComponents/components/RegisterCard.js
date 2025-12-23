import React from 'react'
import styled from 'styled-components'
import { CenterFlex, Text, ColumnFlex, Img } from 'components/El'
import Logo from 'components/Logo'
const IMAGES = {
  successBottom: require('assets/register/registerSuccessBottom.jpg')
}
const CardContainer = styled(ColumnFlex)`
  background: #fff;
  border-radius: 8px;
  width: 300px;
  padding: 10px;
  position: fixed;
  left: -9999px; // 将组件放在视图外
  top: 0;
`

const InfoItem = styled(CenterFlex)`
  flex-direction: column;
  border-bottom: 1px solid #e7ebf9;
  padding: 10px 0;
  gap: 10px;
`

const RegisterCard = React.forwardRef(({ values, domain }, ref) => {
  const { username = '', password = '' } = values || {}

  return (
    <CardContainer ref={ref}>
      <CenterFlex
        flexDirection="column"
        style={{
          gap: '10px'
        }}
      >
        <Logo width="28px" height="auto" fontSize="20px" />
        <Text fontSize="16px">以下是您的账户资料</Text>
        <Text fontSize="14px">请妥善保管，切勿轻易泄漏给他人</Text>
      </CenterFlex>
      <InfoItem>
        <Text>账号</Text>
        <Text color="active">{username}</Text>
      </InfoItem>
      <InfoItem>
        <Text>密码</Text>
        <Text color="active">{password}</Text>
      </InfoItem>
      <InfoItem>
        <Text>域名</Text>
        <Text color="active">{domain}</Text>
      </InfoItem>
      <Img
        src={IMAGES.successBottom}
        alt="注册成功"
        style={{ width: '100%', height: 'auto' }}
      />
    </CardContainer>
  )
})

export default RegisterCard

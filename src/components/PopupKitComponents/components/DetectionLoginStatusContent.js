import { navigate } from '@reach/router'
import { ColumnFlex, Img, Text, BetweenFlex, Button } from 'components/El'
import withLogout from 'hoc/withLogout'
import React from 'react'
const WithLogoutButton = withLogout(Button)
export default ({ hideClick, extra }) => {
  console.log(extra)
  return (
    <ColumnFlex height="auto" padding="10px 20px">
      <Img
        src={require('assets/icons/warning.png')}
        width="auto"
        height="auto"
      />
      <Text color="#333" margin="15px 0">
        注册账号需要先登出,是否登出
      </Text>
      <BetweenFlex
        style={{
          gap: '10px'
        }}
        height="auto"
      >
        <Button
          onClick={() => {
            hideClick()
            navigate('/')
          }}
          bg="#24b3a2"
        >
          <Text color="#fff">取消</Text>
        </Button>
        <WithLogoutButton
          color="#fff"
          ml="10px"
          bg="active"
          onClick={() => {
            hideClick()
          }}
        >
          <Text fontSize="12px" lineHeight="24px" ml="4px">
            确认
          </Text>
        </WithLogoutButton>
      </BetweenFlex>
    </ColumnFlex>
  )
}

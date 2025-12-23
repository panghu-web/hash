/**
 * 申请域名成功显示
 */

import React from 'react'
import styled from 'styled-components'
import MessageModel from './MessageModel'
import { CommonSpan, TextHelp } from '../Text'
import Button from '../Button'
import CenterFlex, { BetweenFlex } from '../Flex'

const Layout = styled.div`
  width: 90%;
`
const ContentsLayout = styled.div`
  width: 100%;
  padding: 20px 10px 10px;
  box-sizing: border-box;
  background: rgba(15, 30, 62, 0.6);
`
const ButtonBox = styled(BetweenFlex)`
  width: 100%;
  height: 30px;
  margin: 25px 0 10px;
`
const Box = styled(CenterFlex)`
  width: 45%;
`
// const Contents = ({ data, CloseModel, ConfirmModel }) => {
//   return (
//     <ContentsLayout>
//       <TextHelp textAlign="center">
//         <CommonSpan color="#e4e4e">您申请的专属域名地址为：</CommonSpan>
//       </TextHelp>
//       <TextHelp textAlign="center">
//         <CommonSpan color="#edcc5e">{data}.vip</CommonSpan>
//       </TextHelp>
//       <ButtonBox>
//         <Box>
//           <Button variant="secondary" onClick={() => CloseModel()}>
//             返回
//           </Button>
//         </Box>
//         <Box>
//           <Button
//             variant="secondary"
//             style={{ border: 'none', background: '#edcc5e', color: '#5d2c14' }}
//             onClick={() => ConfirmModel()}
//           >
//             确定
//           </Button>
//         </Box>
//       </ButtonBox>
//     </ContentsLayout>
//   )
// }
const Contents = ({ data, CloseModel, ConfirmModel }) => {
  return (
    <ContentsLayout>
      <TextHelp textAlign="center">
        <CommonSpan color="#e4e4e">域名申请已提交！</CommonSpan>
      </TextHelp>
      <ButtonBox>
        <Box>
          <Button variant="secondary" onClick={() => CloseModel()}>
            返回
          </Button>
        </Box>
        <Box>
          <Button
            variant="secondary"
            style={{ border: 'none', background: '#edcc5e', color: '#5d2c14' }}
            onClick={() => ConfirmModel()}
          >
            确定
          </Button>
        </Box>
      </ButtonBox>
    </ContentsLayout>
  )
}

const DomainSuccess = ({
  mask,
  hideMaskClick,
  CloseModel,
  ConfirmModel,
  data
}) => (
  <Layout>
    <MessageModel
      CloseModel={CloseModel}
      ConfirmModel={ConfirmModel}
      data={data}
      mask={mask}
      title="提示"
      Contents={Contents}
      buttonShow={false}
      hideMaskClick={() => hideMaskClick()}
      hideClick={() => hideMaskClick()}
      style={{ width: '90%', height: 'auto' }}
    />
  </Layout>
)

export default DomainSuccess

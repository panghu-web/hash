import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { styleCommon } from 'components/PopupKit'
import styled from 'styled-components'
import { CenterFlex, Text, ColumnFlex, Button, Flex } from 'components/El'

const Container = styled(ColumnFlex)`
  padding: 10px;
  background: #fff;
  border-radius: 12px;
  width: 100%;
`

const Description = styled(Text)`
  font-size: 14px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 20px;
  text-align: left;
`

const RuleGrid = styled(Flex)`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 30px;
`

const RuleItem = styled(CenterFlex)`
  background: #f5f5f5;
  border-radius: 6px;
  padding: 6px 8px;
  font-size: 14px;
  color: rgba(87, 94, 113, 1);
  text-align: center;
`

const ConfirmButton = styled(Button)`
  color: white;
  border-radius: 8px;
  height: 44px;
  font-size: 14px;
  font-weight: 500;
  width: 100%;
  border: none;
  cursor: pointer;
`

const HashGameList = () => {
  const dispatch = useDispatch()

  const handleConfirm = () => {
    dispatch(setVisible(false))
  }

  return (
    <Container>
      <Description>
        以下哈希游戏不支持交易所钱包，请使用去中心化钱包：
      </Description>

      <RuleGrid>
        <RuleItem>和值单双</RuleItem>
        <RuleItem>尾数单双</RuleItem>
        <RuleItem>1分彩单双</RuleItem>
        <RuleItem>3分彩单双</RuleItem>
        <RuleItem>5分彩单双</RuleItem>
        <RuleItem>幸运哈希</RuleItem>
        <RuleItem>幸运庄闲</RuleItem>
        <RuleItem>牛牛</RuleItem>
        <RuleItem>五张牛牛</RuleItem>
        <RuleItem>尾数大小</RuleItem>
      </RuleGrid>

      <ConfirmButton bg="active" onClick={handleConfirm}>
        我知道了
      </ConfirmButton>
    </Container>
  )
}

// 哈希游戏列表
const HashGameListModal = () => {
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'HashGameList'

  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={'哈希游戏列表'}
      buttonShow={false}
      extra={extra}
      Contents={HashGameList}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        ...styleCommon,
        zIndex: 20,
        background: 'rgba(0, 0, 0, 0.5)'
      }}
    />
  ) : null
}

export default HashGameListModal

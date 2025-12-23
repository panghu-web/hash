/**
 * 下拉选择
 */

import React from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import { MessageModelBottom } from './MessageModel'
import { BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import Icon, { BankLogo } from '../IconFont'

const MainLayout = styled.div`
  width: 100%;
  height: 246px;
  padding: 0 10px;
  box-sizing: border-box;
  overflow-y: scroll;
`
const ItemContent = styled(BetweenFlex)`
  height: 40px;
  border-bottom: 1px solid ${p => p.theme.colors.borderDark};
  color: ${props =>
    props.active
      ? props.theme.colors.active
      : props.theme.colors['light-silver']};
`

const Item = ({
  open_bank,
  open_bank_name,
  last4,
  id,
  optionClick,
  setMask,
  defaultCardData
}) => (
  <ItemContent
    onClick={() => {
      optionClick(id)
      setMask(false)
    }}
    active={defaultCardData.last4 === last4}
  >
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <BankLogo
        style={{
          fontSize: '18px !important',
          margin: '0'
        }}
        code={open_bank}
      />
      <CommonSpan fontSize="12px" ml="2">
        {open_bank_name}
      </CommonSpan>
      <CommonSpan fontSize="12px">({last4})</CommonSpan>
    </div>
    <Icon
      className={
        defaultCardData.last4 === last4 ? 'icon-yuanxingxuanzhong' : 'icon-yuan'
      }
      style={{ fontSize: '18px!important' }}
    />
  </ItemContent>
)

const Main = ({ data, optionClick, setMask, defaultCardData }) => (
  <MainLayout>
    {data.map((s, i) => (
      <Item
        key={i}
        {...s}
        optionClick={optionClick}
        setMask={setMask}
        defaultCardData={defaultCardData}
      />
    ))}
    <ItemContent
      style={{ borderBottom: 'none' }}
      onClick={() => {
        navigate('/add-bank-card')
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <CommonSpan style={{ fontSize: '18px!important', color: '#8E8E99' }}>
          <Icon className="icon-jiahao" />
        </CommonSpan>
        <CommonSpan fontSize="12px" coloe="#8E8E99" ml="3">
          使用新卡提现
        </CommonSpan>
      </div>
      <Icon className="icon-yuan" style={{ fontSize: '18px!important' }} />
    </ItemContent>
  </MainLayout>
)

const Content = ({ data, optionClick, setMask, defaultCardData }) => (
  <Main
    data={data}
    optionClick={optionClick}
    setMask={setMask}
    defaultCardData={defaultCardData}
  />
)

const Scollview = ({ mask, setMask, data, optionClick, defaultCardData }) => {
  return (
    <MessageModelBottom
      mask={mask}
      model={mask}
      title="选择提款银行"
      Contents={Content}
      buttonShow={false}
      setMask={setMask}
      data={data}
      optionClick={optionClick}
      defaultCardData={defaultCardData}
      hideMaskClick={() => setMask(false)}
      confirmHandClick={() => setMask(false)}
      hideClick={() => setMask(false)}
    />
  )
}
export default Scollview

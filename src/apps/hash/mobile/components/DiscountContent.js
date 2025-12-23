/**
 *
 * 优惠页面
 */

import React from 'react'
import styled from 'styled-components'
import FillImg from './Img'
import { BetweenFlex } from './Flex'
import { CommonSpan } from './Text'
import IconFont from './IconFont'

// import { DiscountCover } from './PlatformBadge'

const Layout = styled.div`
  width: 100%;
  padding: 0px 10px 0px;
  overflow: hidden;
`
const ItemLayout = styled.div`
  width: 100%;
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background-color: ${p => p.theme.colors.navy};
  margin-bottom: 10px;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.04);
`

const Item = ({ img, handClick, value, label, ...props }) => {
  return (
    <ItemLayout onClick={() => handClick(value)}>
      <FillImg src={img} />
      {/* <DiscountCover {...props} /> */}
      <BetweenFlex px="2" py="1">
        <CommonSpan fontSize="0" color="#555555">
          {label}
        </CommonSpan>
        <CommonSpan fontSize="0" active>
          查看详情{' '}
          <IconFont className="icon-return" style={{ fontSize: '12px' }} />
        </CommonSpan>
      </BetweenFlex>
    </ItemLayout>
  )
}

const DiscountContent = ({ defaultState, ...props }) => {
  return (
    <Layout>
      {defaultState.map((s, i) => (
        <Item key={i} {...s} value={s.key} {...props} />
      ))}
    </Layout>
  )
}

export default DiscountContent

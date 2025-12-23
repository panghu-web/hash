import React from 'react'
import styled from 'styled-components'
import HotHashGameItem from 'components/HotHashGameItem'

const Layout = styled.div`
  position: relative;
  box-sizing: border-box;
  display: grid;
  width: 100%;
  grid-template-columns: repeat(${p => p.span}, 1fr);
  grid-auto-rows: max-content;
  gap: 15px;
`

export default ({ data = [], span = 5, logScale = 1 }) => {
  return (
    <Layout span={span}>
      {data
        .map((item, index) => (
          <HotHashGameItem key={index} item={item} logScale={logScale} />
        ))}
    </Layout>
  )
}

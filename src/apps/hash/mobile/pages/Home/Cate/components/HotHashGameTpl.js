import React from 'react'
import styled from 'styled-components'
import HotHashGameItem from 'components/HotHashGameItem'

const Layout = styled.div`
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-auto-rows: max-content;
  gap: 8px;
`

export default ({ data = [] }) => {
  return (
    <Layout>
      {data.map((item, index) => (
        <HotHashGameItem key={index} item={item} />
      ))}
    </Layout>
  )
}

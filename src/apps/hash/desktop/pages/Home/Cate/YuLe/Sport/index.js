import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import useEnterGame from 'hooks/useEnterGame'
import { CenterFlex, Flex, Img } from 'components/El'
import NoData from 'components/NoData'

const ItemView = styled(CenterFlex)`
  position: relative;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 0 12px 0 #cfdff0;
  height: auto;
  border-radius: 8px;
  :hover {
    transform: scale(1.01);
  }
`

export default ({ activeKey }) => {
  const { DBSport } = useSelector(state => state.games)
  const { enterGame } = useEnterGame()
  return (
    <Flex height="auto" flexDirection="column" padding="10px 0">
      {Boolean(DBSport) ? (
        <ItemView>
          <Img
            src={require(`assets/cate/cover/${activeKey}/pc/DBSport.jpg`)}
            width="100%"
            height="auto"
            onClick={() => {
              enterGame(DBSport)
            }}
          />
        </ItemView>
      ) : (
        <NoData />
      )}
    </Flex>
  )
}

import React from 'react'
import { Flex, Img } from 'components/El'
import { useSelector } from 'react-redux'
import useEnterGame from 'hooks/useEnterGame'
import NoData from 'components/NoData'

export default ({ activeKey }) => {
  const { DBSport } = useSelector(state => state.games)
  const { enterGame } = useEnterGame()
  return (
    <Flex height="auto" flexDirection="column" padding="10px">
      {Boolean(DBSport) ? (
        <Img
          src={require(`assets/cate/cover/${activeKey}/h5/DBSport.jpg`)}
          width="100%"
          height="auto"
          style={{ borderRadius:'8px'}}
          onClick={() => {
            enterGame(DBSport)
          }}
        />
      ) : (
        <NoData />
      )}
    </Flex>
  )
}

import React from 'react'
import { Flex, Img } from 'components/El'
import { useSelector } from 'react-redux'
import useEnterGame from 'hooks/useEnterGame'
import NoData from 'components/NoData'

export default ({ activeKey }) => {
  const { AGIN } = useSelector(state => state.games)
  const { enterGame } = useEnterGame()
  return (
    <Flex height="auto" flexDirection="column" padding="10px">
      {Boolean(AGIN) ? (
        <Img
          src={require(`assets/cate/cover/${activeKey}/AGIN.jpg`)}
          width="100%"
          height="auto"
          onClick={() => {
            enterGame(AGIN)
          }}
        />
      ) : (
        <NoData />
      )}
    </Flex>
  )
}

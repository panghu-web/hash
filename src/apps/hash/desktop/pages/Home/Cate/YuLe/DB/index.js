import React, { useMemo } from 'react'
import styled from 'styled-components'
import { CenterFlex, Flex, Img, Grid } from 'components/El'
import { useSelector } from 'react-redux'
import useEnterGame from 'hooks/useEnterGame'
import NoData from 'components/NoData'

const ItemView = styled(CenterFlex)`
  position: relative;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 0 12px 0 #cfdff0;
  height: auto;
  border-radius: 8px;
  :hover {
    transform: scale(1.03);
  }
`

export default ({ activeKey }) => {
  const { gamingGamesMap } = useSelector(state => state.games)
  const list = useMemo(() => Object.values(gamingGamesMap), [gamingGamesMap])
  const { enterGame } = useEnterGame()
  return (
    <Flex height="auto" flexDirection="column" padding="10px 0">
      {list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(5, 1fr)" gridGap="10px">
          {list.map((item, index) => {
            return (
              <ItemView
                key={index}
                onClick={() => {
                  enterGame(item)
                }}
              >
                <Img
                  src={require(`assets/cate/cover/${item?.typeKey}.jpg`)}
                  width={'100%'}
                  height="auto"
                  borderRadius="8px"
                />
                {Boolean(item?.hot) && (
                  <Img
                    src={require('assets/cate/hot.png')}
                    width="45px"
                    height="auto"
                    style={{
                      position: 'absolute',
                      top: '1px',
                      right: '1px'
                    }}
                  />
                )}
              </ItemView>
            )
          })}
          {/* <ItemView
            onClick={() => {}}
          >
            <Img
              src={require(`assets/cate/DBmore.jpg`)}
              width={'100%'}
              height="auto"
              borderRadius="8px"
            />
          </ItemView> */}
        </Grid>
      ) : (
        <NoData />
      )}
    </Flex>
  )
}

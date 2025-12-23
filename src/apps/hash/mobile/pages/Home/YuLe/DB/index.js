import React, { useMemo } from 'react'
import { CenterFlex, Flex, Img, Grid } from 'components/El'
import { useSelector } from 'react-redux'
import useEnterGame from 'hooks/useEnterGame'
import NoData from 'components/NoData'

export default ({ activeKey }) => {
  const { gamingGamesMap } = useSelector(state => state.games)
  const list = useMemo(() => Object.values(gamingGamesMap), [gamingGamesMap])
  const { enterGame } = useEnterGame()
  return (
    <Flex height="auto" flexDirection="column" padding="10px">
      {list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(2, 1fr)" gridGap="10px">
          {list.map((item, index) => {
            return (
              <CenterFlex
                height="auto"
                key={index}
                boxShadow={'0 0 12px 0 #cfdff0'}
                borderRadius="8px"
                onClick={() => {
                  enterGame(item)
                }}
                style={{ position: 'relative' }}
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
              </CenterFlex>
            )
          })}
          <CenterFlex
            height="auto"
            boxShadow={'0 0 12px 0 #cfdff0'}
            borderRadius="8px"
            onClick={() => {}}
          >
            <Img
              src={require(`assets/cate/DBmore.jpg`)}
              width={'100%'}
              height="auto"
              borderRadius="8px"
            />
          </CenterFlex>
        </Grid>
      ) : (
        <NoData />
      )}
    </Flex>
  )
}

import React, { useMemo } from 'react'
import { CenterFlex, Flex, Img, Grid } from 'components/El'
import useEnterGame from 'hooks/useEnterGame'
import { useSelector } from 'react-redux'
import NoData from 'components/NoData'
// import { MEDIA_URL } from 'constants.js'

export default ({ activeKey }) => {
  const { DTSGamesMap } = useSelector(state => state.games)
  const list = useMemo(() => Object.values(DTSGamesMap), [DTSGamesMap])
  const { enterGame } = useEnterGame()
  return (
    <Flex height="auto" flexDirection="column" padding="10px">
      {list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(2, 1fr)" gridGap="10px">
          {list.map((item, index) => {
            // const src = `${MEDIA_URL}${item.h5_img}`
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
                  src={require(`assets/cate/cover/DTS/${item?.typeKey}.jpg`)}
                  // src={src}
                  width={'100%'}
                  height="auto"
                  // minHeight='78px'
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
        </Grid>
      ) : (
        <NoData />
      )}
    </Flex>
  )
}

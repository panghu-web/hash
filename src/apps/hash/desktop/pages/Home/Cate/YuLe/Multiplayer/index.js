import React, { useMemo } from 'react'
import styled from 'styled-components'
import { CenterFlex, Flex, Img, Grid } from 'components/El'
import useEnterGame from 'hooks/useEnterGame'
import { useSelector } from 'react-redux'
import NoData from 'components/NoData'
// import { MEDIA_URL } from 'constants.js'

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
  const { DTSGamesMap } = useSelector(state => state.games)
  const list = useMemo(() => Object.values(DTSGamesMap), [DTSGamesMap])
  const { enterGame } = useEnterGame()
  return (
    <Flex height="auto" flexDirection="column" padding="10px 0">
      {list?.length > 0 ? (
        <Grid gridTemplateColumns="repeat(6, 1fr)" gridGap="10px">
          {list.map((item, index) => {
            //  const src = `${MEDIA_URL}${item.h5_img}`
            return (
              <ItemView
                key={index}
                onClick={() => {
                  enterGame(item)
                }}
              >
                <Img
                  src={require(`assets/cate/cover/DTS/${item?.typeKey}.jpg`)}
                  // src={src}
                  width={'100%'}
                  height="auto"
                  // minHeight='135px'
                  borderRadius="8px"
                  // style={{
                  //   objectFit:'contain'
                  // }}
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
        </Grid>
      ) : (
        <NoData />
      )}
    </Flex>
  )
}

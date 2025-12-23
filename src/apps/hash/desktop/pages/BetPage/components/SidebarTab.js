import React from 'react'
import { BetweenFlex, CenterFlex, Text } from 'components/El'
import { navigate } from '@reach/router'
import { useSelector } from 'react-redux'

export default ({ style = {}, ...props }) => {
  const isLongDragon = window.location.pathname?.startsWith('/longDragon')

  const isOfficial = window.location.pathname?.startsWith('/hashLottery')
  //   const isMakeNum = false
  //   const isDoubleSided = false

  const { lotteryGamesMap } = useSelector(state => state.lottery)

  return (
    <BetweenFlex
      height="auto"
      flexDirection="column"
      width="35px"
      {...props}
      style={{
        gap: '10px',
        ...style
      }}
    >
      <CenterFlex
        flexDirection="column"
        boxShadow="0px 0px 12px 0px #CFDFF0"
        bg="#fff"
        height="auto"
        borderRadius="6px"
      >
        <CenterFlex
          height="auto"
          padding="10px"
          bg="#fff"
          borderRadius="6px"
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            !isOfficial &&
              navigate(
                `/hashLottery?tab=${Object.values(lotteryGamesMap)?.[0]
                  ?.game_name || '哈希一分彩'}`
              )
          }}
        >
          <Text
            color={isOfficial ? 'active' : '#6476A0'}
            fontSize="16px"
            fontWeight="600"
          >
            官方
          </Text>
        </CenterFlex>
        {/* <CenterFlex
          height="auto"
          padding="10px"
          bg="#fff"
          borderRadius="6px"
          style={{
            cursor: 'pointer'
          }}
          //    onClick={()=>{
          // navigate('双面')
          //   }}
        >
          <Text
            color={isDoubleSided ? 'active' : '#6476A0'}
            fontSize="16px"
            fontWeight="600"
          >
            双面
          </Text>
        </CenterFlex>
        <CenterFlex
          height="auto"
          padding="10px"
          bg="#fff"
          borderRadius="6px"
          style={{
            cursor: 'pointer'
          }}
          //    onClick={()=>{
          // navigate('做号')
          //   }}
        >
          <Text
            color={isMakeNum ? 'active' : '#6476A0'}
            fontSize="16px"
            fontWeight="600"
          >
            做号
          </Text>
        </CenterFlex> */}
      </CenterFlex>
      <CenterFlex
        boxShadow="0px 0px 12px 0px #CFDFF0"
        bg="#fff"
        height="auto"
        borderRadius="6px"
      >
        <CenterFlex
          height="auto"
          padding="10px"
          bg="#fff"
          borderRadius="6px"
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            navigate('/longDragon')
          }}
        >
          <Text
            color={isLongDragon ? 'active' : '#6476A0'}
            fontSize="16px"
            fontWeight="600"
          >
            长龙投注
          </Text>
        </CenterFlex>
      </CenterFlex>
    </BetweenFlex>
  )
}

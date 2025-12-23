import React from 'react'
import styled, { keyframes } from 'styled-components'
import { CenterFlex, StartFlex, Text } from 'components/El'
import { NUM_MAP } from 'enum/MarkSix'

const IMAGES_ACTIVE = {
  蓝波: require('assets/hashLottery/lhc/blueActive.png'),
  红波: require('assets/hashLottery/lhc/redActive.png'),
  绿波: require('assets/hashLottery/lhc/greenActive.png')
}

const IMAGES = {
  蓝波: require('assets/hashLottery/lhc/blue.png'),
  红波: require('assets/hashLottery/lhc/red.png'),
  绿波: require('assets/hashLottery/lhc/green.png')
}

const ball = keyframes`
    0% {
        transform: scale(.5);
        opacity: .5;
    }
    100% {
        transform: scale(1);
        opacity: 1;
    }
`
const Bg = styled(CenterFlex)`
  position: relative;
  background: url(${p => p.bgi}) no-repeat center;
  background-size: 100%;
  color: ${p => p.color};
  text-align: center;
  font-family: numberFont;
  cursor: pointer;
  font-weight: 600;
  animation: ${p => p.active && ball} 0.32s ease-out 0s forwards;
`
Bg.defaultProps = {
  width: '38px',
  height: '38px',
  fontSize: '16px'
}

const Badge = styled(Text)`
  width: 14px;
  height: 14px;
  font-size: 10px;
  border-radius: 7px;
  position: absolute;
  font-weight: normal;
  line-height: 12px;
  right: -3px;
  top: -3px;
`

export default ({
  active = true,
  isTractorHead = false,
  content = '',
  badge = null,
  extra = null,
  badgeStyle = {},
  showZodiac = false,
  isExtraNum = false,
  ...props
}) => {
  const numObj = NUM_MAP[content] || {}
  const zodiac = numObj?.['生肖']
  const _IMAGES = active ? IMAGES_ACTIVE : IMAGES
  return (
    <StartFlex
      width="auto"
      height="auto"
      flexDirection="column"
      style={{
        opacity: active ? '1' : '0.9'
      }}
    >
      <Bg
        active={active}
        bgi={_IMAGES[numObj?.['波色']]}
        color={isTractorHead? 'active' :active ? '#575E71' : '#a1a1a1'}
        {...props}
      >
        {content}
        {Boolean(badge) && (
          <Badge
            color="#fff"
            bg={
              badge?.isTotal
                ? '#4080ff'
                : badge?.isMax
                ? '#ff3636'
                : badge?.isMin
                ? '#24b3a2'
                : '#aab7cf'
            }
            style={badgeStyle}
          >
            {badge?.value}
          </Badge>
        )}
      </Bg>
      {extra}
      {Boolean(showZodiac) && Boolean(zodiac) && (
        <CenterFlex height="20px" style={{ gap:'4px' }}>
          <Text fontSize="12px" color={'#575e71'}>
            {zodiac}
          </Text>
          {isExtraNum && (
            <>
              <Text fontSize="12px" color={'#575e71'}>
                {numObj?.['大小']}
              </Text>
              <Text fontSize="12px" color={'#575e71'}>
                {numObj?.['单双']}
              </Text>
              <Text fontSize="12px" color={'#575e71'}>
                {numObj?.['五行']}
              </Text>
            </>
          )}
        </CenterFlex>
      )}
    </StartFlex>
  )
}

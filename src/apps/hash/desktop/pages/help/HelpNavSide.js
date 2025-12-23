import React from 'react'
import { CenterFlex, StartFlex, Text, Img } from 'components/El'
import { navigate } from '@reach/router'

const menus = [
  {
    title: '帮助中心',
    to: '/help/home',
    links: ['/user/recharge', '/user/home'],
    img: require('assets/pc/userMeuIcon/my.png'),
    imgActive: require('assets/pc/userMeuIcon/myActive.png')
  },
  {
    title: '下载中心',
    to: '/help/related_software_download',
    links: ['/user/safety'],
    img: require('assets/pc/userMeuIcon/zhsz.png'),
    imgActive: require('assets/pc/userMeuIcon/zhszActive.png')
  }
]
export default () => {
  // const dispatch = useDispatch()
  // const location = useLocation()
  return (
    <StartFlex
      width="220px"
      height="auto"
      padding="15px 0 0"
      bg="#fff"
      borderRadius="8px"
      boxShadow="0 0 12px 0 rgba(194, 211, 231, 0.4)"
      flexDirection="column"
    >
      {menus.map((s, i) => {
        const active =
          s.to.startsWith(window.location.pathname) ||
          s.links?.includes(window.location.pathname)
        return (
          <CenterFlex
            height="48px"
            key={i}
            onClick={() => {
              navigate(s.to)
            }}
            bg={active ? '#f6f9fe;' : 'transparent'}
            borderBottom={
              active ? '3px solid #5180f6' : '3px solid transparent'
            }
            style={{
              cursor: 'pointer'
            }}
          >
            <Img
              src={active ? s.imgActive : s.img}
              width="20px"
              height="auto"
            />
            <Text
              ml="10px"
              color={active ? 'active' : '#575e71'}
              fontSize="16px"
            >
              {s.title}
            </Text>
          </CenterFlex>
        )
      })}
    </StartFlex>
  )
}

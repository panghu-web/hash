import React from 'react'
import { useSelector } from 'react-redux'
import { StartFlex } from '../../components/Flex'
import FillImg from '../../components/Img'
import { genGetImageByKeyAndLang } from 'utils'

const ZH_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity14-content.jpg')
}

const EN_IMAGES = {
  content: require('../../assets/img/discount/en/Activity14-content.jpg')
}

const IMAGES = {
  zh: ZH_IMAGES,
  hk: ZH_IMAGES,
  en: EN_IMAGES
}

const getImageByKeyAndLang = genGetImageByKeyAndLang(IMAGES, ZH_IMAGES)

export default ({ current }) => {
  const { lang } = useSelector(state => state.user)
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      style={{ alignItems: 'flex-start' }}
    >
      <FillImg src={getImageByKeyAndLang('content', lang)} />
    </StartFlex>
  )
}

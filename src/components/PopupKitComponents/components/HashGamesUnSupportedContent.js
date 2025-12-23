import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import {
  Flex,
  StartFlex,
  CenterFlex,
  BetweenFlex,
  Text,
  Button
} from 'components/El'

const hashGames = [
  {
    name: '和值单双',
    path: '',
  },
  {
    name: '尾数单双',
    path: '',
  },
  {
    name: '1分彩单双',
    path: '',
  },
  {
    name: '3分彩单双',
    path: '',
  },
  {
    name: '5分彩单双',
    path: '',
  },
  {
    name: '幸运哈希',
    path: '',
  },
  {
    name: '幸运庄闲',
    path: '',
  },
  {
    name: '牛牛',
    path: '',
  },
  {
    name: '五张牛奶',
    path: '',
  },
  {
    name: '尾数大小',
    path: '',
  }
]

const ScrollView = styled(Flex)`
  flex-direction: column;
  height: auto;
  max-height: 60vh;
  overflow-y: auto;
  overflow-x: hidden;
`

const ListBox = styled(BetweenFlex)`
  flex-wrap: wrap;
  height: auto;
  margin-top: 10px;
`
const ListItem = styled(CenterFlex)`
  width: 32.6%;
  height: 30px;
  margin-bottom: 5px;
  border-radius: 8px;
  background-color: #f6f9fe;
`

const ListContent = ({ wallets }) => {
  const { t } = useTranslation()
  return (
    <ListBox height="auto">
      {wallets.map((wallet, index) => (
        <ListItem
          key={index.toString()}
        >
          <Text color="#575e71" fontSize="12px">
            {t(wallet.name)}
          </Text>
        </ListItem>
      ))}
    </ListBox>
  )
}

const ButtonContent = ({ extra, hideClick }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex height="auto" mt="10px">
      <Button
        width={'48%'}
        height="40px"
        color="#fff"
        fontSize="14px"
        bg="#4080ff"
        borderRadius="8px"
        onClick={() => {
            hideClick()
        }}
    >{t('我知道了')}</Button>
    </CenterFlex>
  )
}

const UnSupportedContent = props => {
  const { t } = useTranslation()
  return (
    <>
      <Flex height="auto">
        <Text color="#575e71" fontSize="13px" lineHeight="18px">
          {t('以下哈希游戏不支持交易所钱包，请绑定去中心化钱包：')}
        </Text>
      </Flex>
      <ScrollView>
        <ListContent wallets={hashGames} />
      </ScrollView>
    </>
  )
}

const HashGamesUnSupportedContent = props => {
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="16px">
      <UnSupportedContent {...props} />
      <ButtonContent {...props} />
    </StartFlex>
  )
}

export default HashGamesUnSupportedContent

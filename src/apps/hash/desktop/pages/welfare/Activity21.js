import React from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import FillImg from '../../components/Img'
import { genGetImageByKeyAndLang, formatDate } from 'utils'
import { Flex, StartFlex, CenterFlex, ColumnFlex, Text } from 'components/El'
import { variant } from 'styled-system'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import useWelfareReceive from 'hooks/useWelfareReceive'
import LoadingButton from 'components/LoadingButton'


const ZH_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity21.jpg'),
}

const EN_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity21.jpg')
}

const IMAGES = {
  zh: ZH_IMAGES,
  hk: ZH_IMAGES,
  en: EN_IMAGES
}

const getImageByKeyAndLang = genGetImageByKeyAndLang(IMAGES, ZH_IMAGES)

const Prismatic = styled.div`
  transform: rotate(-315deg);
  ${variant({
    prop: 'size',
    variants: {
      md: {
        width: '11px',
        height: '11px',
        background: `${props => props.theme.colors.active}`
      },
      small: {
        width: '5px',
        height: '5px',
        background: '#b1c3f1'
      }
    }
  })}
`

const Title = ({ text }) => {
    const { t } = useTranslation()
    return (
      <CenterFlex
        style={{
        gap: '10px'
        }}
    >
        <Prismatic size="small" />
        <Prismatic size="md" />
        <Text margin="0" color="active" fontSize="20px">
            {t(text)}
        </Text>
        <Prismatic size="md" />
        <Prismatic size="small" />
    </CenterFlex>
    )
}
export default ({ current }) => {
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)
  const { loading, handleReceiveSubmit } = useWelfareReceive(current, false)
  const {mult_flow = 5, start_at } = current

  return (
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg src={getImageByKeyAndLang('content', lang)} />

      <ColumnFlex style={{ padding: '10px 12px 12px' }}>
        <Flex height="auto">
          <Text color="text" fontSize="14px" lineHeight="20px">
            {t('欢迎加入！您的')}
            <Text color="info">{t('首次存款')}</Text>
            {t('将获得')}
            <Text color="active">10%</Text>
            {t('彩金加赠，最高')}
            <Text color="active">10000U</Text>
            !
          </Text>
        </Flex>
        <Flex height="auto">
          <Text color="active" fontSize="14px">
            {t('活动对象：')}
          </Text>
          <Text color="text" fontSize="14px">
            {t('新用户首存专享福利')}
          </Text>
        </Flex>
        <Flex height="auto">
          <Text minWidth="72px" color="active" fontSize="14px">
            {t('活动时间：')}
          </Text>
          <Text color="text" fontSize="14px">
            {formatDate(start_at)}起
          </Text>
        </Flex>
        <ColumnFlex height="auto" mt="10px">
          <Title text="优惠规则与条款" />

          <ColumnFlex height="auto" mt="10px">
            <Flex flexDirection="column" height="auto">
              <Text color="text" fontSize="14px">
                {t('1.本活动为新用户的')}
                <Text color="info">{t('首次存款')}</Text>
                {t('专享福利，每位用户仅可参与一次。')}
              </Text>
              <Text color="text" fontSize="14px">{t(`2.领取彩金后，您需要在游戏内完成（存款本金＋所获彩金）的${mult_flow}倍有效投注额，即可申请提款。`)}</Text>
              {/* <Text color="text" fontSize="14px">{t('3.此优惠不与平台其他存款类活动同时享有。')}</Text> */}
              <Text color="text" fontSize="14px">{t('3.为保证活动的公平性，每个IP地址仅限参与一次。')}</Text>
              <Text color="text" fontSize="14px">{t('4.平台保留对本活动的最终解释权。')}</Text>
              <Text color="text" fontSize="14px">{t('5.请务必在投注或再次充值前领取奖励，否则活动资格将失效。')}</Text>
            </Flex>
          </ColumnFlex>
        </ColumnFlex>
        <ColumnFlex height="auto" mt="10px">
          <CenterFlex height="auto" style={{ gap: '10px' }}>
            <LoadingButton
              type="button"
              width="100%"
              color="#fff"
              fontSize="14px"
              height="40px"
              bg="#24b4a3"
              borderRadius="8px"
              disabled={loading}
              loading={loading}
              onClick={() => {
                handleReceiveSubmit()
              }}
            >{t('领取')}
            </LoadingButton>
            <LoadingButton
              type="button"
              width="100%"
              color="#fff"
              height="40px"
              bg="active"
              fontSize="14px"
              borderRadius="8px"
              onClick={() => {
                navigate('/user/recharge')
              }}
            >{t('立即充值')}</LoadingButton>
          </CenterFlex>
        </ColumnFlex>
      </ColumnFlex>
    </StartFlex>
  )
}

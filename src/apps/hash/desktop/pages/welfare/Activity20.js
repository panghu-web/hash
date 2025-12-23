import React from 'react'
import { useTranslation } from 'react-i18next'
// import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import CenterFlex, { StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import { formatDateTime } from 'utils'

export default ({ current }) => {
  const { img, start_at, end_at, mt_data = {}  } = current
  const { t } = useTranslation()
  return (
    <StartFlex
      flexDirection="column"
      style={{ alignItems: 'flex-start', height: 'auto' }}
    >
      <FillImg style={{ width: '686px', height: '200px' }} src={img} />
      <StartFlex flexDirection="column" padding="20px">
        <StartFlex height="28px">
          <CommonSpan color="active" fontWeight="bold">
            {t('活动内容')}
          </CommonSpan>
        </StartFlex>
        <StartFlex padding="5px 0" style={{ height: 'auto' }}>
          <CommonSpan color="#333">{t('玩转哈希，再享')}</CommonSpan>
          <CommonSpan color="active">{mt_data?.hash_bet_rebate ? `${mt_data?.hash_bet_rebate * 100}%` : '0'}</CommonSpan>
          <CommonSpan color="#333">{t('额外返水奖励！')}</CommonSpan>
        </StartFlex>
        <StartFlex padding="5px 0">
          <CommonSpan color="#333">
            {t('畅玩彩票，再享')}
          </CommonSpan>
           <CommonSpan color="active">
            {mt_data?.lott_bet_rebate ? `${mt_data?.lott_bet_rebate * 100}%` : '0'}
          </CommonSpan>
           <CommonSpan color="#333">
            {t('额外返水奖励！')}
          </CommonSpan>
        </StartFlex>
        <StartFlex padding="5px 0" mt="10px">
          <CommonSpan color="active" fontWeight="bold">
            活动时间：
          </CommonSpan>
        </StartFlex>
        <StartFlex height="auto">
          <CommonSpan color="#333">
            {formatDateTime(start_at)} ～ {formatDateTime(end_at)}
          </CommonSpan>
        </StartFlex>
        <StartFlex padding="5px 0" mt="10px">
          <CommonSpan color="#999">
            注：活动期间内有效投注后返水奖金将实时派发到您的佣金
          </CommonSpan>
        </StartFlex>
        <CenterFlex height="auto" mt="20px">
          <CenterFlex
            width="36%"
            height="40px"
            bg="active"
            borderRadius="8px"
            color="white"
            fontSize="14px"
            onClick={() => {
              navigate('/')
            }}
          >
            {t('立即游戏')}
          </CenterFlex>
        </CenterFlex>
        
      </StartFlex>
    </StartFlex>
  )
}

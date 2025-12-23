import React from 'react'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text, Flex } from 'components/El'
import { useSelector, useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import CurrencyIcon from 'components/CurrencyIcon'
import MessageModel from 'components/MessageModel'
import { setVisible } from 'slices/ui'
import { cancelLotteryBet } from 'slices/lottery'

const CancelLotteryBetModalContent = ({ hideClick, extra, fetchData }) => {
  const { t } = useTranslation()
  const { id, periods, bet_amount, currency } = extra?.item || {}
  const dispatch = useDispatch()
  return (
    <Flex flexDirection="column" padding="15px">
      <Flex height="24px">
        <Text color="#000" fontSize="14px">
          {t('期号')}：{periods?.slice?.(-10)}
        </Text>
      </Flex>
      <Flex height="24px">
        <Text color="#000" fontSize="14px" mr="4px">
          {t('投注金额')}：{bet_amount}
        </Text>
        <CurrencyIcon type={currency} width="14px" height="auto" />
      </Flex>
      <CenterFlex mt="8px" height="30px">
        <CenterFlex
          width="110px"
          borderRadius="8px"
          margin="0 8px"
          bg={'active'}
          color={'#fff'}
          fontSize={'14px'}
          style={{ cursor: 'pointer' }}
          onClick={() => {
            dispatch(cancelLotteryBet(id))
              .then(res => {
                Toast.success(res.message, 2)
                // 调用传入的 fetchData 函数刷新数据
                fetchData && fetchData('refresh')
              })
              .catch(error => {
                error && Toast.fail(error.message, 2)
              })
            hideClick()
          }}
        >
          {t('确认')}
        </CenterFlex>
        <CenterFlex
          width="110px"
          borderRadius="8px"
          margin="0 8px"
          bg={'#e1f1ff'}
          color={'active'}
          fontSize={'14px'}
          style={{ cursor: 'pointer' }}
          onClick={hideClick}
        >
          {t('取消')}
        </CenterFlex>
      </CenterFlex>
    </Flex>
  )
}

export default ({ fetchData }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { maxWidth = '500px' } = extra
  const _fetchData = fetchData || extra?.fetchData
  const show = visible && type === 'CancelLotteryBetModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('撤销订单')}
      buttonShow={false}
      Contents={CancelLotteryBetModalContent}
      extra={extra}
      fetchData={_fetchData}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '80%',
        maxWidth: maxWidth,
        background: '#fff'
      }}
    />
  ) : null
}

import React, { useCallback, useEffect, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@reach/router'
import { Toast } from 'antd-mobile'
import { Header } from 'components/Header'
import { CenterFlex, BetweenFlex, StartFlex, Text, Flex } from 'components/El'
import { useDispatch, useSelector } from 'react-redux'
import useRecentlyChaseDetails from 'hooks/useRecentlyChaseDetails'
import { fetchChaseLogs } from 'slices/lottery'
import { ListLoading } from 'components/Loading'
import { NoData } from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import { LottTrend } from 'components/BetDetails'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 44px 10px 60px;
  overflow: hidden;
  background: rgba(243, 247, 255, 1);
`

const Item = ({ item = {} }) => {
  return (
    <BetweenFlex height="auto" padding="10px" borderBottom="1px solid #eaf1ff">
      <Flex flexDirection="column" width="auto">
        <StartFlex height="30px">
          <Text color="#575e71" fontSize="12px" fontWeight="bold">
            期号：
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="22px">
            {item?.periods?.slice?.(-10)}
          </Text>
        </StartFlex>
        <Text color="#aab7cf" fontSize="12px" lineHeight="22px">
          倍数：{item?.bet_content?.bet_content?.multiple}
        </Text>
        <StartFlex height="auto">
          <Text color="#aab7cf" fontSize="12px" lineHeight="22px">
            投注金额：
          </Text>
          <CurrencyIcon type={item?.currency} width="12px" mr="5px" />
          <Text color="#aab7cf" fontSize="12px" lineHeight="22px">
            {item?.bet_amount}
          </Text>
        </StartFlex>

        <Text color="#aab7cf" fontSize="12px" lineHeight="22px">
          状态：
          <LottTrend item={item} />
        </Text>
      </Flex>
    </BetweenFlex>
  )
}

export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { isTeam } = location?.state
  const row = location?.state?.item
  const dispatch = useDispatch()
  const [item, setItem] = useState(row || {})
  const { loading, list, fetchList } = useRecentlyChaseDetails({
    item,
    isAutoFetch: false,
    isTeam
  })
  const pull = useCallback(() => {
    dispatch(fetchChaseLogs({ filters: { order_no: item.order_no } }))
      .then(res => {
        setItem(res.data[0])
        fetchList()
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch])

  useEffect(() => {
    pull()
  }, [pull])
  const { loading: lottLoading } = useSelector(state => state.lottery)

  return (
    <Layout>
      <Header title={t('追号详情')} right={<CenterFlex width="20px" />} />
      {(loading || lottLoading) && <ListLoading />}
      <StartFlex
        bg="#fff"
        padding="0 10px"
        borderRadius="8px"
        flexDirection="column"
        mt="10px"
        style={{
          boxShadow: '0 0 12px 0 #cfdff0'
        }}
      >
        {list.map((s, i) => {
          return <Item key={i} item={s} />
        })}
      </StartFlex>
      {list.length === 0 && !(loading || lottLoading) && <NoData />}
    </Layout>
  )
}

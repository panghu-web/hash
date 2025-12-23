import React, { useEffect, useMemo, useState, useCallback } from 'react'
import { CenterFlex, BetweenFlex, StartFlex, Text, Img } from 'components/El'
import Icon from 'components/IconFont'
import { CURRENCY_All_UNIT } from 'enum'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchBets,
  fetchBetToal,
  fetchWebBets,
  fetchWebBetTotal
} from 'slices/hash'
import { useTranslation } from 'react-i18next'
import Title from '../Title'
import { navigate } from '@reach/router'
import BetRecordItem from '../BetRecordItem'
import { timeList } from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import { BetDetailsModel } from 'components/BetDetails'
import useStartBehavior from 'hooks/useStartBehavior'

const BetRecord = ({ pageState, updateCount, leave, address }) => {
  const { t } = useTranslation()
  const [data, setData] = useState([])
  // 请求投注记录接口
  const {
    modelType = 'transfer',
    search_game,
    children,
    isFusionModel
  } = pageState
  const dispatch = useDispatch()
  const recordActions = useMemo(
    () => (modelType === 'transfer' ? fetchBets : fetchWebBets),
    [modelType]
  )
  const { startLogin } = useStartBehavior()

  // 获取子游戏名称列表
  const childGameNames = useMemo(() => {
    if (isFusionModel && Array.isArray(children) && children.length > 0) {
      return children.map(child => child.name).filter(Boolean)
    }
    return []
  }, [isFusionModel, children])

  // 封装请求投注记录接口的函数
  const fetchData = useCallback(() => {
    // 融合游戏使用 game_name_in 查询子游戏
    const gameFilter =
      isFusionModel && childGameNames.length > 0
        ? { game_name_in: childGameNames }
        : search_game

    const ac = recordActions({
      filters: {
        ...(address ? { address } : {}),
        ...gameFilter
      },
      limit: 10
    })
    dispatch(ac)
      .then(res => {
        setData(Array.isArray(res.data) ? res.data : [])
      })
      .catch(console.warn)

    return ac.controller
  }, [address, search_game, dispatch, recordActions, isFusionModel, childGameNames])

  useEffect(() => {
    const controller = fetchData()
    if (controller) return () => controller.abort()
  }, [fetchData, updateCount, leave])
  const [total, setTotal] = useState([])
  const totalActions = useMemo(
    () => (modelType === 'transfer' ? fetchBetToal : fetchWebBetTotal),
    [modelType]
  )

  useEffect(() => {
    // 融合游戏使用 game_name_in 查询子游戏
    const gameFilter =
      isFusionModel && childGameNames.length > 0
        ? { game_name_in: childGameNames }
        : search_game

    const ac = totalActions({
      filters: {
        ...(address ? { address } : {}),
        bet_time_dr: timeList[0].value,
        ...gameFilter
      }
    })
    dispatch(ac)
      .then(res => {
        setTotal(res.data)
      })
      .catch(console.warn)
    if (ac.controller) return () => ac.controller.abort()
  }, [
    address,
    search_game,
    updateCount,
    leave,
    dispatch,
    totalActions,
    isFusionModel,
    childGameNames
  ])

  console.log('BetRecord data:', data)
  const { isAuthenticated } = useSelector(state => state.user)
  return (
    <>
      <BetweenFlex height="40px" padding="0 10px">
        <Title title={t('投注记录')} />
        <StartFlex
          width="auto"
          onClick={() => {
            isAuthenticated
              ? navigate(
                  `/user/betRecord?betType=${modelType}&gameType=hash`
                )
              : startLogin()
          }}
        >
          <Text fontSize="12px" color="active">
            {t('更多')}
          </Text>
          <Icon
            className={'icon-fanhui'}
            color="#4080FF"
            style={{
              fontSize: '10px',
              transform: 'rotate(180deg)',
              marginLeft: '4px'
            }}
          />
        </StartFlex>
      </BetweenFlex>
      <BetweenFlex
        flexDirection="column"
        style={{ overflow: 'hidden' }}
        height="auto"
      >
        <BetweenFlex bg="#D6E4FF" height="40px">
          <Text width="15%" textAlign="center" fontSize="12px" color="#555">
            {t('币种')}
          </Text>
          <Text width="25%" textAlign="center" fontSize="12px" color="#555">
            {t('注数')}
          </Text>
          <Text width="30%" textAlign="center" fontSize="12px" color="#555">
            {t('下注金额')}
          </Text>
          <Text width="30%" textAlign="center" fontSize="12px" color="#555">
            {t('今日输赢')}
          </Text>
        </BetweenFlex>
        {total?.map((s, i) => (
          <BetweenFlex
            height="24px"
            key={i}
            style={{
              background: 'rgba(36, 179, 162, 0.08)'
            }}
          >
            <CenterFlex width="15%">
              <CurrencyIcon type={s.currency} width="14px" height="auto" />
              <Text
                ml="4px"
                textAlign="center"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bold"
                color="#575e71"
                width="40%"
              >
                {CURRENCY_All_UNIT[s.currency]}
              </Text>
            </CenterFlex>
            <Text
              width="25%"
              textAlign="center"
              fontSize="12px"
              lineHeight="20px"
              fontWeight="bold"
              color="#575e71"
            >
              {s?.bet_num}
            </Text>
            <Text
              width="30%"
              textAlign="center"
              fontSize="12px"
              lineHeight="20px"
              fontWeight="bold"
              color="active"
            >
              {s?.bet_amount}
            </Text>
            <Text
              width="30%"
              textAlign="center"
              fontSize="12px"
              lineHeight="20px"
              fontWeight="bold"
              color={s?.net_amount > 0 ? '#24b3a2' : '#ff3636'}
            >
              {s?.net_amount}
            </Text>
          </BetweenFlex>
        ))}

        <BetweenFlex bg="#D6E4FF" height="36px">
          <Text width="20%" textAlign="center" fontSize="12px" color="#555">
            {t('下注区块')}
          </Text>
          <Text width="15%" textAlign="center" fontSize="12px" color="#555">
            {t('投注')}
          </Text>
          <Text width="20%" textAlign="center" fontSize="12px" color="#555">
            {t('币种')}
          </Text>
          <Text width="20%" textAlign="center" fontSize="12px" color="#555">
            {t('下注金额')}
          </Text>
          <Text width="25%" textAlign="center" fontSize="12px" color="#555">
            {t('输赢')}
          </Text>
        </BetweenFlex>

        {data.map((item, index) => {
          return (
            <BetweenFlex
              key={index}
              height="auto"
              padding={isFusionModel ? '0' : '10px'}
              style={{
                background: index % 2 === 0 ? '#f6f9fe' : '#ecf3ff',
                borderRadius: index >= data.length - 1 ? '0 0 8px 8px' : '0',
                cursor: 'pointer'
              }}
            >
              <BetRecordItem item={item} key={index} modelType={modelType} fetchData={fetchData} />
            </BetweenFlex>
          )
        })}
        {data.length === 0 && (
          <CenterFlex flexDirection="column" height="200px">
            <Img
              src={require('assets/agent/noData.png')}
              width="70px"
              height="auto"
            />
            <Text color="#aab7cf" fontSize="12px" mt="10px">
              暂无数据
            </Text>
          </CenterFlex>
        )}
      </BetweenFlex>
      <BetDetailsModel />
    </>
  )
}
export default BetRecord

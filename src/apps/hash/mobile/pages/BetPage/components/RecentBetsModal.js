import React, { useEffect, useMemo, useState, useCallback } from 'react'
import styled from 'styled-components'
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
import { navigate } from '@reach/router'
import BetRecordItem from './BetRecordItem'
import { timeList } from 'components/Filter'
import CurrencyIcon from 'components/CurrencyIcon'
import useStartBehavior from 'hooks/useStartBehavior'

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 100;
`

const ModalContainer = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  max-height: 70vh;
  background: #fff;
  border-radius: 16px 16px 0 0;
  z-index: 101;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease-out;

  @keyframes slideUp {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
`

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  border-bottom: 1px solid #e7ebf9;
`

const ModalContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding-bottom: ${Boolean(window.navigator.standalone) ? '20px' : '0'};
`

const RecentBetsModal = ({
  visible,
  onClose,
  pageState,
  address,
  leave,
  updateCount
}) => {
  const { startLogin } = useStartBehavior()
  const { t } = useTranslation()
  const [data, setData] = useState([])
  const { game_name, modelType = 'transfer', children, isFusionModel } =
    pageState || {}
  const dispatch = useDispatch()
  // 获取子游戏名称列表
  const childGameNames = useMemo(() => {
    if (isFusionModel && Array.isArray(children) && children.length > 0) {
      return children.map(child => child.name).filter(Boolean)
    }
    return []
  }, [isFusionModel, children])

  const recordActions = useMemo(
    () => (modelType === 'transfer' ? fetchBets : fetchWebBets),
    [modelType]
  )

  const [total, setTotal] = useState([])
  const totalActions = useMemo(
    () => (modelType === 'transfer' ? fetchBetToal : fetchWebBetTotal),
    [modelType]
  )

  // 封装请求投注记录接口的函数
  const fetchData = useCallback(() => {
    if (!visible) return

    // 融合游戏使用 game_name_in 查询子游戏
    const gameFilter =
      isFusionModel && childGameNames.length > 0
        ? { game_name_in: childGameNames }
        : { game_name }

    const ac = recordActions({
      filters: {
        ...(address ? { address } : {}),
        ...gameFilter
      },
      limit: 20
    })
    dispatch(ac)
      .then(res => {
        console.log('recent bets data:', res.data)
        setData(Array.isArray(res.data) ? res.data : [])
      })
      .catch(console.warn)

    // 同时获取今日统计数据
    const ac2 = totalActions({
      filters: {
        ...(address ? { address } : {}),
        bet_time_dr: timeList[0].value,
        ...gameFilter
      }
    })
    dispatch(ac2)
      .then(res => {
        setTotal(Array.isArray(res.data) ? res.data : [])
      })
      .catch(console.warn)

    return ac.controller
  }, [address, game_name, dispatch, recordActions, totalActions, visible, isFusionModel, childGameNames])

  useEffect(() => {
    const controller = fetchData()
    if (controller) return () => controller.abort()
  }, [fetchData, updateCount, leave])

  const { isAuthenticated } = useSelector(state => state.user)

  if (!visible) return null

  return (
    <>
      <Overlay onClick={onClose} />
      <ModalContainer>
        <ModalHeader>
          <CenterFlex width="auto" onClick={onClose}>
            <Icon
              className="icon-close"
              color="#666"
              style={{ fontSize: '14px' }}
            />
          </CenterFlex>
          <Text fontSize="16px" fontWeight="600" color="#333">
            {t('投注记录')}
          </Text>
          <StartFlex
            width="auto"
            onClick={() => {
              onClose()
              isAuthenticated
                ? navigate(`/user/betRecord?betType=${modelType}&gameType=hash`)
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
        </ModalHeader>

        <ModalContent>
          <BetweenFlex
            flexDirection="column"
            style={{ overflow: 'hidden', boxShadow: '0 0 12px 0 #cfdff0' }}
          >
            <BetweenFlex bg="#d6e4ff" height="40px">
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

            {/* 融合游戏表头 */}
            {isFusionModel && data?.length > 0 && (
              <BetweenFlex bg="#e7ebf9" height="36px">
                <Text
                  width="20%"
                  textAlign="center"
                  fontSize="12px"
                  color="#555"
                >
                  {t('下注区块')}
                </Text>
                <Text
                  width="15%"
                  textAlign="center"
                  fontSize="12px"
                  color="#555"
                >
                  {t('投注内容')}
                </Text>
                <Text
                  width="20%"
                  textAlign="center"
                  fontSize="12px"
                  color="#555"
                >
                  {t('币种')}
                </Text>
                <Text
                  width="20%"
                  textAlign="center"
                  fontSize="12px"
                  color="#555"
                >
                  {t('下注金额')}
                </Text>
                <Text
                  width="25%"
                  textAlign="center"
                  fontSize="12px"
                  color="#555"
                >
                  {t('输赢')}
                </Text>
              </BetweenFlex>
            )}

            {data?.map((item, index) => {
              return (
                <BetweenFlex
                  key={index}
                  height="auto"
                  padding={isFusionModel ? '0' : '10px'}
                  style={{
                    background: index % 2 === 0 ? '#f6f9fe' : '#ecf3ff'
                  }}
                >
                  <BetRecordItem
                    item={item}
                    key={index}
                    modelType={modelType}
                    fetchData={fetchData}
                  />
                </BetweenFlex>
              )
            })}
            {data?.length === 0 && (
              <CenterFlex flexDirection="column" height="200px" bg="#fff">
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
        </ModalContent>
      </ModalContainer>
    </>
  )
}

export default RecentBetsModal

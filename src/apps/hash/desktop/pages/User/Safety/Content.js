/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
  ColumnFlex
} from 'components/El'
import Icon2 from 'components/IconFont2'
import { useTranslation } from 'react-i18next'
import { useSelector, useDispatch } from 'react-redux'
import { navigate } from '@reach/router'
import MessageModel from 'components/MessageModel'
import useCheckBinding from 'hooks/useCheckBinding'
import useTgAuth from 'hooks/useTgAuth'
import { setShowModal } from 'slices/ui'
import { addEllipsis, formatMatchesDHMTime, removeLocalCache } from 'utils'
import withLogout from 'hoc/withLogout'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import 'antd/es/switch/style/css'

import useStartBehavior from 'hooks/useStartBehavior'
import { profile } from 'slices/user'
import { Tooltip } from 'antd'
import IconFont from 'components/IconFont'
import { Switch } from 'antd'
import useSecurityScore from 'hooks/useSecurityScore'

const Layout = styled.div`
  position: relative;
  box-sizing: border-box;
  width: 100%;
  overflow: hidden;
`

const ScoreCard = styled.div`
  position: relative;
  background: #fff;
  border-radius: 16px;
  min-height: 110px;
  overflow: visible;
  padding: 16px;
  box-shadow: 0px 0px 12px 0px rgba(207, 223, 240, 1);

  max-width: 500px;
  margin: 20px auto 0;
`

const LoginInfoContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-top: 24px;
`

const LoginInfoItem = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;

  &:first-child {
    position: relative;
    &:after {
      content: '';
      position: absolute;
      right: 0;
      top: 50%;
      transform: translateY(-50%);
      width: 1px;
      height: 32px;
      background: #e5eaf5;
    }
  }
`

const LoginInfoLabel = styled.span`
  font-size: 12px;
  color: #909fbb;
  margin-bottom: 4px;
`

const LoginInfoValue = styled.span`
  font-size: 12px;
  color: #909fbb;
`

const SecurityGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  padding: 12px;
  margin-top: 12px;
  background: #fff;
  margin: 12px;
  border-radius: 12px;
`

const SecurityItem = styled(BetweenFlex)`
  padding: 12px 16px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #f5f5f5;

  cursor: pointer;
  &:hover {
    background: #fafafa;
  }
`

const IconWrapper = styled(CenterFlex)`
  width: auto;
  height: auto;
  padding: 4px 8px;
  border-radius: 4px;
`

const CircularProgressWrapper = styled.div`
  position: absolute;
  right: 16px;
  top: 16px;
  width: 90px;
  height: 70px;
  z-index: 2;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
`

const WithLogoutButton = withLogout(CenterFlex)
const LogoutTipModal = ({ hideClick }) => {
  const { t } = useTranslation()
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="20px">
      <CenterFlex>
        <Text color="#575e71" fontSize="14px">
          {t('是否退出登录')}？
        </Text>
      </CenterFlex>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={hideClick}
        >
          {t('取消')}
        </CenterFlex>
        <WithLogoutButton
          color="white"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => {
            window.sessionStorage.removeItem('DATE_DR')
            window.sessionStorage.removeItem('CUSTOM_DATE_DR')
            hideClick()
          }}
        >
          {t('确定')}
        </WithLogoutButton>
      </BetweenFlex>
    </StartFlex>
  )
}

// 安全中心顶部安全评分区域
const SecurityScoreHeader = ({
  scorePercent,
  lastLoginIP,
  lastLoginTime,
  currentScore
}) => {
  const [progressValue, setProgressValue] = useState(0)

  useEffect(() => {
    const timeout = setTimeout(() => {
      setProgressValue(scorePercent)
    }, 100)

    return () => clearTimeout(timeout)
  }, [scorePercent])

  let level = '低'
  let levelColor = '#ff3636'
  let levelBgGradient = '#e7ebf9'

  if (currentScore >= 90) {
    level = '高'
    levelColor = '#24b3a2'
    levelBgGradient = 'linear-gradient(to top, #24b3a2 65%, #68ffed 0%)'
  } else if (currentScore >= 50) {
    level = '中'
    levelColor = '#3dadff'
    levelBgGradient = 'linear-gradient(240deg, #3dadff 58%, #88cdff 23%)'
  } else if (currentScore >= 10) {
    level = '低'
    levelColor = '#ff3636'
    levelBgGradient = '#e7ebf9'
  }

  const shieldCount = 5
  const pointsPerShield = 20
  const shields = Array(shieldCount)
    .fill(false)
    .map((_, i) => {
      const shieldStartPoints = i * pointsPerShield
      const shieldEndPoints = (i + 1) * pointsPerShield
      if (currentScore >= shieldEndPoints) {
        return 1
      } else if (currentScore > shieldStartPoints) {
        return (currentScore - shieldStartPoints) / pointsPerShield
      }
      return 0
    })

  return (
    <ScoreCard>
      <CircularProgressWrapper>
        <CircularProgressbar
          value={progressValue}
          maxValue={1}
          minValue={0}
          text={`${currentScore}`}
          strokeWidth={14}
          styles={buildStyles({
            rotation: -0.3,
            strokeLinecap: 'butt',
            trailColor: '#e5eaf5',
            pathColor:
              currentScore >= 50
                ? `url(#gradient-${currentScore >= 90 ? 'high' : 'medium'})`
                : levelColor,
            textColor: levelColor,
            textSize: '24px',
            pathTransitionDuration: 0.8,
            trailWidth: 14
          })}
          circleRatio={0.6}
        />
        <svg style={{ position: 'absolute', width: 0, height: 0 }}>
          <defs>
            <linearGradient
              id="gradient-high"
              x1="0%"
              y1="100%"
              x2="0%"
              y2="0%"
            >
              <stop offset="65%" stopColor="#24b3a2" />
              <stop offset="100%" stopColor="#68ffed" />
            </linearGradient>
            <linearGradient
              id="gradient-medium"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="23%" stopColor="#88cdff" />
              <stop offset="58%" stopColor="#3dadff" />
            </linearGradient>
          </defs>
        </svg>
      </CircularProgressWrapper>

      <div>
        <div
          style={{ display: 'flex', alignItems: 'center', marginBottom: 12 }}
        >
          <span style={{ fontSize: 14, color: '#222', fontWeight: 600 }}>
            账户安全评分：
          </span>
          <span
            style={{
              fontSize: 14,
              color: levelColor,
              fontWeight: 600,
              marginLeft: 4
            }}
          >
            {level}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
          {shields.map((fillPercent, idx) => (
            <svg key={idx} width="20" height="20" viewBox="0 0 28 28">
              <defs>
                <clipPath id={`clip-${idx}`}>
                  <rect x="5" y="3" width={`${fillPercent * 18}`} height="22" />
                </clipPath>
                <linearGradient
                  id={`shield-gradient-high-${idx}`}
                  x1="0%"
                  y1="100%"
                  x2="0%"
                  y2="0%"
                >
                  <stop offset="65%" stopColor="#24b3a2" />
                  <stop offset="100%" stopColor="#68ffed" />
                </linearGradient>
                <linearGradient
                  id={`shield-gradient-medium-${idx}`}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="23%" stopColor="#88cdff" />
                  <stop offset="58%" stopColor="#3dadff" />
                </linearGradient>
              </defs>
              <path
                d="M14 3C14 3 5 5 5 10.5C5 21 14 25 14 25C14 25 23 21 23 10.5C23 5 14 3 14 3Z"
                fill="none"
                stroke={fillPercent > 0 ? levelColor : '#d8e0ea'}
                strokeWidth="2"
              />
              <path
                d="M14 3C14 3 5 5 5 10.5C5 21 14 25 14 25C14 25 23 21 23 10.5C23 5 14 3 14 3Z"
                fill={
                  fillPercent > 0
                    ? currentScore >= 90
                      ? `url(#shield-gradient-high-${idx})`
                      : currentScore >= 50
                      ? `url(#shield-gradient-medium-${idx})`
                      : levelColor
                    : 'transparent'
                }
                clipPath={`url(#clip-${idx})`}
              />
              {fillPercent === 1 && (
                <path
                  d="M10 14L12.5 16.5L18 11"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>
          ))}
        </div>

        <LoginInfoContainer>
          <LoginInfoItem>
            <LoginInfoLabel>上次登录IP</LoginInfoLabel>
            <LoginInfoValue>{addEllipsis(lastLoginIP)}</LoginInfoValue>
          </LoginInfoItem>
          <LoginInfoItem>
            <LoginInfoLabel>上次登录时间</LoginInfoLabel>
            <LoginInfoValue>{lastLoginTime}</LoginInfoValue>
          </LoginInfoItem>
        </LoginInfoContainer>
      </div>
    </ScoreCard>
  )
}

export default () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { two_factor_auth = {} } = useSelector(state => state.user)

  const [visible, setVisible] = useState(false)
  const { handleCheckBindingWp } = useCheckBinding()

  // 使用安全分数hooks
  const {
    data,
    totalScore,
    currentScore,
    scorePercent,
    uncompletedCount,
    lastLoginIP,
    lastLoginTime
  } = useSecurityScore()

  const handleClick = path => {
    navigate(path)
  }
  useEffect(() => {
    removeLocalCache('tfa_key')
  }, [])
  return (
    <Layout>
      <SecurityScoreHeader
        currentScore={currentScore}
        scorePercent={scorePercent}
        lastLoginIP={lastLoginIP}
        lastLoginTime={lastLoginTime}
      />

      <SecurityGrid>
        {data.map((s, i) => {
          return (
            <SecurityItem
              key={i}
              onClick={() => {
                if (s.handleClick) {
                  s.handleClick()
                  return
                }
                if (
                  ['/user/accountForm', '/user/cards_bound'].includes(s.path)
                ) {
                  handleCheckBindingWp(() => {
                    handleClick(s.path)
                  })
                } else if (['/user/authenticator'].includes(s.path)) {
                  if (two_factor_auth?.verified_google) {
                    dispatch(setShowModal({ type: 'securityPassword' }))
                  } else {
                    handleCheckBindingWp(() => {
                      handleClick(s.path)
                    })
                  }
                } else {
                  handleClick(s.path)
                }
              }}
            >
              {s.context || (
                <>
                  <IconWrapper bg={s.iconBgColor}>
                    <Icon2
                      className={s.icon}
                      color={s.iconColor}
                      fontSize="24px"
                    />
                  </IconWrapper>
                  <BetweenFlex ml="8px" flex={1}>
                    <Flex flexDirection="column" width="auto">
                      <Text color="#575e71" fontSize="14px" fontWeight="600">
                        {t(s.label)}
                      </Text>
                      <Text
                        color={s.confirmed ? '#909fbb' : '#ff3636'}
                        fontSize="10px"
                        mt="5px"
                      >
                        {t(s.desc)}
                      </Text>
                    </Flex>
                    <StartFlex width="auto" alignItems="center">
                      <Text
                        fontSize="16px"
                        color="#24b3a2"
                        fontWeight="bold"
                        mr="8px"
                      >
                        {s.score ? `+${s.score}` : ''}
                      </Text>

                      {s.tip && (
                        <Icon2
                          className={s.confirmed ? 'icon-wc' : 'icon-wwc'}
                          color={s.confirmed ? '#24b3a2' : '#ff3636'}
                          fontSize="14px"
                          mr="8px"
                        />
                      )}
                      <IconFont
                        className="icon-fanhui"
                        color="#aab7cf"
                        style={{
                          fontSize: '10px',
                          transform: 'rotate(180deg)'
                        }}
                      />
                    </StartFlex>
                  </BetweenFlex>
                </>
              )}
            </SecurityItem>
          )
        })}
      </SecurityGrid>

      <MessageModel
        mask={visible}
        model={visible}
        title={t('温馨提示')}
        buttonShow={false}
        Contents={LogoutTipModal}
        hideMaskClick={() => {
          setVisible(false)
        }}
        hideClick={() => {
          setVisible(false)
        }}
        style={{
          height: 'auto',
          width: '86%',
          background: 'none'
        }}
      />
    </Layout>
  )
}

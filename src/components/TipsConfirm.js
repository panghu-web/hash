import React from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import Icon2 from 'components/IconFont2'
import useSecurityLockTips from 'hooks/useSecurityLockTips'
import { CenterFlex, Text } from 'components/El'

const TipsConfirmRoot = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 10px;
  border-radius: 8px;
  background: #fff;
  min-height: 120px; /* 固定最小高度，避免布局偏移 */
  transition: all 0.3s ease-out;
`

const Group = styled.div`
  display: flex;
  gap: 10px;
  flex-direction: row;
  flex-wrap: wrap;
`

const Card = styled.div`
  background: #ffffff;
  border: 1px solid #e8f2ff;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0;
  padding: 8px;
  gap: 8px;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  cursor: pointer;
  position: relative;
  transition: all 0.25s ease-out;
  box-shadow: 0 2px 12px rgba(64, 128, 255, 0.08);

  /* 悬停效果 - 金融风格 */
  &:hover {
    transform: translateY(-4px);
    background: #ffffff;
    border-color: #4080ff;
    box-shadow: 0 8px 32px rgba(64, 128, 255, 0.15);

    /* 轻微的呼吸效果 */
    animation: financialPulse 2s ease-in-out infinite;
  }

  /* 点击反馈 */
  &:active {
    transform: translateY(-2px);
    transition: all 0.1s ease;
    box-shadow: 0 4px 20px rgba(64, 128, 255, 0.2);
  }

  /* 金融风格的呼吸动画 */
  @keyframes financialPulse {
    0%,
    100% {
      box-shadow: 0 8px 32px rgba(64, 128, 255, 0.15);
    }
    50% {
      box-shadow: 0 8px 32px rgba(64, 128, 255, 0.25);
    }
  }

  /* 添加安全认证的视觉提示 */
  &::after {
    content: '';
    position: absolute;
    top: -1px;
    left: -1px;
    right: -1px;
    bottom: -1px;
    background: linear-gradient(
      45deg,
      transparent,
      rgba(64, 128, 255, 0.1),
      transparent
    );
    border-radius: 12px;
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: -1;
  }

  &:hover::after {
    opacity: 1;
  }

  @media (min-width: 1024px) {
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding: 8px 6px;

    &:hover {
      transform: translateY(-6px);
    }
  }
`

const TipsTitle = styled.div`
  color: #f00;
  font-size: 14px;
`

const CardLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: center;
`

const CardIcon = styled(CenterFlex)`
  width: auto;
  height: auto;
  padding: 8px 12px;
  border-radius: 12px;
  background: ${props => props.bg || 'transparent'};
  transition: all 0.25s ease-out;
  position: relative;

  /* 父元素悬停时的图标动画 - 金融风格 */
  ${Card}:hover & {
    transform: scale(1.05);
    filter: brightness(1.1) saturate(1.1);
    box-shadow: 0 4px 16px rgba(64, 128, 255, 0.15);
  }

  ${Card}:hover &::before {
    opacity: 1;
  }
`

const CardLabel = styled.div`
  font-size: 14px;
  color: #333333;
  text-align: center;
  transition: all 0.25s ease-out;
  font-weight: 500;
  letter-spacing: 0.5px;

  /* 父元素悬停时的文字动画 - 金融风格 */
  ${Card}:hover & {
    color: #4080ff;
    font-weight: 600;
    transform: translateY(-1px);
  }

  @media (min-width: 1024px) {
    font-size: 15px;
  }
`

export const TipsConfirm = ({ current }) => {
  const { t } = useTranslation()
  const { uncompletedMustList, uncompletedOptionalList } = useSecurityLockTips({
    current
  })
  return (
    <TipsConfirmRoot>
      <TipsTitle>
        <Text error="tip">
          {t('使用') + t(current) + '功能时' + t('请先完成以下安全认证')}
        </Text>
      </TipsTitle>
      {uncompletedMustList.length > 0 && (
        <>
          <TipsTitle>
            <Text error="tip">
              {t(uncompletedMustList.map(i => i?.label).join('、'))}
            </Text>
          </TipsTitle>
          <Group>
            {uncompletedMustList.map(i => (
              <Card
                onClick={e => {
                  e.preventDefault()
                  i.handleClick()
                }}
                key={i.label}
              >
                <CardLeft>
                  <CardIcon bg={i.iconBgColor}>
                    {i.img ? (
                      <img
                        src={i.img}
                        alt={i.label}
                        style={{ width: '24px', height: '24px' }}
                      />
                    ) : (
                      <Icon2
                        className={i.icon}
                        color={i.iconColor}
                        fontSize="24px"
                      />
                    )}
                  </CardIcon>
                  <CardLabel>{i.label}</CardLabel>
                </CardLeft>
              </Card>
            ))}
          </Group>
        </>
      )}
      {uncompletedOptionalList.length > 0 && (
        <>
          <TipsTitle>
            <Text error="tip">
              {/* {t(uncompletedOptionalList.map(i => i?.label).join('、'))} */}
              {t('绑定安全信息')}({uncompletedOptionalList.length}选1)
            </Text>
          </TipsTitle>
          <Group>
            {uncompletedOptionalList.map(i => (
              <Card
                onClick={e => {
                  e.preventDefault()
                  i.handleClick()
                }}
                key={i.label}
              >
                <CardLeft>
                  <CardIcon bg={i.iconBgColor}>
                    {i.img ? (
                      <img
                        src={i.img}
                        alt={i.label}
                        style={{ width: '24px', height: '24px' }}
                      />
                    ) : (
                      <Icon2
                        className={i.icon}
                        color={i.iconColor}
                        fontSize="24px"
                      />
                    )}
                  </CardIcon>
                  <CardLabel>{i.label}</CardLabel>
                </CardLeft>
              </Card>
            ))}
          </Group>
        </>
      )}
    </TipsConfirmRoot>
  )
}

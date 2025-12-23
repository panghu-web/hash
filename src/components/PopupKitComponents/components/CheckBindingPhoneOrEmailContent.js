
import React from 'react'
// import styled from 'styled-components'
import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { Flex, StartFlex, CenterFlex, BetweenFlex, Text, Button } from 'components/El'
import { useSelector } from 'react-redux'
import Icon2 from 'components/IconFont2'
import IconFont from 'components/IconFont'

// 账号是否绑定手机或者邮箱
const CheckBindingPhoneOrEmailContent = ({ hideClick, extra }) => {
  const { t } = useTranslation()
  const user = useSelector(state => state.user)
    const {
    phone_confirmed, // 当前的账号手机号是否已经绑定
    email_confirmed, // 当前的账号邮箱是否已经绑定
    wp_confirmed,
  } = user
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="15px 15px 0 15px">
        <StartFlex
            flexDirection="column"
            height="auto"
        >
            <Flex flexDirection="column" height="auto">
                <Text  color="#575e71" fontSize="14px" mb="5px">{t('绑定谷歌验证器，必须设置资金密码')}</Text>
                <BetweenFlex
                    height="auto"
                    padding="10px"
                    bg="#f7f9ff"
                    borderRadius="8px"
                    onClick={() => {
                        if (!wp_confirmed) {
                            navigate('/user/set_wp')
                            hideClick && hideClick()
                        }
                    }}
                >
                    <StartFlex width="auto" height="auto">
                        <CenterFlex
                            width="auto"
                            height="auto"
                            padding="4px 8px"
                            bg={'#F3F5FF'}
                            borderRadius="4px"
                        >
                            <Icon2 className={'icon-zjmm_icon'} color={'#7693CC'} fontSize="24px" />
                        </CenterFlex>
                        <Text  color="#575e71" fontSize="12px" ml="8px">{t('资金密码')}</Text>
                    </StartFlex>
                    
                    {wp_confirmed && <Text  color="#24b3a2" fontSize="12px">{t('已绑定')}</Text>}
                    {!wp_confirmed && <Text  color="active" fontSize="12px">
                        {t('去绑定')}
                        <IconFont
                            className="icon-right"
                            color="active"
                            style={{
                            fontSize: '12px',
                            marginLeft: '5px',
                            cursor: 'pointer'
                            }}
                        />
                        </Text>}
                </BetweenFlex>
            </Flex>
            <Flex flexDirection="column" height="auto" mt="10px">
                <Text  color="#575e71" fontSize="14px" mb="5px">{t('完成以下任意一种安全信息绑定')}</Text>
                <BetweenFlex
                    height="auto"
                    padding="10px"
                    mb="10px"
                     bg="#f7f9ff"
                    borderRadius="8px"
                    onClick={() => {
                        if (!email_confirmed) {
                            navigate('/user/email')
                            hideClick && hideClick()
                        }
                    }}
                >
                    <StartFlex width="auto" height="auto">
                        <CenterFlex
                            width="auto"
                            height="auto"
                            padding="4px 8px"
                            bg={'#FFE0FD'}
                            borderRadius="4px"
                        >
                            <Icon2 className={'icon-email_icon'} color={'#EC5CE5'} fontSize="24px" />
                        </CenterFlex>
                        <Text color="#575e71" fontSize="12px" ml="8px">{t('邮箱地址')}</Text>
                    </StartFlex>
                    {email_confirmed && <Text  color="#24b3a2" fontSize="12px">{t('已绑定')}</Text>}
                    {!email_confirmed && <Text  color="active" fontSize="12px">
                        {t('去绑定')}
                        <IconFont
                            className="icon-right"
                            color="active"
                            style={{
                            fontSize: '12px',
                            marginLeft: '5px',
                            cursor: 'pointer'
                            }}
                        />
                    </Text>}
                </BetweenFlex>
                <BetweenFlex
                    height="auto"
                    padding="10px"
                    mb="10px"
                    bg="#f7f9ff"
                    borderRadius="8px"
                    onClick={() => {
                        if (!phone_confirmed) {
                            navigate('/user/phone')
                            hideClick && hideClick()
                        }
                    }}
                >
                    <StartFlex width="auto" height="auto">
                        <CenterFlex
                            width="auto"
                            height="auto"
                            padding="4px 8px"
                            bg={'#E4FBFA'}
                            borderRadius="4px"
                        >
                            <Icon2 className={'icon-phone_icon'} color={'#21C3BB'} fontSize="24px" />
                        </CenterFlex>
                        <Text  color="#575e71" fontSize="12px" ml="8px">{t('手机')}</Text>
                    </StartFlex>
                    {phone_confirmed && <Text  color="#24b3a2" fontSize="12px">{t('已绑定')}</Text>}
                    {!phone_confirmed && <Text  color="active" fontSize="12px">
                        {t('去绑定')}
                        <IconFont
                            className="icon-right"
                            color="active"
                            style={{
                            fontSize: '12px',
                            marginLeft: '5px',
                            cursor: 'pointer'
                            }}
                        />
                    </Text>}
                </BetweenFlex>
            </Flex>
        </StartFlex>
        <CenterFlex height="auto">
            <Button
                height="auto"
                color="#999"
                fontSize="12px"
                bg="transparent"
                onClick={() => {
                    hideClick && hideClick()
                }}
            >
            {t('以后再说')}
            </Button>
        </CenterFlex>
    </StartFlex>
  )
}

export default CheckBindingPhoneOrEmailContent

import React from 'react'
import { useTranslation } from 'react-i18next'
import {
  CenterFlex,
  Text,
  Img,
  BetweenFlex,
  StartFlex,
  Button
} from 'components/El'
import { useLocation } from '@reach/router'
import { formatDateTime } from 'utils/timezone'
import CurrencyIcon from 'components/CurrencyIcon'
import { navigate } from '@reach/router'
import { parse } from 'query-string'

export default () => {
  const { t } = useTranslation()
  const location = useLocation()
  const { item = {} } = location.state || {}
  const { subTabIndex = 'Transfer' } = parse(location.search)
  return (
    <>
      <CenterFlex
        flexDirection="column"
        bg="#fff"
        borderRadius="8px"
        padding="15px 15px 0"
        boxShadow="0 0 10px 0 #dde5f9"
      >
        <CenterFlex flexDirection="column">
          <Img
            src={require('assets/safety/success.png')}
            width="60px"
            height="auto"
            mt="10px"
            mb="10px"
          />
          <Text
            color="#575e71"
            fontSize="14px"
            lineHeight="20px"
            mt="10px"
            fontWeight="bold"
          >
            {t('转账成功')}
          </Text>
          <Text color="#6476a0" fontSize="12px" lineHeight="20px">
            {t('请耐心等待，如需帮助，请联系客服')}
          </Text>
          <BetweenFlex height="40px" borderBottom="1px solid #ebf0f6" mt="30px">
            <Text fontSize="14px" color="#6476a0">
              {t('收款账户')}
            </Text>
            <StartFlex width="auto">
              <Text fontSize="14px" color="#575e71">
                {item?.to_username?.replace(/^(.{2}).+(.{3})$/, '$1**$2')}
              </Text>
            </StartFlex>
          </BetweenFlex>
          <BetweenFlex height="40px" borderBottom="1px solid #ebf0f6">
            <Text fontSize="14px" color="#6476a0">
              {t('转账金额')}
            </Text>
            <StartFlex width="auto">
              <CurrencyIcon type={item?.currency} />
              <Text fontSize="14px" color="#575e71" ml="6px">
                {item?.amount}
              </Text>
            </StartFlex>
          </BetweenFlex>
          {item?.flow && (
            <BetweenFlex height="40px" borderBottom="1px solid #ebf0f6">
              <Text fontSize="14px" color="#6476a0">
                {t('流水倍数')}
              </Text>
              <StartFlex width="auto">
                <Text fontSize="14px" color="#575e71">
                  {item?.flow}
                </Text>
              </StartFlex>
            </BetweenFlex>
          )}
          <BetweenFlex height="40px">
            <Text fontSize="14px" color="#6476a0">
              {t('转账时间')}
            </Text>
            <StartFlex width="auto">
              <Text fontSize="14px" color="#575e71">
                {formatDateTime(item?.created)}
              </Text>
            </StartFlex>
          </BetweenFlex>
        </CenterFlex>
      </CenterFlex>
      <BetweenFlex
        height="60px"
        bg="#fff"
        padding="10px 5px"
        style={{
          position: 'fixed',
          left: '50%',
          transform: 'translateX(-50%)',
          bottom: 0,
          maxWidth: 500,
          zIndex: 10
        }}
      >
        <Button
          mx="5px"
          color="white"
          fontSize="14px"
          fontWeight="bold"
          type="button"
          onClick={() => {
            navigate('/user/fund_details?tabIndex=Transfer')
          }}
        >
          <CenterFlex bg={'#e1f1ff'} height="40px" borderRadius="8px">
            <Text fontSize="14px" color="active" ml="5px">
              {t('转账记录')}
            </Text>
          </CenterFlex>
        </Button>
        <Button
          mx="5px"
          color="white"
          fontSize="14px"
          fontWeight="bold"
          type="button"
          bg={'active'}
          onClick={() => {
            navigate(
              `/user/envelope?tabIndex=Transfer&step=form&subTabIndex=${subTabIndex}`
            )
          }}
        >
          <Text fontSize="14px" color="white" ml="5px">
            {t('返回转账')}
          </Text>
        </Button>
      </BetweenFlex>
    </>
  )
}

import React from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
// import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { Flex, CenterFlex, BetweenFlex, Text } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import Icon from 'components/IconFont'
import CodingvolumeModal from './Codingvolume/CodingvolumeModal'
import { setShowModal } from 'slices/ui'

const Box = styled(BetweenFlex)`
  position: relative;
  width: 150px;
  height: auto;
  padding: 12px 16px 0 16px;
  border-radius: 8px;
  /* margin-right: 12px; */
  background-image: linear-gradient(100deg, #7fc0fb 0%, #4088f4 100%);
`

const Box1 = styled(BetweenFlex)`
  position: relative;
  width: 150px;
  height: auto;
  padding: 12px 16px 0 16px;
  border-radius: 8px;
  /* margin-right: 12px; */
  background-image: linear-gradient(100deg, #35d4c1 0%, #24b3a2 100%);
`

const Box2 = styled(BetweenFlex)`
  position: relative;
  width: 150px;
  height: auto;
  padding: 12px 16px 0 16px;
  border-radius: 8px;
  /* margin-right: 12px; */
  background-image: linear-gradient(100deg, #d39c7e 0%, #c8815b 100%);
`
const MyBox = styled(CenterFlex)`
  position: absolute;
  right: 0;
  top: 0;
  width: 70px;
  height: 20px;
  border-top-right-radius: 8px;
  border-bottom-left-radius: 8px;
  background-color: #70432c;
`

const WithdrawalCard = ({ w_text = '', w_value = 0 }) => {
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)
  const { flowData = {} } = useSelector(state => state.withdrawal)
  const dispatch = useDispatch()
  return (
    <BetweenFlex height="auto">
      <Box1>
        <Flex flexDirection="column">
          <CenterFlex width="auto">
            <Text fontSize="12px" color="#fff">
              {w_text}
            </Text>
          </CenterFlex>
          <Flex height="24px" mt="8px">
            <CurrencyIcon type={currency} width="14px" />
            <Text color="#fff" fontSize="14px" fontWeight="600" ml="6px">
              {w_value}
            </Text>
          </Flex>
        </Flex>
      </Box1>
      <Box>
        <Flex flexDirection="column">
          <CenterFlex width="auto">
            <Text fontSize="12px" color="#fff">
              {t('提现打码量')}
            </Text>
          </CenterFlex>
          <Flex height="24px" mt="8px">
            <CurrencyIcon type={currency} width="14px" />
            <Text color="#fff" fontSize="14px" fontWeight="600" ml="6px">
              {flowData?.flow}
            </Text>
          </Flex>
        </Flex>
      </Box>
      <Box2
        onClick={() => {
          // navigate('/volume')
          dispatch(
            setShowModal({
              type: 'CodingvolumeModal'
            })
          )
        }}
      >
        <Flex flexDirection="column">
          <CenterFlex width="auto">
            <Text fontSize="12px" color="#fff">
              {t('当前打码量')}
            </Text>
          </CenterFlex>
          <Flex height="24px" mt="8px">
            <CurrencyIcon type={currency} width="14px" />
            <Text color="#fff" fontSize="14px" fontWeight="600" ml="6px">
              {flowData?.current_flow}
            </Text>
          </Flex>
        </Flex>
        <MyBox>
          <Text fontSize="10px" color="#fff">
            {t('我的打码量')}
          </Text>
          <Icon
            className={'icon-fanhui'}
            color="#fff"
            style={{
              marginLeft: 2,
              fontSize: '8px',
              transform: 'rotate(180deg)'
            }}
          />
        </MyBox>
      </Box2>
      <CodingvolumeModal />
    </BetweenFlex>
  )
}

export default WithdrawalCard

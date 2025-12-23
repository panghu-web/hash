import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text, StartFlex, Flex, Grid } from 'components/El'
import CurrencyIcon from 'components/CurrencyIcon'
import { FadingCircle } from 'styled-spinkit'

const Layout = styled.div`
  position: relative;
  width: 100%;
  height: auto;
  box-sizing: border-box;
`

const GameAmountUnitInput = styled.input`
  width: 150px;
  border-radius: 8px;
  font-size: 12px;
  padding: 0 10px;
  color: ${p => p.theme.colors.active};
  box-sizing: border-box;
  border: 1px solid #6476a0;
  height: 30px;
  background-color: #f6f9fe;
  :focus {
    border: 1px solid ${p => p.theme.colors.active};
  }
`

export default props => {
  const { t } = useTranslation()
  const { longDragonState } = props
  const {
    handleInitState,
    amountUnit,
    setAmountUnit,
    betAmountTotal,
    betTotal,
    handleSubmit,
    isBetLotteryLoading,
    handleQuickAmount,
    longDragonFixedAmount,
    handleOpenQucikAmount,
    isAllin
  } = longDragonState
  return (
    <Layout>
      <StartFlex flexDirection="column" height="auto">
        <StartFlex height="auto" padding="0 50px" flexDirection="column">
          <Grid
            height="auto"
            padding="10px 0"
            gridGap="10px"
            gridTemplateColumns={`repeat(10, 1fr)`}
          >
            <CenterFlex
              height="30px"
              borderRadius="6px"
              fontSize="12px"
              bg={'#E7EBF9'}
              color={'#6476A0'}
              onClick={handleOpenQucikAmount}
              style={{ cursor: 'pointer' }}
            >
              快捷
            </CenterFlex>
            {longDragonFixedAmount?.map((s, i) => {
              const active = Number(s) === Number(amountUnit)
              return (
                <CenterFlex
                  key={i}
                  height="30px"
                  borderRadius="6px"
                  fontSize="12px"
                  bg={active ? 'active' : '#E7EBF9'}
                  color={active ? '#fff' : '#6476A0'}
                  style={{ cursor: 'pointer' }}
                  onClick={() => {
                    setAmountUnit(Number(s))
                  }}
                >
                  {s}
                </CenterFlex>
              )
            })}
            <CenterFlex
              height="30px"
              borderRadius="6px"
              fontSize="12px"
              bg={isAllin ? 'active' : '#E7EBF9'}
              color={isAllin ? '#fff' : '#6476A0'}
              style={{ cursor: 'pointer' }}
              onClick={() => {
                handleQuickAmount({ label: '梭哈', value: 1 })
              }}
            >
              梭哈
            </CenterFlex>
          </Grid>
          <StartFlex height="auto">
            <StartFlex width="30%" height="30px">
              <StartFlex width="auto">
                <Text color="#909fbb" fontSize="16px">
                  {t('已选')}
                </Text>
                <Text color="active" fontSize="16px">
                  {betTotal}
                </Text>
                <Text color="#909fbb" fontSize="16px">
                  {t('注')}
                </Text>
              </StartFlex>
              <StartFlex width="auto" ml="20px">
                <Text lineHeight="16px" color="#909fbb" fontSize="16px">
                  {t('共')}
                </Text>
                <Text
                  lineHeight="16px"
                  color="active"
                  fontSize="16px"
                  ml="3px"
                  mr="3px"
                >
                  {betAmountTotal}
                </Text>
                <CurrencyIcon height="14px" width="auto" />
              </StartFlex>
            </StartFlex>
            <StartFlex width="auto" style={{ gap: '10px' }}>
              <Text color="#575e71" fontSize="14px" lineHeight="30px">
                {t('投注金额')}
              </Text>
              <GameAmountUnitInput
                value={amountUnit}
                type={'number'}
                placeholder="输入投注金额"
                onKeyDown={event => {
                  const invalidChars = ['-', '+', 'e', 'E']
                  if (
                    invalidChars.includes(event.key) ||
                    (amountUnit === '' && event.key === '.')
                  ) {
                    event.preventDefault()
                  }
                }}
                onChange={event => {
                  const inputValue = event.target.value
                  setAmountUnit(inputValue)
                }}
                onBlur={e => {
                  if (amountUnit === '' || amountUnit === '0') setAmountUnit(1)
                }}
              />
            </StartFlex>
          </StartFlex>
        </StartFlex>
      </StartFlex>

      <Flex
        height="auto"
        padding="15px"
        justifyContent="flex-end"
        style={{ gap: '15px' }}
      >
        <CenterFlex
          width="100px"
          height="34px"
          color="#fff"
          fontSize="14px"
          borderRadius="8px"
          bg={!isBetLotteryLoading && betTotal > 0 ? '#24b3a2' : '#c5cee0'}
          style={{
            cursor: 'pointer'
          }}
          onClick={handleInitState}
        >
          <Text color="#fff" fontSize="14px" ml="4px">
            {t('清空')}
          </Text>
        </CenterFlex>
        <CenterFlex
          width="100px"
          height="34px"
          color="#fff"
          fontSize="14px"
          borderRadius="8px"
          bg={!isBetLotteryLoading && betTotal > 0 ? 'active' : '#c5cee0'}
          style={{
            cursor: 'pointer'
          }}
          onClick={() => {
            if (betTotal === 0) return
            handleSubmit()
          }}
        >
          {isBetLotteryLoading ? (
            <>
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="12px" color="white" ml="2px">
                {t('投注中')}
              </Text>
            </>
          ) : (
            <Text fontSize="14px" color={'white'}>
              {t('确认投注')}
            </Text>
          )}
        </CenterFlex>
      </Flex>
    </Layout>
  )
}

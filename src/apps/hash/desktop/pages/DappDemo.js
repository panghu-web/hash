import React, { useEffect } from 'react'
import styled from 'styled-components'
import { tron } from 'slices/tron'
import CenterFlex, { StartFlex } from '../components/Flex'
import { Header } from '../components/Header'
import { useSelector } from 'react-redux'

const Layout = styled.div`
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  padding: 45px 10px 60px;
  overflow: hidden;
  background: #f3f6fe;
`

const DappDemo = () => {
  const { IS_DAPP, dapp_state } = useSelector(state => state.tron)

  useEffect(() => {
    if (!IS_DAPP) {
      tron.init()
    }
  }, [IS_DAPP])
  return (
    <Layout>
      <Header title="测试Dapp" />
      <CenterFlex
        padding="10px"
        bg="active"
        color="white"
        fontSize="12px"
        borderRadius="8px"
        mt="10px"
        onClick={() => {
          tron.init()
        }}
      >
        连接钱包
      </CenterFlex>
      {/* 链接成功 Dapp元素 */}
      {IS_DAPP && (
        <>
          <StartFlex
            bg="active"
            color="white"
            borderRadius="8px"
            padding="10px"
            fontSize="12px"
            mt="10px"
          >
            钱包地址: {dapp_state.address}
          </StartFlex>
          <StartFlex
            bg="active"
            color="white"
            borderRadius="8px"
            padding="10px"
            fontSize="12px"
            mt="10px"
          >
            TRX余额: {dapp_state.trx_balance}
          </StartFlex>
          <CenterFlex mt="10px">
            <CenterFlex
              width="49%"
              height="40px"
              bg="active"
              color="white"
              fontSize="12px"
              borderRadius="8px"
              onClick={() => {
                tron.trxTransfer(50, 'TBLCmQRiPFti8ftrJqVYSggCMHJobVrtUM')
              }}
            >
              TRX转账到TBL...tUM =》 50
            </CenterFlex>
            <CenterFlex
              width="49%"
              height="40px"
              bg="active"
              color="white"
              fontSize="12px"
              borderRadius="8px"
              ml="10px"
              onClick={() => {
                tron.trxTransfer(100, 'TBLCmQRiPFti8ftrJqVYSggCMHJobVrtUM')
              }}
            >
              TRX转账TBL...tUM =》 100
            </CenterFlex>
          </CenterFlex>
          <CenterFlex mt="10px">
            <CenterFlex
              width="49%"
              fontSize="12px"
              height="40px"
              bg="active"
              color="white"
              borderRadius="8px"
              onClick={() => {
                tron.trxTransfer(50, 'TBjGZoLzxHD4QSJ6zCrwf3jx8cNjYDwPAQ')
              }}
            >
              TRX转账到TBj...PAQ =》 50
            </CenterFlex>
            <CenterFlex
              width="49%"
              height="40px"
              bg="active"
              color="white"
              fontSize="12px"
              borderRadius="8px"
              ml="10px"
              onClick={() => {
                tron.trxTransfer(100, 'TBjGZoLzxHD4QSJ6zCrwf3jx8cNjYDwPAQ')
              }}
            >
              TRX转账TBj...PAQ =》 100
            </CenterFlex>
          </CenterFlex>
          <StartFlex
            bg="active"
            color="white"
            borderRadius="8px"
            padding="10px"
            fontSize="12px"
            mt="10px"
          >
            USDT余额: {dapp_state.balance}
          </StartFlex>
          <StartFlex
            padding="10px"
            mt="10px"
            bg="active"
            color="white"
            fontSize="12px"
            borderRadius="8px"
            onClick={() => {
              tron.approve(500, 'TBLCmQRiPFti8ftrJqVYSggCMHJobVrtUM')
            }}
          >
            U授权额度TBL...tUM =》 500
          </StartFlex>
          <StartFlex
            mt="10px"
            padding="10px"
            bg="active"
            color="white"
            fontSize="12px"
            borderRadius="8px"
            onClick={() => {
              tron.init()
            }}
          >
            刷新U授权额度查询 TBL...tUM 通行余额 {dapp_state.pass_amount}
          </StartFlex>
          <CenterFlex mt="10px">
            <CenterFlex
              width="49%"
              height="40px"
              bg="active"
              color="white"
              fontSize="12px"
              borderRadius="8px"
              onClick={() => {
                tron.transfer(5, 'TBLCmQRiPFti8ftrJqVYSggCMHJobVrtUM')
              }}
            >
              U转账到 TBL...tUM =》 50
            </CenterFlex>
            <CenterFlex
              width="49%"
              height="40px"
              bg="active"
              color="white"
              fontSize="12px"
              borderRadius="8px"
              ml="10px"
              onClick={() => {
                tron.transfer(100, 'TBjGZoLzxHD4QSJ6zCrwf3jx8cNjYDwPAQ')
              }}
            >
              U转账到 TBj...PAQ =》 100
            </CenterFlex>
          </CenterFlex>
        </>
      )}
    </Layout>
  )
}

export default DappDemo

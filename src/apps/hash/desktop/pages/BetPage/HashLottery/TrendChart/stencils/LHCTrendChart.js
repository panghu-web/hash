import React from 'react'
import styled from 'styled-components'
import { Flex, Text, CenterFlex, StartFlex, BetweenFlex } from 'components/El'
import { getNumCodeList, verifyBlockHash } from 'utils/utils'
import LHCNum from '../../components/LiuHeCai/LHCNum'

const Layout = styled(Flex)`
  position: relative;
  height: auto;
  flex-direction: column;
  border-radius: 8px;
`

const Col = styled(CenterFlex)`
  height: 40px;
  border-bottom: 1px solid #e7eaf9;
  border-right: 1px solid #e7eaf9;
  font-size: 12px;
  color: #6476a0;
`

const LHCNumCodeList = ({ NumCodeList }) => {
  const extraNum = NumCodeList.slice(-1)?.[0]
  return (
    <CenterFlex
      flex="1"
      style={{ gap: '10px' }}
      borderRight="1px solid #e7eaf9"
    >
      {NumCodeList?.slice(0, 6).map((s, i) => (
        <LHCNum content={s.value} key={i} showZodiac={true} />
      ))}
      <CenterFlex width="auto" color="#6476a0" fontSize="18px" mt="-20px">
        +
      </CenterFlex>
      <LHCNum content={extraNum?.value} showZodiac={true} isExtraNum={true} />
    </CenterFlex>
  )
}

export default ({
  lotteryDrawData,
  trendChartState,
  game,
  chain,
  trendField
}) => {
  return (
    <Layout>
      <div
        style={{
          overflowX: 'auto',
          width: '100%',
          maxWidth: '100%',
          boxSizing: 'border-box',
          border: '1px solid #E7EAF9',
          borderRadius: '6px',
          borderRight: 'none',
          borderBottom: 'none',
          position: 'relative'
        }}
      >
        <BetweenFlex
          height="auto"
          bg="#fff"
          style={{ position: 'sticky', top: 0, zIndex: 2 }}
        >
          <StartFlex width="220px">
            <Col>期号/区块</Col>
          </StartFlex>
          <CenterFlex flex="1">
            <Col>开奖号码</Col>
          </CenterFlex>
        </BetweenFlex>
        <div
          style={{
            boxSizing: 'border-box',
            background: '#fff',
            maxHeight: '600px'
          }}
        >
          {lotteryDrawData?.map((item, index) => {
            const NumCodeList = getNumCodeList({
              trendField,
              block: item,
              game,
              defaultFameNumCode: [0, 1, 2, 3, 4, 5, 6]
            })
            return (
              <BetweenFlex
                key={index}
                height="64px"
                borderBottom="1px solid #e7eaf9"
              >
                <CenterFlex
                  flexDirection="column"
                  width="220px"
                  height="100%"
                  borderRight="1px solid #e7eaf9"
                  style={{cursor:'pointer'}}
                  onClick={() => {
                    verifyBlockHash(item.block_num, { chain })
                  }}
                >
                  <Text color="#6476A0" fontSize="14px">
                    {item.periods?.slice?.(-10)}
                  </Text>
                  <Text color="#6476A0" fontSize="14px">
                    <Text
                      color="active"
                      fontSize="14px"
                      style={{ textDecoration: 'underline' }}
                    >
                      {item.block_num}
                    </Text>
                  </Text>
                </CenterFlex>
                <LHCNumCodeList NumCodeList={NumCodeList} />
              </BetweenFlex>
            )
          })}
        </div>
      </div>
    </Layout>
  )
}

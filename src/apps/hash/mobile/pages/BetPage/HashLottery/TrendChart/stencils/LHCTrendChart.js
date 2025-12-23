import React, { useEffect, useMemo } from 'react'
import styled from 'styled-components'
import { Flex, Text, CenterFlex, BetweenFlex } from 'components/El'
import { getNumCodeList, verifyBlockHash } from 'utils/utils'
import LHCNum from '../../components/LiuHeCai/LHCNum'

const Layout = styled(Flex)`
  position: relative;
  height: auto;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
`

const Col = styled(CenterFlex)`
  height: 40px;
  border-right: 1px solid #e7eaf9;
  font-size: 12px;
  color: #6476a0;
`

const LHCNumCodeList = ({ NumCodeList }) => {
  const extraNum = NumCodeList.slice(-1)?.[0]
  return (
    <CenterFlex flex="1" style={{ gap: '5px' }}>
      {NumCodeList?.slice(0, 6).map((s, i) => (
        <LHCNum
          content={s.value}
          key={i}
          showZodiac={true}
          style={{
            width: '22px',
            height: '22px',
            fontSize: '12px'
          }}
        />
      ))}
      <CenterFlex width="auto" color="#6476a0" fontSize="14px" mt="-20px">
        +
      </CenterFlex>
      <LHCNum
        content={extraNum?.value}
        showZodiac={true}
        isExtraNum={true}
        style={{
          width: '22px',
          height: '22px',
          fontSize: '12px'
        }}
      />
    </CenterFlex>
  )
}

export default ({ publicState }) => {
  const { trendChartState, lotteryDrawData, game } = publicState
  const { trendChartModel, trendChartModelList, handleChange } = trendChartState
  const categoryData = useMemo(
    () => trendChartModelList.filter(s => s.title !== '龙虎'),
    [trendChartModelList]
  )
  useEffect(() => {
    if (!categoryData?.find(s => s.title === trendChartModel.title)) {
      handleChange('trendChartModel', categoryData[0])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryData])

  const trendField = publicState.data?.trendField
  const chain = publicState?.data?.chain
  return (
    <Layout>
      <Flex height="auto" borderTop="1px solid #E7EAF9" flexDirection="column">
        <BetweenFlex height="auto">
          <Col bg="#f6f9fe" borderBottom="1px solid #e7eaf9" width="25%">
            期数
          </Col>
          <Col
            bg="#f6f9fe"
            borderBottom="1px solid #e7eaf9"
            borderRight="none"
            flex="1"
          >
            开奖号码
          </Col>
        </BetweenFlex>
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
              height="50px"
              borderBottom="1px solid #e7eaf9"
            >
              <CenterFlex
                flexDirection="column"
                width="25%"
                height="100%"
                borderRight="1px solid #e7eaf9"
                onClick={() => {
                  verifyBlockHash(item.block_num, { chain })
                }}
              >
                <Text color="#6476A0" fontSize="12px">
                  {item.periods?.slice?.(-10)}
                </Text>
                <Text color="#6476A0" fontSize="12px">
                  <Text
                    color="active"
                    fontSize="12px"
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
      </Flex>
    </Layout>
  )
}

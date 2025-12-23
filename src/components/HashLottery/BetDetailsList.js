import React from 'react'
import { StartFlex, CenterFlex, Text, BetweenFlex } from 'components/El'
import { CURRENCY_UNIT } from 'enum'

export default ({
  period = '',
  paramBet = {},
  currency,
  data,
  game,
  betDetailsList = [],
  formatShowOdds,
  ...props
}) => {
  const _list =
    betDetailsList?.length > 0
      ? betDetailsList
      : [
          {
            name: paramBet?.full_name,
            content: paramBet?.bet_content,
            odds: game?.odds
              ?.split('|')
              ?.map(s => formatShowOdds(s))
              ?.join?.('/'),
            amount: paramBet?.bet_amount
          }
        ]

  return (
    <div style={{ height: 'auto', width: '100%', boxSizing: 'border-box' }}>
      <CenterFlex bg="#f6f9fe" height="40px" borderRadius="8px 8px 0 0">
        <Text color="#575e71" fontWeight="600" fontSize="12px">
          当前
          <Text color="active" fontWeight="600" fontSize="12px">
            {period?.slice?.(-10)}
          </Text>
          期选择
          <Text color="active" fontWeight="600" fontSize="12px">
            {paramBet?.bets_nums}
          </Text>
          注，总下注金额
          <Text color="active" fontWeight="600" fontSize="12px">
            {paramBet?.bet_amount}
          </Text>
          {CURRENCY_UNIT[currency]}
        </Text>
      </CenterFlex>
      <CenterFlex color="#000" fontSize="14px" height="30px">
        {data?.name}-下注清单
      </CenterFlex>
      <div
        style={{
          maxHeight: '300px',
          overflow: 'auto',
          height: 'auto',
          width: '100%',
          padding: '0 10px',
          boxSizing: 'border-box'
        }}
      >
        <StartFlex
          flexDirection="column"
          height="auto"
          borderRadius="8px"
          bg="#f6f9fe"
          padding="10px 0"
          style={{
            gap: '10px'
          }}
        >
          {_list.map((item, index) => {
            return (
              <BetweenFlex
                height="auto"
                minHeight="20px"
                padding="0 5px"
                key={index}
              >
                <Text
                  color="#909fbb"
                  fontSize="12px"
                  style={{
                    whiteSpace: 'normal',
                    wordBreak: 'break-all',
                    overflowWrap: 'break-word'
                  }}
                  minWidth="20%"
                  textAlign="left"
                >
                  {item?.name}
                </Text>
                <CenterFlex width="auto" flex='1'>
                  <Text
                    color="#909fbb"
                    fontSize="12px"
                    style={{
                      whiteSpace: 'normal',
                      wordBreak: 'break-all',
                      overflowWrap: 'break-word'
                    }}
                  >
                    {item?.content}
                  </Text>
                </CenterFlex>

                <Text
                  color="#909fbb"
                  fontSize="12px"
                  style={{
                    whiteSpace: 'normal',
                    wordBreak: 'break-all',
                    overflowWrap: 'break-word'
                  }}
                  // maxWidth="30%"
                  // minWidth="30%"
                  minWidth="20%"
                  textAlign="right"
                >
                  {item?.amount} * {item?.odds}
                </Text>
              </BetweenFlex>
            )
          })}
        </StartFlex>
      </div>
    </div>
  )
}

import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { StartFlex, Text, CenterFlex, Img } from 'components/El'
import { dealGrants } from 'utils'
import { FAIT_INFO } from 'enum'

const Mark = styled(CenterFlex)`
  position: absolute;
  right: 0;
  top: 0;
  width: auto;
  height: auto;
  padding: 2px 3px;
  color: #fff;
  font-size: 8px;
  border-bottom-left-radius: 8px;
  border-top-right-radius: 8px;
  background-color: #24b3a2;
`

const Unit = require('assets/recharge/unit_sm.png')

const CustomerIconTab = ({
  amountList = [],
  values,
  channel,
  setFieldValue,
  setFieldTouched,
  onPage
}) => {
  const { t } = useTranslation()
  return (
    <StartFlex flexWrap="wrap" height="auto" mt="10px">
      {amountList.map((s, i) => {
        const active = Number(s) === values.amount
        return (
          <CenterFlex
            flexDirection="column"
            key={i}
            width="32%"
            height="60px"
            borderRadius="8px"
            mb="5px"
            bg={active ? 'active' : '#f6f9fe'}
            mr={(i + 1) % 5 === 0 ? '0' : '1.25%'}
            onClick={() => {
              setTimeout(() => {
                setFieldTouched('amount', true)
              }, 0)
              setFieldValue('amount', Number(s))
            }}
            style={{ position: 'relative' }}
          >
            <CenterFlex height="auto" my="3px">
              <Img src={Unit} width="12px" height="12px" />
              <Text
                ml="4px"
                fontSize="14px"
                color={active ? '#fff' : 'active'}
                fontWeight="600"
              >
                {dealGrants(s, channel?.grants)}
              </Text>
            </CenterFlex>

            <Text fontSize="12px" color={active ? '#fff' : '#909fbb'} my="3px">
              {s}
              {FAIT_INFO[channel?.name]?.unit}
            </Text>
            {channel?.grants > 0 && (
              <Mark>
                {t('送')}
                {channel.grants}%
              </Mark>
            )}
          </CenterFlex>
        )
      })}
    </StartFlex>
  )
}
export default CustomerIconTab

import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import { setVisible } from 'slices/ui'
import MessageModel from 'components/MessageModel'
import { CenterFlex, Text, Flex } from 'components/El'

const GroupLayout = styled.div`
  position: relative;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: max-content;
  gap: 5px;
  height: auto;
  flex: 1;
`

const Contents = ({ chartSetState, hideClick }) => {
  const { t } = useTranslation()
  const { chartModeList, chartSetLocalState, handleChange } = chartSetState
  const [_chartMode, setChartMode] = useState(chartSetLocalState.chartMode)
  const [_chartModeType, setChartModeType] = useState(
    chartSetLocalState.chartModeType
  )
  return (
    <Flex flexDirection="column" padding="10px">
      {chartModeList.map((item, index) => {
        return (
          <Flex height="auto" key={index} mb="10px">
            <Text color="#575e71" fontSize="14px" lineHeight="20px" mr="10px">
              {t(item.title)}
            </Text>
            <GroupLayout>
              {item.list.map((s, i) => {
                const active = _chartMode.fullName === s.fullName
                return (
                  <CenterFlex
                    height="20px"
                    key={i}
                    borderRadius="6px"
                    fontSize="12px"
                    bg={active ? 'active' : '#c5cee0'}
                    color={'#fff'}
                    onClick={() => {
                      setChartMode(s)
                      setChartModeType(item)
                    }}
                  >
                    {t(s.name)}
                  </CenterFlex>
                )
              })}
            </GroupLayout>
          </Flex>
        )
      })}
      <CenterFlex mt="8px" height="30px">
        <CenterFlex
          width="110px"
          borderRadius="8px"
          margin="0 8px"
          bg={'active'}
          color={'#fff'}
          fontSize={'14px'}
          onClick={() => {
            handleChange({
              chartMode: _chartMode,
              chartModeType: _chartModeType
            })
            hideClick()
          }}
        >
          {t('确认')}
        </CenterFlex>
        <CenterFlex
          width="110px"
          borderRadius="8px"
          margin="0 8px"
          bg={'#e1f1ff'}
          color={'active'}
          fontSize={'14px'}
          onClick={hideClick}
        >
          {t('取消')}
        </CenterFlex>
      </CenterFlex>
    </Flex>
  )
}
export default ({ chartSetState }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type } = useSelector(state => state.ui)
  const show = visible && type === 'ChartSetModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('走势图设置')}
      buttonShow={false}
      chartSetState={chartSetState}
      Contents={Contents}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        width: '90%',
        background: '#fff'
      }}
    />
  ) : null
}

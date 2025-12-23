import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Flex, Img, CenterFlex, StartFlex, Text } from 'components/El'
import { GameBlockLayout } from './GameLayoutCom'

const TextArea = styled.textarea`
  width: 100%;
  height: 128px;
  font-size: 14px;
  padding: 15px;
  box-sizing: border-box;
  border-radius: 8px;
  background-color: #f6f9fe;
  outline: none;
  border: none;
  margin-bottom: 10px;
  &::placeholder {
    color: #aab7cf;
  }
`

const DefaultTip = () => {
  const { t } = useTranslation()
  return (
    <Flex flexDirection="column" height="auto">
      <Text fontSize="12px" color="#575e71" lineHeight="22px">
        {t('温馨提示')}：
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="22px">
        •&nbsp;{t('1、请把您已有的大底号码粘贴到上方的文本框中')}；
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="22px">
        •&nbsp;
        {t(
          '2、每个号码以空格间隔，单注号码分割支持逗号(,)、分号(;)、回车(换行)'
        )}
        。
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="22px">
        {t('提示')}：
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="22px">
        1、01 02 03 04 05,06 07 08 09 10
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="22px">
        2、01 02 03 04 05;06 07 08 09 10
      </Text>
    </Flex>
  )
}

const DefaultHeader = () => {
  const { t } = useTranslation()
  return (
    <Flex height="40px">
      <Text color="#000" fontSize="14px" lineHeight="40px">
        {t('将号码粘贴到下方区域')}
      </Text>
    </Flex>
  )
}

function trimToNumbers(str) {
  return str?.replace(/\s+/g, '')?.replace(/^[^\d+\-*.]+|[^\d+\-*.]+$/g, '')
}

export default ({
  privateState,
  publicState,
  Tip = DefaultTip,
  Header = null,
  numRule = /^0[1-9]$|^10$|^11$/,
  sectionIndex = 0,
  singleBetLength = 0, //单注长度 默认0 不限制
  isRepeatNumber = false,
  isOrder = false, //  号码相同，顺序不同时是否为重复注单
  ...props
}) => {
  const { t } = useTranslation()
  const {
    formatElevenInputBet,
    handleElevenInputChange,
    betList,
    resetCounter,
    handleInitState
  } = privateState
  const [input, setInput] = useState('')
  const hasErrorDuplication =
    betList[sectionIndex].join(',') !== trimToNumbers(input)
  useEffect(() => {
    setInput('')
  }, [resetCounter])
  return (
    <Flex flexDirection="column" height="auto" padding="5px 15px">
      <GameBlockLayout
        style={{ boxShadow: 'none', padding: 0, marginBottom: 0 }}
      >
        {Header || <DefaultHeader />}
        <TextArea
          placeholder={t('粘贴或输入您的号码内容')}
          value={input}
          // autoFocus={true}
          onChange={e => {
            const value = e.target.value
              .replace(/[^\d\s]/g, ',')
              .replace(/\n/g, ',')
            e.target.value = value
            setInput(value)
            handleElevenInputChange({
              numRule,
              sectionIndex,
              value,
              singleBetLength,
              isRepeatNumber,
              isOrder
            })
          }}
        />
        <StartFlex height="40px" justifyContent="flex-end">
          <CenterFlex
            fontSize="14px"
            color={hasErrorDuplication ? '#fff' : '#aab7cf'}
            bg={hasErrorDuplication ? 'active' : '#e7ebf9'}
            borderRadius="8px"
            width="150px"
            style={{
              cursor: 'pointer'
            }}
            onClick={() => {
              const arr = formatElevenInputBet({
                numRule,
                value: input,
                singleBetLength,
                isRepeatNumber,
                isOrder
              })
              const newValue = arr.join(',')
              setInput(newValue)
            }}
          >
            {t('删除错误及重复号码')}
          </CenterFlex>
          <CenterFlex
            bg="#e1f1ff"
            borderRadius="8px"
            width="80px"
            ml="10px"
            style={{
              cursor: 'pointer'
            }}
            onClick={() => {
              // handleElevenInputChange({
              //   numRule,
              //   sectionIndex,
              //   value: '',
              //   singleBetLength,
              //   isRepeatNumber,
              //   isOrder
              // })
              // setInput('')
              handleInitState()
            }}
          >
            <Img
              src={require('assets/icons/clearActive.png')}
              width="12px"
              height="auto"
              mr="4px"
            />
            <Text fontSize="14px" color="active">
              {t('清空')}
            </Text>
          </CenterFlex>
        </StartFlex>
      </GameBlockLayout>
      <Tip />
    </Flex>
  )
}

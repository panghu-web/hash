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
        •&nbsp;{t('请把您已有的大底号码粘贴到上方的文本框中')}；
      </Text>
      <Text fontSize="12px" color="#575e71" lineHeight="22px">
        •&nbsp;{t('单注号码分隔支持逗号(,)、分号(;)、空格( )、回车(换行)')}。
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

export default ({
  privateState,
  publicState,
  Tip = DefaultTip,
  Header = null,
  sectionIndex = 0,
  singleBetLength = 0, //单注长度 默认0 不限制
  isRepeatNumber = true, //是否支持重复数字为注单 如 111 222 333
  isOrder = false, //  号码相同，顺序不同时是否为重复注单
  isAAB = false, // 号码必须位 AAB ABA BAA格式
  isABC = false, // 号码必须位 ABC CBA ACB CAB格式
  numRule = /^[0-9]+$/,
  ...props
}) => {
  const { t } = useTranslation()
  const {
    handleInputChange,
    formatInputBet,
    betList,
    resetCounter,
    handleInitState
  } = privateState
  const [input, setInput] = useState('')
  const hasErrorDuplication = betList[sectionIndex].join(' ') !== input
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
            const value = e.target.value.replace(/\D/g, ' ')
            e.target.value = value
            setInput(value)
            handleInputChange({
              sectionIndex,
              value,
              singleBetLength,
              isRepeatNumber,
              isOrder,
              isAAB,
              isABC,
              numRule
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
              const arr = formatInputBet({
                value: input,
                singleBetLength,
                isRepeatNumber,
                isOrder,
                isAAB,
                isABC,
                numRule
              })
              const newValue = arr.join(' ')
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
              // handleInputChange({
              //   sectionIndex,
              //   value: '',
              //   singleBetLength,
              //   isRepeatNumber,
              //   isOrder,
              //   numRule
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

import React, { useState, useMemo, useEffect, useCallback } from 'react'
import { Input as AntdInput } from 'antd'
import areaCode from 'data/areaCode.json'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { BetweenFlex, CenterFlex, ColumnFlex, StartFlex, Text } from './El'
import MessageModel from './MessageModel'
import { useTranslation } from 'react-i18next'
import IconFont from './IconFont2'
import { FixedSizeList as List } from 'react-window'
import 'antd/lib/input/style/index.css'
const Input = styled(AntdInput)`
  border-radius: 8px !important;
  width: calc(100% - 10px) !important;
  input::placeholder {
    color: #aaaaaa !important;
    font-size: 12px !important;
  }
`
const ITEM_HEIGHT = 44

const Select = styled(CenterFlex)`
  align-self: flex-start;
  width: auto;
  height: 40px;
  border: 1px solid #e7ebf9;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  cursor: pointer;
  position: relative;
  font-size: 14px;
  padding: 0 8px;
  box-sizing: border-box;
  user-select: none;
  gap: 5px;
  transition: all 0.2s ease;

  &:hover {
    border-color: #4285f4;
    box-shadow: 0 0 0 2px rgba(66, 133, 244, 0.1);
  }

  ${props =>
    props.disabled &&
    `
    background: #F6F9FE;
    color: #aaaaaa;
    cursor: not-allowed;
    
    &:hover {
      border-color: #e7ebf9;
      box-shadow: none;
    }
  `}
`

const AreaCodeSelectModalContent = ({ extra, ...props }) => {
  const { setFieldValue, setVisible, selected, name } = extra
  const { t } = useTranslation()
  const [search, setSearch] = useState('')

  // 搜索过滤
  const filteredAreaCode = useMemo(() => {
    if (!search) return areaCode
    return areaCode.filter(
      item =>
        (item.name_zh && item.name_zh.includes(search)) ||
        (item.name && item.name.toLowerCase().includes(search.toLowerCase())) ||
        (item.dial_code && item.dial_code.includes(search))
    )
  }, [search])

  const Row = useCallback(
    ({ index, style }) => {
      const item = filteredAreaCode[index]
      return (
        <BetweenFlex
          height={`${ITEM_HEIGHT}px`}
          style={{
            ...style,
            borderBottom: '1px solid #E7EBF9',
            cursor: 'pointer',
            alignItems: 'center'
          }}
          padding="5px 10px"
          onClick={() => {
            if (setFieldValue) {
              setFieldValue(name, item.dial_code)
            }
            if (setVisible) {
              setVisible(false)
            }
          }}
        >
          <CenterFlex width="auto" style={{ gap: '10px' }}>
            <Text color="#5E5F6F" fontSize="14px">
              {item.flag}
            </Text>
            <Text color="#5E5F6F" fontSize="14px">
              {item.name_zh || item.name}
            </Text>
          </CenterFlex>
          <Text color="#5E5F6F" fontSize="14px">
            {item.dial_code}
          </Text>
        </BetweenFlex>
      )
    },
    [filteredAreaCode, name, setFieldValue, setVisible]
  )

  return (
    <ColumnFlex
      padding="10px 0"
      style={{
        gap: '10px',
        minHeight: 300,
        maxHeight: 400
      }}
    >
      <Input
        prefix={
          <IconFont
            className={'icon-sousuo'}
            style={{
              fontSize: '16px',
              color: '#666666'
            }}
          />
        }
        placeholder="请输入国家或区号可进行查询"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <StartFlex bg="#F6F9FE" padding="5px 10px">
        <Text color="#5E5F6F" fontSize="12px">
          {t('所在地')}
        </Text>
      </StartFlex>
      <BetweenFlex padding="5px 10px">
        <CenterFlex width="auto" style={{ gap: '10px' }}>
          <Text color="#5E5F6F" fontSize="14px">
            {selected.flag}
          </Text>
          <Text color="#5E5F6F" fontSize="14px">
            {selected.name_zh}
          </Text>
        </CenterFlex>
        <Text color="#5E5F6F" fontSize="14px">
          {selected.dial_code}
        </Text>
      </BetweenFlex>
      <StartFlex bg="#F6F9FE" padding="5px 10px">
        <Text color="#5E5F6F" fontSize="12px">
          {t('国家/地区')}
        </Text>
      </StartFlex>
      <List
        height={200}
        itemCount={filteredAreaCode.length}
        itemSize={ITEM_HEIGHT}
        width="100%"
      >
        {({ index, style }) => {
          return <Row index={index} style={style} />
        }}
      </List>
    </ColumnFlex>
  )
}
// 区号弹框
const AreaCodeSelectModal = ({
  visible,
  setVisible,
  dispatch,
  setFieldValue,
  values,
  selected,
  name
}) => {
  const show = visible
  //   const show = true

  const { t } = useTranslation()

  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('选择归属地')}
      buttonShow={false}
      Contents={AreaCodeSelectModalContent}
      hideMaskClick={() => {
        setVisible(false)
      }}
      extra={{
        setFieldValue,
        setVisible,
        values,
        selected,
        name
      }}
      hideClick={() => {
        setVisible(false)
      }}
    />
  ) : null
}

const AreaCodeSelect = ({
  values = {},
  setFieldValue,
  disabled = false,
  name = 'country_code'
}) => {
  const [visible, setVisible] = useState(false)
  const dispatch = useDispatch()
  const { country } = useSelector(state => state.hash)
  const { country_code } = useSelector(state => state.user) || {}

  // 当前选中的区号
  const selected = useMemo(() => {
    return (
      areaCode.find(item => item.dial_code === values[name]) ||
      areaCode.find(item => item.dial_code === country_code) ||
      areaCode.find(item => item.name_zh === country) ||
      areaCode.find(item => item.name_zh === '中国')
    )
  }, [country, country_code, name, values])

  console.log('selected', selected)
  useEffect(() => {
    visible
      ? (document.body.style.overflow = 'hidden')
      : (document.body.style.overflow = 'auto')
  }, [visible])

  useEffect(() => {
    if (setFieldValue && selected?.dial_code) {
      setFieldValue(name, selected.dial_code, false)
    }
  }, [selected, setFieldValue, name])
  return (
    <>
      <Select
        disabled={disabled}
        onClick={() => {
          if (disabled) return
          setVisible(true)
        }}
      >
        <Text color="#5E5F6F" fontSize="14px">
          {selected.flag}
        </Text>
        {/* <Text
          style={{
            whiteSpace: 'nowrap'
          }}
          color="#5E5F6F"
          fontSize="14px"
        >
          {selected.name_zh.length > 3
            ? selected.name_zh.slice(0, 3) + '…'
            : selected.name_zh}
        </Text> */}
        <Text color="#5E5F6F" fontSize="14px">
          {selected.dial_code}
        </Text>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          style={{
            transition: 'transform 0.2s ease',
            transform: visible ? 'rotate(180deg)' : 'rotate(0deg)',
            marginLeft: '4px'
          }}
        >
          <path
            d="M3 4.5L6 7.5L9 4.5"
            stroke={disabled ? '#aaaaaa' : '#5E5F6F'}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Select>

      <AreaCodeSelectModal
        values={values}
        visible={visible}
        setVisible={setVisible}
        dispatch={dispatch}
        setFieldValue={setFieldValue}
        selected={selected}
        name={name}
      />
    </>
  )
}

export default AreaCodeSelect

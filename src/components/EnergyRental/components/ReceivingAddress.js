// 接收地址

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { ColumnFlex, BetweenFlex, StartFlex } from 'components/El'
import { Text, Button } from 'components/El'
import FormField from 'components/FormField'
import { useDispatch, useSelector } from 'react-redux'
import { checkAddressValid, fetchEnergyActivity } from 'slices/energy'
import styled from 'styled-components'
import { Field, useFormikContext } from 'formik'

import { useTranslation } from 'react-i18next'
import { Title } from '../Balance'
import { Toast } from 'antd-mobile'
import { useEnergyRentalContext } from '../contexts/EnergyRentalContext'

// 输入框样式 - 使用伪元素实现placeholder
const EditableDiv = styled.div`
  &::before {
    content: attr(data-placeholder);
    color: #aab7cf;
    font-size: 12px;
    position: absolute;
    top: 15px;
    left: 15px;
    right: 15px;
    line-height: 1.5;
    pointer-events: none;
    white-space: pre-wrap;
    display: ${props => (props.isEmpty && !props.isFocused ? 'block' : 'none')};
  }
`

// // 自定义的带颜色显示的文本域组件
// const ColoredTextarea = styled.div`
//   min-height: 100px;
//   width: 100%;
//   box-sizing: border-box;
//   border-radius: 8px;
//   font-size: 14px;
//   padding: 15px;
//   color: #575e71;
//   background-color: #f6f9fe;
//   border: ${p => (p.isValid ? `1px solid #ff3636` : `1px solid #e7ebf9`)};
//   font-family: inherit;
//   line-height: 1.5;
//   white-space: pre-wrap;
//   word-wrap: break-word;
//   outline: none;
//   overflow-y: auto;
//   cursor: text;

//   &:focus {
//     border: 1px solid #4080ff;
//   }

//   &:empty::before {
//     content: attr(data-placeholder);
//     color: #aab7cf;
//     font-size: 12px;
//   }

//   ${p =>
//     p.isValid &&
//     `
//     background-color:#ffe8e8;
//     border:1px solid #ff3636;
//     &:focus {
//       border: 1px solid #ff3636;
//     }
//   `}
// `

// 地址样式映射 - 移到组件外面避免重复创建
const getAddressStyle = (address, addressStatus) => {
  if (addressStatus.active_address?.includes(address)) {
    return { color: '#24B3A2', fontWeight: '500' } // 绿色 - 有效
  }
  if (addressStatus.invalid_address?.includes(address)) {
    return { color: '#FF3636', fontWeight: '500' } // 红色 - 无效
  }
  if (addressStatus.inactive_address?.includes(address)) {
    return { color: '#909FBB', fontWeight: '500' } // 灰色 - 未激活
  }
  return { color: '#575e71' } // 默认颜色
}

// 用contentEditable的简单实现
const ColoredFormField = ({
  name,
  placeholder,
  errors,
  touched,
  onBlur,
  addressStatus
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const editableRef = useRef(null)
  const isValid = errors?.[name] && touched?.[name]
  const { values } = useFormikContext()
  const fieldValue = values[name]

  // 应用颜色的函数
  const applyColors = useCallback(
    value => {
      if (!editableRef.current || isFocused) return

      // 如果内容为空，清空innerHTML
      if (!value || !value.trim()) {
        editableRef.current.innerHTML = ''
        return
      }

      const lines = value.split('\n')
      const coloredHTML = lines
        .map(line => {
          const trimmedLine = line.trim()
          // 跳过空行，不创建无意义的div
          if (!trimmedLine) return ''

          const style = getAddressStyle(trimmedLine, addressStatus)
          const color = style.color
          return `<div style="color: ${color}; font-weight: ${style.fontWeight ||
            'normal'}">${trimmedLine}</div>`
        })
        .filter(html => html) // 过滤掉空字符串
        .join('')

      editableRef.current.innerHTML = coloredHTML
    },
    [addressStatus, isFocused]
  )

  // 监听addressStatus变化，自动重新着色
  useEffect(() => {
    if (!isFocused && editableRef.current) {
      applyColors(editableRef.current.innerText)
    }
  }, [addressStatus, isFocused, applyColors])

  // 监听fieldValue变化，在初始值设置时显示内容
  useEffect(() => {
    if (fieldValue && !isFocused && editableRef.current) {
      // 如果有值且不在编辑状态，显示内容
      if (editableRef.current.innerText !== fieldValue) {
        editableRef.current.innerText = fieldValue
        // 延迟应用颜色，确保DOM更新完成
        setTimeout(() => {
          applyColors(fieldValue)
        }, 0)
      }
    } else if (!fieldValue && !isFocused && editableRef.current) {
      // 如果值为空且不在编辑状态，清空内容
      editableRef.current.innerHTML = ''
    }
  }, [fieldValue, isFocused, applyColors])

  return (
    <Field name={name}>
      {({ field, form }) => {
        const handleInput = e => {
          const text = e.target.innerText || ''
          const lines = text.split('\n').filter(line => line.trim())

          // 检查重复地址
          const uniqueAddresses = new Set()
          const duplicateLines = []

          for (const line of lines) {
            const trimmedLine = line.trim()
            if (uniqueAddresses.has(trimmedLine)) {
              duplicateLines.push(trimmedLine)
            } else {
              uniqueAddresses.add(trimmedLine)
            }
          }

          // 如果有重复地址，显示提示并去重
          if (duplicateLines.length > 0) {
            Toast.fail('不能输入重复的地址')
            const uniqueText = Array.from(uniqueAddresses).join('\n')
            editableRef.current.innerText = uniqueText
            form.setFieldValue(name, uniqueText)
            return
          }

          form.setFieldValue(name, text)

          // 只在真正输入时才设置为编辑模式
          if (!isFocused) {
            setIsFocused(true)
            if (editableRef.current) {
              editableRef.current.innerText = text
            }
          }
        }

        const handleBlur = e => {
          form.setFieldTouched(name, true)
          setIsFocused(false)

          // 应用地址颜色（包括空内容的情况，用于显示placeholder）
          applyColors(field.value)

          if (onBlur) {
            // 创建模拟的事件对象
            const mockEvent = {
              target: { value: field.value, name }
            }
            onBlur(mockEvent)
          }
        }

        const handleFocus = () => {
          setIsFocused(true)
          // 聚焦时切换到编辑模式，确保显示当前值
          if (editableRef.current) {
            editableRef.current.innerText = field.value || ''
          }
        }

        // 判断是否为空（用于CSS伪元素显示placeholder）
        const isEmpty = !fieldValue || !fieldValue.trim()

        return (
          <StartFlex
            flexDirection="column"
            height="auto"
            style={{
              alignItems: 'flex-start',
              position: 'relative'
            }}
          >
            <div style={{ position: 'relative', width: '100%' }}>
              <EditableDiv
                ref={editableRef}
                contentEditable
                suppressContentEditableWarning={true}
                onInput={handleInput}
                onBlur={handleBlur}
                onFocus={handleFocus}
                isEmpty={isEmpty}
                isFocused={isFocused}
                data-placeholder={placeholder}
                style={{
                  minHeight: '150px',
                  maxHeight: '250px',
                  width: '100%',
                  boxSizing: 'border-box',
                  borderRadius: '8px',
                  fontSize: '14px',
                  padding: '15px',
                  color: '#575e71',
                  backgroundColor: '#f6f9fe',
                  border: isValid ? '1px solid #ff3636' : '1px solid #e7ebf9',
                  fontFamily: 'inherit',
                  lineHeight: '1.5',
                  outline: 'none',
                  whiteSpace: 'pre-wrap',
                  wordWrap: 'break-word',
                  overflow: 'auto',
                  cursor: 'text',
                  position: 'relative',
                  ...(isValid && {
                    backgroundColor: '#ffe8e8'
                  }),
                  ...(isFocused && {
                    border: '1px solid #4080ff'
                  })
                }}
              />
            </div>
          </StartFlex>
        )
      }}
    </Field>
  )
}

export default function ReceivingAddress({
  errors,
  touched,
  onAddressStatusChange
}) {
  const { address } = errors || {}
  const { t } = useTranslation()
  const formik = useFormikContext()
  const { type } = useEnergyRentalContext()
  const { loading } = useSelector(state => state.energy) || {}

  // 根据初始值判断是否为批量模式
  const shouldBeBatch = Boolean(
    formik.values.batch_address && formik.values.batch_address.trim()
  )
  const [isBatch, setIsBatch] = useState(shouldBeBatch)

  const [addressStatus, setAddressStatus] = useState({
    active_address: [],
    inactive_address: [],
    invalid_address: []
  })
  const [isChecking, setIsChecking] = useState(false)
  const dispatch = useDispatch()

  // 当切换单个 和 批量购买时 重置两个输入框状态
  useEffect(() => {
    setAddressStatus({
      active_address: [],
      inactive_address: [],
      invalid_address: []
    })
  }, [isBatch])

  // 当地址状态改变时，通知父组件
  useEffect(() => {
    if (onAddressStatusChange) {
      onAddressStatusChange(addressStatus)
    }
  }, [addressStatus, onAddressStatusChange])

  // 用ref存储address值避免闭包问题
  const addressRef = useRef(address)
  useEffect(() => {
    addressRef.current = address
  }, [address])

  // 检测地址有效性
  const checkAddresses = useCallback(
    async addressText => {
      if (
        !addressText ||
        !addressText.trim() ||
        addressRef.current ||
        loading
      ) {
        return
      }

      setIsChecking(true)
      try {
        dispatch(fetchEnergyActivity(addressText.trim())).catch(console.warn)
        // 直接把完整的文本传给后端，让后端一次性处理
        const result = await dispatch(
          checkAddressValid(addressText.trim())
        ).catch(error => {
          error && Toast.fail(error.message || '检测地址失败')
        })

        if (result && result.code === 200) {
          // 根据后端返回的统计结果设置状态
          const {
            active_address = [],
            inactive_address = [],
            invalid_address = []
          } = result.data || {}
          setAddressStatus({
            active_address,
            inactive_address,
            invalid_address
          })
        }
      } catch (error) {
        Toast.fail('检测地址失败')
      } finally {
        setIsChecking(false)
      }
    },
    [dispatch, loading]
  )

  // 处理失去焦点事件
  const handleBlur = useCallback(
    e => {
      const value = e?.target?.value
      if (!value) return

      if (value && value.trim()) {
        checkAddresses(value)
      }
    },
    [checkAddresses]
  )

  const handleToggleBatch = useCallback(() => {
    setIsBatch(prev => !prev)
    setAddressStatus({
      active_address: [],
      inactive_address: [],
      invalid_address: []
    })
    setIsChecking(false)

    // 👇 清空 formik 中两个字段的值
    formik.setFieldValue('address', '')
    formik.setFieldValue('batch_address', '')

    // 👇 清空 touched 和 error（可选）
    formik.setFieldTouched('address', false)
    formik.setFieldTouched('batch_address', false)
    formik.setFieldError('address', '')
    formik.setFieldError('batch_address', '')
  }, [formik])

  return useMemo(() => {
    return (
      <ColumnFlex style={{ gap: '5px' }}>
        <BetweenFlex>
          {!['activation'].includes(type) ? (
            <Title>{isBatch ? '批量接收地址' : '接收地址'} </Title>
          ) : (
            <Title>{isBatch ? '批量激活地址' : '激活地址'} </Title>
          )}
          <Button
            height="auto"
            width="auto"
            bg="#24B3A2"
            color="#fff"
            padding="5px"
            type="button"
            onClick={handleToggleBatch}
          >
            <Text color="#fff" fontSize="12px">
              {['activation'].includes(type)
                ? isBatch
                  ? '单个激活'
                  : '批量激活'
                : isBatch
                ? '单个购买'
                : '批量购买'}
            </Text>
          </Button>
        </BetweenFlex>
        <ColumnFlex>
          {isBatch ? (
            <ColoredFormField
              placeholder={t(
                '请填写批量接收地址，一行一个地址，如下\nTUUydW1SzvVKM1QE1HbjXjopURk44U4267\nTUUydW1SzvVKM1QE1HbjXjopURk44U4268\nTUUydW1SzvVKM1QE1HbjXjopURk44U4268'
              )}
              name="batch_address"
              errors={errors}
              touched={touched}
              onBlur={handleBlur}
              addressStatus={addressStatus}
            />
          ) : (
            <FormField
              placeholder={t('请输入收地址')}
              name="address"
              type="text"
              errors={errors}
              touched={touched}
              onBlur={handleBlur}
            />
          )}

          {/* 地址状态显示 -仅批量查询时显示 - 仅在有检测结果或检测中时显示 */}
          {(isChecking ||
            addressStatus.active_address?.length > 0 ||
            addressStatus.inactive_address?.length > 0 ||
            addressStatus.invalid_address?.length > 0) && (
            <StartFlex style={{ gap: '15px' }}>
              {isChecking ? (
                <Text color="#909FBB" fontSize="12px">
                  检测中...
                </Text>
              ) : (
                <>
                  <Text color="#575E71" fontSize="12px">
                    总计:
                    {addressStatus.active_address?.length +
                      addressStatus.inactive_address?.length +
                      addressStatus.invalid_address?.length}
                  </Text>
                  <Text color="#24B3A2" fontSize="12px">
                    有效:{addressStatus.active_address?.length}
                  </Text>
                  <Text color="#FF3636" fontSize="12px">
                    无效:{addressStatus.invalid_address?.length}
                  </Text>
                  <Text color="#909FBB" fontSize="12px">
                    未激活:{addressStatus.inactive_address?.length}
                  </Text>
                </>
              )}
            </StartFlex>
          )}
        </ColumnFlex>
      </ColumnFlex>
    )
  }, [
    type,
    isBatch,
    handleToggleBatch,
    t,
    errors,
    touched,
    handleBlur,
    addressStatus,
    isChecking
  ])
}

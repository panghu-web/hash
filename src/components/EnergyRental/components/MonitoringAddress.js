// 监控地址

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react'
import { ColumnFlex, BetweenFlex, StartFlex, Img } from 'components/El'
import { Text, Button } from 'components/El'
import FormField from 'components/FormField'
import { useDispatch, useSelector } from 'react-redux'
import {
  checkAddressValid,
  fetchEnergyActivity,
  fetchEnergySmartAddress,
  updateSmartAddress
} from 'slices/energy'
import styled from 'styled-components'
import { Field, useFormikContext } from 'formik'
import { Switch } from 'antd-mobile'

import { useTranslation } from 'react-i18next'
import { Title } from '../Balance'
import { Toast } from 'antd-mobile'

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

// 批量地址组件
const ColoredFormField = ({
  name,
  placeholder,
  errors,
  touched,
  onBlur,
  addressStatus
}) => {
  const { t } = useTranslation()
  const [isFocused, setIsFocused] = useState(false)
  const editableRef = useRef(null)
  const isValid = errors?.[name] && touched?.[name]
  const { values, setFieldValue } = useFormikContext()
  const fieldValue = values[name]
  const dispatch = useDispatch()
  const { smartAddress = {} } = useSelector(state => state.energy)
  const { multiple = [] } = smartAddress

  // 初始化批量地址 - 基于multiple数据显示已保存的地址
  useEffect(() => {
    if (multiple.length > 0) {
      // 更新显示的文本为已保存的地址
      const addressText = multiple.map(item => item.address).join('\n')

      // 只在当前没有用户输入或输入内容与multiple不匹配时才更新
      if (!fieldValue || fieldValue.trim() !== addressText.trim()) {
        setFieldValue(name, addressText)
      }

      // 同步地址数组数据（保持数据结构一致性）
      const addresses = multiple.map(item => ({
        value: item.address,
        active: item.active,
        isSaved: true
      }))
      setFieldValue('address', addresses)
    } else if (multiple.length === 0 && !fieldValue) {
      // 如果没有已保存的地址且没有用户输入，清空数据
      setFieldValue('address', [])
      setFieldValue(name, '')
    }
  }, [multiple, setFieldValue, name, fieldValue])

  // 乐观更新切换监控状态
  const handleSwitch = useCallback(() => {
    // 检查是否有批量地址数据
    if (!multiple?.length) {
      Toast.fail('已保存的地址才能进行监控')
      return
    }

    // 获取当前监控状态（从multiple数据中获取）
    const currentActive = multiple[0]?.active || false
    const newActive = !currentActive

    // 构建要发送的地址列表（使用multiple中的地址）
    const addressList = multiple.map(item => item.address).join('\n')

    dispatch(
      updateSmartAddress({
        to_address: addressList,
        op_type: 1,
        active: newActive
      })
    )
      .then(() => {
        Toast.success('监控状态更新成功')
        // 成功后刷新列表以获取最新状态
        dispatch(fetchEnergySmartAddress({ op_type: 1 })).catch(console.warn)
      })
      .catch(error => {
        Toast.fail(error.message || '更新地址失败')
      })
  }, [dispatch, multiple])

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

  // 当切换模式时重置地址检测状态
  useEffect(() => {
    if (!fieldValue || !fieldValue.trim()) {
      editableRef.current && (editableRef.current.innerHTML = '')
    }
  }, [values.op_type, fieldValue])

  return (
    <Field name={name}>
      {({ field, form }) => {
        const handleInput = e => {
          const text = e.target.innerText || ''
          const lines = text.split('\n').filter(line => line.trim())

          // 检查重复地址
          const uniqueAddresses = new Set()
          const duplicates = new Set()

          lines.forEach(line => {
            const trimmedLine = line.trim()
            if (uniqueAddresses.has(trimmedLine)) {
              duplicates.add(trimmedLine)
            } else {
              uniqueAddresses.add(trimmedLine)
            }
          })

          // 如果有重复地址，显示提示并移除重复项
          if (duplicates.size > 0) {
            Toast.fail('不能输入重复的地址')
            const uniqueLines = Array.from(uniqueAddresses)
            const uniqueText = uniqueLines.join('\n')

            // 设置内容为去重后的地址
            if (editableRef.current) {
              editableRef.current.innerText = uniqueText
            }
            form.setFieldValue(name, uniqueText)
            // 更新地址数组
            form.setFieldValue(
              'address',
              uniqueLines.map(line => ({
                value: line,
                active: values.address?.[0]?.active || false,
                isSaved: true
              }))
            )
            return
          }

          // 如果超过50行，阻止输入并提示
          if (lines.length > 50) {
            Toast.fail('批量地址最多支持50行')
            // 保留前50行
            const first50Lines = lines.slice(0, 50)
            const first50Text = first50Lines.join('\n')

            // 设置内容为前50行
            if (editableRef.current) {
              editableRef.current.innerText = first50Text
            }
            form.setFieldValue(name, first50Text)
            // 更新地址数组，格式与单个地址保持一致
            form.setFieldValue(
              'address',
              first50Lines.map(line => ({
                value: line,
                active: values.address?.[0]?.active || false,
                isSaved: true
              }))
            )
            return
          }

          form.setFieldValue(name, text)
          // 更新地址数组，格式与单个地址保持一致
          form.setFieldValue(
            'address',
            lines.map(line => ({
              value: line,
              active: values.address?.[0]?.active || false,
              isSaved: true
            }))
          )

          // 只在真正输入时才设置为编辑模式
          if (!isFocused) {
            setIsFocused(true)
            // 切换到纯文本编辑模式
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
            <StartFlex>
              <Text color="#575E71" fontSize="12px">
                {t('启用批量监控')}
              </Text>
              <Switch
                checked={multiple?.[0]?.active || false}
                onChange={handleSwitch}
                style={{
                  '--checked-color': '#24B3A2',
                  '--unchecked-color': '#E7EBF9',
                  '--height': '26px',
                  '--width': '46px',
                  '--border-color': 'transparent'
                }}
              />
            </StartFlex>
          </StartFlex>
        )
      }}
    </Field>
  )
}

// 单个监控地址项组件
const MonitoringAddressItem = ({ index, errors, touched, onBlur, loading }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { values, setFieldValue } = useFormikContext()
  // 乐观更新切换监控状态
  const handleSwitch = useCallback(() => {
    if (!values.address?.[index]?.isSaved) {
      Toast.fail('已保存的地址才能进行监控')
      return
    }

    // 保存当前状态
    const currentActive = values.address?.[index]?.active
    const newActive = !currentActive

    // 乐观更新
    setFieldValue(`address.${index}.active`, newActive)

    dispatch(
      updateSmartAddress({
        to_address: values.address?.[index]?.value,
        op_type: 0,
        active: newActive // 使用新的状态值
      })
    )
      .then(() => {
        Toast.success('监控状态更新成功')
        // 成功后刷新列表
        dispatch(fetchEnergySmartAddress({ op_type: 0 })).catch(console.warn)
      })
      .catch(error => {
        // 失败时回滚到保存的状态
        setFieldValue(`address.${index}.active`, currentActive)
        Toast.fail(error.message || '更新地址失败')
      })
  }, [dispatch, index, values.address, setFieldValue])

  return useMemo(() => {
    const handleAddressChange = e => {
      const newValue = e.target.value.trim()

      if (!newValue) {
        // 清空地址时，如果该索引存在，则清空；否则不做任何操作
        if (values.address?.[index]) {
          const currentAddress = values.address || []
          const newAddress = [...currentAddress]
          newAddress[index] = { value: '', active: false, isSaved: false }
          setFieldValue('address', newAddress)
        }
        return
      }

      // 检查是否与其他输入框的地址重复
      const otherAddresses = (values.address || [])
        .filter((_, idx) => idx !== index)
        .map(addr => addr?.value || '')

      if (otherAddresses.includes(newValue)) {
        Toast.fail('不能输入重复的地址')
        // 清空当前输入
        setFieldValue(`address.${index}.value`, '')
        return
      }

      // 确保数组是完整的，避免稀疏数组
      const currentAddress = values.address || []
      const newAddress = [...currentAddress]

      // 填充数组到所需索引
      while (newAddress.length <= index) {
        newAddress.push({ value: '', active: false, isSaved: false })
      }

      // 设置完整的地址对象
      newAddress[index] = {
        value: newValue,
        active: false, // 新输入的地址默认未启用监控，需要用户手动启用
        isSaved: false
      }

      setFieldValue('address', newAddress)
    }

    return (
      <BetweenFlex
        style={{
          alignItems: 'center',
          position: 'relative',
          gap: '10px'
        }}
      >
        <ColumnFlex style={{ flex: 1 }}>
          <>
            <FormField
              // style={{
              //   paddingRight: '23%'
              // }}
              showMasked={values.address?.[index]?.active}
              maskType="address"
              placeholder={t('请输入收地址')}
              name={`address.${index}.value`}
              type="text"
              disabled={values.address?.[index]?.active}
              errors={errors}
              touched={touched}
              onBlur={onBlur}
              onChange={handleAddressChange}
              showClearButton={false}
            />
            {values.address?.[index]?.value && (
              <ColumnFlex
                width="auto"
                height="auto"
                style={{
                  alignItems: 'center',
                  position: 'absolute',
                  right: '0',
                  top: '20px',
                  transform: 'translateY(-50%)',
                  cursor: 'pointer'
                }}
              >
                <StartFlex>
                  {/* 清空按钮 */}
                  {values.address?.[index]?.value &&
                    !values.address?.[index]?.active && (
                      <Img
                        src={require('assets/agent/clear.png')}
                        width="14px"
                        height="auto"
                        onClick={() => {
                          setFieldValue(`address.${index}.value`, '')
                        }}
                      />
                    )}

                  <Switch
                    loading={loading}
                    checked={values.address?.[index]?.active}
                    onChange={handleSwitch}
                    style={{
                      '--checked-color': '#24B3A2',
                      '--unchecked-color': '#E7EBF9',
                      '--height': '26px',
                      '--width': '46px',
                      '--border-color': 'transparent'
                    }}
                  />
                </StartFlex>
              </ColumnFlex>
            )}
          </>
        </ColumnFlex>
      </BetweenFlex>
    )
  }, [
    t,
    index,
    errors,
    touched,
    onBlur,
    loading,
    values.address,
    handleSwitch,
    setFieldValue
  ])
}

export default function ReceivingAddress({
  errors,
  touched,
  onAddressStatusChange,
  setFieldValue
}) {
  const formik = useFormikContext()

  const { t } = useTranslation()
  const { loading, smartAddress: smartAddressData } =
    useSelector(state => state.energy) || {}
  const { op_type = 0 } = formik.values
  const smartAddress =
    op_type === 0 ? smartAddressData.single : smartAddressData.multiple

  const [addressStatus, setAddressStatus] = useState({
    active_address: [],
    inactive_address: [],
    invalid_address: []
  })
  const [isChecking, setIsChecking] = useState(false)
  const dispatch = useDispatch()
  // 根据初始值判断是否为批量模式
  const shouldBeBatch = Boolean(
    formik.values.batch_address && formik.values.batch_address.trim()
  )
  const [isBatch, setIsBatch] = useState(shouldBeBatch)

  // 切换批量模式
  const handleBatchToggle = useCallback(() => {
    const newIsBatch = !isBatch
    setIsBatch(newIsBatch)

    // 更新op_type
    setFieldValue('op_type', newIsBatch ? 1 : 0)

    // 重置地址检测状态
    setAddressStatus({
      active_address: [],
      inactive_address: [],
      invalid_address: []
    })

    // 清理表单数据，防止两种模式之间的数据污染
    if (newIsBatch) {
      // 切换到批量模式：清空单个地址数据
      setFieldValue('address', [])
    } else {
      // 切换到单个模式：清空批量地址数据
      setFieldValue('batch_address', '')
      setFieldValue('address', [])
    }

    // 重置表单验证状态
    formik.setTouched({})
    formik.setErrors({})
  }, [isBatch, setFieldValue, formik])

  // 监听 op_type 变化时获取地址列表
  useEffect(() => {
    // 获取对应模式的地址列表
    dispatch(fetchEnergySmartAddress({ op_type: formik.values.op_type })).catch(
      console.warn
    )
  }, [dispatch, formik.values.op_type])

  // 检测地址有效性
  const checkAddresses = useCallback(
    async addressText => {
      if (!addressText || !addressText.trim() || loading) {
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
      if (value && value.trim()) {
        checkAddresses(value)
      }
    },
    [checkAddresses]
  )
  // 当地址状态改变时，通知父组件
  useEffect(() => {
    if (onAddressStatusChange) {
      onAddressStatusChange(addressStatus)
    }
  }, [addressStatus, onAddressStatusChange])

  return useMemo(() => {
    return (
      <ColumnFlex style={{ gap: '5px' }}>
        <BetweenFlex>
          <Title>{t('监控地址')} </Title>
          <Button
            height="auto"
            width="auto"
            bg="#24B3A2"
            color="#fff"
            padding="5px"
            type="button"
            onClick={handleBatchToggle}
          >
            <Text color="#fff" fontSize="12px">
              {isBatch ? '单个监控' : '批量监控'}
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
              addressStatus={addressStatus}
              onBlur={handleBlur}
            />
          ) : (
            <ColumnFlex
              style={{
                maxHeight: '200px',
                overflowY: 'auto'
              }}
            >
              {smartAddress.length >= 3
                ? smartAddress.map((item, index) => (
                    <MonitoringAddressItem
                      smartAddress={item}
                      key={index}
                      setFieldValue={formik.setFieldValue}
                      index={index}
                      errors={errors}
                      touched={touched}
                      loading={loading}
                    />
                  ))
                : [0, 1, 2].map(index => (
                    <MonitoringAddressItem
                      smartAddress={smartAddress?.[index] || {}}
                      key={index}
                      setFieldValue={formik.setFieldValue}
                      index={index}
                      errors={errors}
                      touched={touched}
                      loading={loading}
                    />
                  ))}
            </ColumnFlex>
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
    t,
    isBatch,
    errors,
    touched,
    addressStatus,
    handleBlur,
    isChecking,
    smartAddress,
    formik.setFieldValue,
    loading,
    handleBatchToggle
  ])
}

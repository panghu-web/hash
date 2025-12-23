import React, { useState, useMemo, useRef } from 'react'
// import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, Text, Img } from 'components/El'
import { usePaste } from 'hooks/usePaste'

const show = require('assets/icons/xsdz.png')
const hide = require('assets/icons/ycdz.png')

const defaultField = {}
const defaultForm = {
  touched: {},
  errors: {}
}

/**
 * Formik Field 高阶组件
 * @param Input
 * @returns Componet
 */
const withIconField = Input => ({
  onChange,
  onPaste,
  onBlur = null,
  field = defaultField,
  form = defaultForm,
  ...props
}) => {
  // const { t } = useTranslation()
  const [passwordVisible, setPasswordVisible] = useState(false)
  const inputRef = useRef(null)
  const handleChange = e => {
    onChange && onChange(e)
    field && field.onChange && field.onChange(e)
  }

  const handleBlur = e => {
    onBlur && onBlur(e)
    field && field.onBlur && field.onBlur(e)
  }
  const handlePaste = usePaste(onPaste)
  const _type = useMemo(() => {
    if (props.type !== 'password') return props.type
    if (passwordVisible) return 'text'
    return props.type
  }, [props.type, passwordVisible])
  return (
    <StartFlex height="auto" style={{ position: 'relative' }}>
      <Input
        {...field}
        {...props}
        type={_type}
        innerRef={inputRef}
        onChange={handleChange}
        onBlur={handleBlur}
        error={
          field.name &&
          form.touched &&
          form.touched[field.name] &&
          form.errors[field.name]
        }
      />
      {props?.type === 'password' && (
        <CenterFlex
          width="36px"
          height="100%"
          style={{
            position: 'absolute',
            top: 0,
            right: 0
          }}
          onClick={() => setPasswordVisible(!passwordVisible)}
        >
          <Img src={passwordVisible ? hide : show} width="14px" height="auto" />
        </CenterFlex>
      )}

      {props?.icon === 'copy' && (
        <CenterFlex
          width="30px"
          height="80%"
          bg="#e1f1ff"
          borderRadius="4px"
          style={{
            position: 'absolute',
            top: '10%',
            right: 5
          }}
          onClick={handlePaste}
        >
          <Text fontSize="10px" color="active">
            粘贴
          </Text>
        </CenterFlex>
      )}
    </StartFlex>
  )
}

export default withIconField

import React from 'react'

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
const withField = Input => ({
  onChange,
  onBlur = null,
  field = defaultField,
  form = defaultForm,
  ...props
}) => {

  const handleChange = e => {
    onChange && onChange(e)
    field && field.onChange && field.onChange(e)
  }

  const handleBlur = e => {
    onBlur && onBlur(e)
    field && field.onBlur && field.onBlur(e)
  }
  return (
    <Input
      {...field}
      {...props}
      onChange={handleChange}
      onBlur={handleBlur}
      error={
        field.name &&
        form.touched &&
        form.touched[field.name] &&
        form.errors[field.name]
      }
    />
  )
}

export default withField

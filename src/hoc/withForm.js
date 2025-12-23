import React, { useEffect, useMemo, useState } from 'react'
import { connect } from 'react-redux'
import { withFormik } from 'formik'
import * as Yup from 'yup'
import withTabs from './withTabs'
import {
  FieldRegistryProvider,
  useFieldRegistry
} from '../hooks/useFieldRegistry'
import { getUniversalSchema } from 'schema/universal'

const mapStateToProps = (store, ownProps) => ({
  ...ownProps,
  store
})

const mapDispatchToProps = (dispatch, ownProps) => ({
  ...ownProps,
  dispatch
})

export default ({
  initialValues = {},
  validationSchema,
  next,
  mapPropsToValues,
  action,
  onReady,
  onError,
  onSuccess,
  validateOnChange = true,
  valuesFormat = o => o,
  enableFormCache = false,
  tabList = [],
  defaultTab = null,
  isControlTab = false,
  handleSubmit: customHandleSubmit,
  ...hocProps
}) => WrappedForm => {
  // Shared refs for cross-component communication
  let currentTabRef = { current: null }
  let formValuesRef = { current: {} }
  let setLoadingRef = { current: null }
  let isMountedRef = { current: true }
  let registeredFieldsRef = { current: [] }
  let initialValuesRef = { current: {} }
  let requiredFieldsRef = { current: [] }
  let forceUpdateRef = { current: null }
  let isSubmittingRef = { current: false }
  let isLoadingRef = { current: false } // 新增 loading ref
  let formikRef = { current: {} } // 新增 formik 方法 ref

  // Inner component that uses useFieldRegistry
  const InnerFormComponent = props => {
    const { getRegisteredFields } = useFieldRegistry()
    const [loading, setLoading] = useState(false)

    // 当前注册的校验规则
    const registeredFields = getRegisteredFields()

    registeredFieldsRef.current = registeredFields

    // 设置强制更新函数
    useEffect(() => {
      forceUpdateRef.current = setLoading
    }, [])

    // Calculate form activation status using registered fields
    const requiredFields =
      registeredFields.length > 0
        ? registeredFields
        : Object.keys(initialValues)
    requiredFieldsRef.current = requiredFields
    const isActived = requiredFields.every(field => {
      const value = props.values[field]
      const error = props.errors[field]
      return value !== null && value !== undefined && value !== '' && !error
    })

    // console.log('isActived', requiredFields, props.values)
    // Effects
    useEffect(() => {
      isMountedRef.current = true
      setLoadingRef.current = props.setLoading
      return () => {
        isMountedRef.current = false
      }
    }, [props.setLoading])

    useEffect(() => {
      formValuesRef.current = props.values || {}
      // 设置 formik 方法到 ref
      formikRef.current = {
        setFieldValue: props.setFieldValue,
        setFieldTouched: props.setFieldTouched,
        setFieldError: props.setFieldError,
        setValues: props.setValues,
        setTouched: props.setTouched,
        setErrors: props.setErrors,
        setStatus: props.setStatus,
        resetForm: props.resetForm,
        validateForm: props.validateForm,
        validateField: props.validateField,
        submitForm: props.submitForm
      }
    }, [props.values, props.setFieldValue, props.setFieldTouched, props.setFieldError, 
        props.setValues, props.setTouched, props.setErrors, props.setStatus, 
        props.resetForm, props.validateForm, props.validateField, props.submitForm])

    return useMemo(
      () => (
        <WrappedForm
          {...props}
          {...hocProps}
          loading={loading}
          isLoading={isLoadingRef.current} // 传递新的 loading 状态
          isActived={isActived}
          registeredFields={registeredFields}
        />
      ),
      [props, loading, isActived, registeredFields]
    )
  }

  // Wrapper that provides FieldRegistry context
  const FormComponentWithProvider = props => {
    return (
      <FieldRegistryProvider>
        <InnerFormComponent {...props} />
      </FieldRegistryProvider>
    )
  }

  // Apply withTabs HOC
  const TabsEnhancedComponent = withTabs({
    tabList,
    defaultTab,
    isControlTab,
    currentTabRef,
    formValuesRef,
    formikRef
  })(FormComponentWithProvider)

  // Formik wrapper configuration
  const FormikWrapper = withFormik({
    enableReinitialize: true,
    mapPropsToValues: props => {
      return (
        (mapPropsToValues && mapPropsToValues(props)) ||
        initialValues ||
        initialValuesRef.current
      )
    },
    validateOnChange,
    validationSchema: () => {
      try {
        const currentRegisteredFields = registeredFieldsRef.current || []

        // 获取注册字段的校验规则
        const registeredSchema = getUniversalSchema(currentRegisteredFields)

        // 如果有传入的校验规则
        if (validationSchema) {
          // 判断 validationSchema 是函数还是对象
          const customSchema =
            typeof validationSchema === 'function'
              ? validationSchema()
              : validationSchema

          // 如果注册字段为空，直接返回传入的校验规则
          if (currentRegisteredFields.length === 0) {
            return customSchema
          }

          // 合并两个校验规则
          // 获取注册字段的shape
          const registeredShape = registeredSchema.fields || {}
          // 获取传入校验的shape
          const customShape = customSchema.fields || {}

          // 合并两个shape，传入的校验规则优先级更高
          const mergedShape = {
            ...registeredShape,
            ...customShape
          }

          // 创建新的合并后的schema
          return Yup.object().shape(mergedShape)
        }

        // 如果没有传入校验规则，则只使用注册字段的校验
        return registeredSchema
      } catch (error) {
        return {}
      }
    },
    handleSubmit: (values, formikBag) => {
      const { props, setSubmitting, resetForm } = formikBag

      // 使用自定义 ref 进行更强制的节流控制
      if (isSubmittingRef.current || isLoadingRef.current) {
        console.log('提交被节流拦截 (使用 ref)')
        return
      }

      // 设置提交状态
      isSubmittingRef.current = true
      isLoadingRef.current = true // 设置新的 loading 状态
      setSubmitting(true)

      if (customHandleSubmit) {
        // 包装自定义 handleSubmit，确保状态正确重置
        const wrappedFormikBag = {
          ...formikBag,
          setSubmitting: value => {
            isSubmittingRef.current = value
            isLoadingRef.current = value // 同步设置新的 loading 状态
            setSubmitting(value)
          }
        }
        customHandleSubmit(values, wrappedFormikBag)
        return
      }

      // 设置 loading 状态为 true
      if (forceUpdateRef.current) {
        forceUpdateRef.current(true)
      }
      if (setLoadingRef.current) {
        setLoadingRef.current(true)
      }

      if (onReady) {
        onReady({ props, values })
      }

      const params = valuesFormat({ ...values })

      if (!action) {
        // 重置 loading 状态
        if (forceUpdateRef.current) {
          forceUpdateRef.current(false)
        }
        if (setLoadingRef.current) {
          setLoadingRef.current(false)
        }
        // 重置提交状态
        isSubmittingRef.current = false
        isLoadingRef.current = false // 重置新的 loading 状态
        setSubmitting(false)
        return
      }

      props
        .dispatch(action(params))
        .then(({ data, ...responseProps }) => {
          if (onSuccess) {
            onSuccess({
              data,
              props: { ...props, ...responseProps },
              values,
              formState: { resetForm },
              ...responseProps
            })
          }

          if (!enableFormCache) {
            resetForm()
          }
        })
        .catch(error => {
          if (onError) {
            onError({ error, props, values })
          }
        })
        .finally(() => {
          if (isMountedRef.current) {
            // 重置 loading 状态
            if (forceUpdateRef.current) {
              forceUpdateRef.current(false)
            }
            if (setLoadingRef.current) {
              setLoadingRef.current(false)
            }
            // 重置提交状态
            isSubmittingRef.current = false
            isLoadingRef.current = false // 重置新的 loading 状态
            setSubmitting(false)
          }
        })
    }
  })(TabsEnhancedComponent)

  return connect(mapStateToProps, mapDispatchToProps)(FormikWrapper)
}

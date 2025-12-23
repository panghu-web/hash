import React, { useState, useMemo, useRef } from 'react'
import { useSelector } from 'react-redux'
import withSecurityForm from 'hoc/withSecurityForm'
import { validateFormSchema } from 'schema/user'

export default props => {
  const {
    action = '',
    initialValues = {},
    isSecurityVerified = true,
    WrappedForm,
    onSuccess,
    onError
  } = props
  const {
    email_confirmed,
    verified_phone,
    two_factor_auth = {},
    securityBoundVerifiedList = [],
    securityUnboundVerifiedList = []
  } = useSelector(state => state.user)
  const enabled_google = two_factor_auth?.enabled_google || false
  const enabled_security = two_factor_auth?.enabled_security || false
  const verifiedList = useMemo(() => {
    if (!verified_phone && !email_confirmed && !enabled_google && !enabled_security) {
      return securityUnboundVerifiedList
    }
    return securityBoundVerifiedList
  }, [
    email_confirmed,
    enabled_google,
    securityBoundVerifiedList,
    securityUnboundVerifiedList,
    verified_phone,
    enabled_security
  ])

  const [currentTab, setCurrentTab] = useState(
    verifiedList[0]?.value || 'email'
  )
  const formValues = useRef({})
  const initialValuesMemo = useMemo(() => {
    if (isSecurityVerified) {
      if (currentTab === 'phone')
        return {
          wp_password: '',
          phone_code: '',
          phone: '',
          ...initialValues,
          ...formValues.current
        }
      if (currentTab === 'google')
        return {
          wp_password: '',
          google_code: '',
          ...initialValues,
          ...formValues.current
        }
      if (currentTab === 'security')
        return {
          security_question: '',
          security_code: '',
          ...initialValues,
          ...formValues.current
        }
      return {
        wp_password: '',
        email_code: '',
        email: '',
        ...initialValues,
        ...formValues.current
      }
    } else {
      return initialValues
    }
  }, [currentTab, initialValues, isSecurityVerified])
  const ComponentForm = useMemo(() => {
    return withSecurityForm({
      initialValues: initialValuesMemo,
      action: action,
      validationSchema: () => validateFormSchema(initialValuesMemo),
      onSuccess: ({ props, values }) => {
        onSuccess && onSuccess({ props, values })
      },
      onError: ({ error }) => {
        onError && onError({ error })
      }
    })(WrappedForm)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTab])
  return (
    <ComponentForm
      {...props}
      currentTab={currentTab}
      onFormValuesChange={values => {
        const filterValues = Object.fromEntries(
          Object.keys(initialValues)
            .filter(key => key in values)
            .map(key => [key, values[key]])
        )
        formValues.current = filterValues
      }}
      onTabChange={tab => setCurrentTab(tab.value)}
    />
  )
}

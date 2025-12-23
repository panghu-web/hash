/**
 * @description 注册表单字段
 * @param {}
 * @returns {}
 */

import React, { createContext, useContext, useRef, useCallback } from 'react'

const FieldRegistryContext = createContext(null)

export const FieldRegistryProvider = ({ children }) => {
  const fieldsRef = useRef(new Set())

  const registerField = name => {
    fieldsRef.current.add(name)
  }

  const unregisterField = name => {
    fieldsRef.current.delete(name)
  }

  const getRegisteredFields = useCallback(() => {
    return Array.from(fieldsRef.current)
  }, [])

  // eslint-disable-next-line no-unused-vars
  const FieldRegistryDebugger = () => {
    const { getRegisteredFields } = useFieldRegistry()
    const fields = getRegisteredFields()
    console.log('当前注册字段---FieldRegistryDebugger:', fields)
    return null
  }

  return (
    <FieldRegistryContext.Provider
      value={{ registerField, unregisterField, getRegisteredFields }}
    >
      {children}
      <FieldRegistryDebugger />
    </FieldRegistryContext.Provider>
  )
}

export const useFieldRegistry = () => {
  const ctx = useContext(FieldRegistryContext)

  if (!ctx) {
    console.warn(
      'useFieldRegistry must be used within a FieldRegistryProvider! now is not use FieldRegistryProvider'
    )
    // throw new Error('useFieldRegistry must be used within a FieldRegistryProvider')
  }

  return ctx
}

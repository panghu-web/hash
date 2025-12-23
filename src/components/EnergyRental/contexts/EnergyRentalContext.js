import React, { createContext, useContext } from 'react'

// 创建Context
const EnergyRentalContext = createContext()

// Provider组件
export const EnergyRentalProvider = ({ children, values, type }) => {
  const contextValue = {
    ...values,
    type
  }

  return (
    <EnergyRentalContext.Provider value={contextValue}>
      {children}
    </EnergyRentalContext.Provider>
  )
}

// 自定义hook来使用Context
export const useEnergyRentalContext = () => {
  const context = useContext(EnergyRentalContext)
  if (context === undefined) {
    throw new Error(
      'useEnergyRentalContext must be used within an EnergyRentalProvider'
    )
  }
  return context
}

export default EnergyRentalContext

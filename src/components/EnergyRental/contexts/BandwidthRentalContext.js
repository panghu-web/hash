import React, { createContext, useContext } from 'react'

// 创建带宽租赁Context
const BandwidthRentalContext = createContext()

// Provider组件
export const BandwidthRentalProvider = ({ children, values, type }) => {
  const contextValue = {
    ...values,
    type
  }

  return (
    <BandwidthRentalContext.Provider value={contextValue}>
      {children}
    </BandwidthRentalContext.Provider>
  )
}

// 自定义hook来使用Context
export const useBandwidthRentalContext = () => {
  const context = useContext(BandwidthRentalContext)
  if (context === undefined) {
    throw new Error(
      'useBandwidthRentalContext must be used within a BandwidthRentalProvider'
    )
  }
  return context
}

export default BandwidthRentalContext 
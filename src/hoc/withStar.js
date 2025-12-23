/**
 * 自选收藏和取消收藏
 */

import React from 'react'
import { Toast } from 'antd-mobile'
const withStar = Component => props => {
  const array = JSON.parse(window.localStorage.getItem('arr')) || []
  return (
    <Component
      {...props}
      onClick={e => {
        const index = array.findIndex((item, index) => {
          return item.id === props.data.id
        })
        if (index === -1) {
          array.push(props.data)
          Toast.success('收藏成功', 1)
        } else {
          Toast.success('取消收藏成功', 1)
          array.splice(index, 1)
        }
        window.localStorage.setItem('arr', JSON.stringify(array))
        props.success && props.success(array)
        e.stopPropagation && e.stopPropagation()
      }}
    />
  )
}

export default withStar

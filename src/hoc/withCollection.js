/**
 * 游戏收藏和取消收藏
 */

import React from 'react'
import { getCollectionList, updateCollection } from 'slices/collection'
import { useDispatch } from 'react-redux'
const withCollection = Component => props => {
  const dispatch = useDispatch()
  return (
    <div
      onClick={() => {
        const data = { game_id: String(props.id) }
        dispatch(updateCollection(data))
          .then(res => {
            props.successCallBack && props.successCallBack(res)
            dispatch(getCollectionList()).catch(console.warn)
          })
          .catch(() => {
            props.failCallBack && props.failCallBack()
          })
      }}
    >
      <Component {...props} />
    </div>
  )
}

export default withCollection

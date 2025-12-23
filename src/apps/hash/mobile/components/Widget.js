/**
 * 挂件
 */

import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Icon from './IconFont'
import { ColumnFlex } from './Flex'
import { browser, funDownload } from 'utils'
import { fetchAppUrl } from 'slices/jobs'
import DownLoadModel from './model/DownLoadModel'
const Img = {
  ios1: require('../assets/img/down/1.png'),
  ios2: require('../assets/img/down/2.png'),
  ios3: require('../assets/img/down/3.png'),
  ios4: require('../assets/img/down/4.png'),
  ios5: require('../assets/img/down/5.png'),
  ios6: require('../assets/img/down/6.png'),
  ios7: require('../assets/img/down/7.png'),
  ios8: require('../assets/img/down/8.png'),
  ios9: require('../assets/img/down/9.png')
}
const Widget = () => {
  const { appDownloadUrl } = useSelector(state => state.jobs)
  const androidAppUrl = useSelector(state => state.jobs.androidAppUrl)
  const dataList = [
    Img.ios1,
    Img.ios2,
    Img.ios3,
    Img.ios4,
    Img.ios5,
    Img.ios6,
    Img.ios7,
    Img.ios8,
    Img.ios9
  ]
  const [show, setShow] = useState(false)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchAppUrl()).catch(console.warn)
  }, [dispatch])
  return (
    <div>
      <ColumnFlex
        onClick={() => {
          if (browser.versions.ios) {
            setShow(true)
          } else {
            funDownload(androidAppUrl)
          }
        }}
      >
        <Icon className="icon-xiazai" style={{ fontSize: '20px' }} active />
        <Icon active style={{ fontSize: '14px' }} mt="1">
          下载
        </Icon>
      </ColumnFlex>
      <DownLoadModel
        appDownloadUrl={appDownloadUrl}
        model={show}
        List={dataList}
        changeModel={() => {
          setShow(false)
        }}
      />
    </div>
  )
}

export default Widget

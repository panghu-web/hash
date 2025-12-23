import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
// import ReceiveHomeModal from 'components/EnvelopeCenter/Receive/ReceiveHomeModal'
import ReceiveHomeModal from '../pages/User/EnvelopeCenter/Receive/ReceiveHomeModal'
import { recvLogin, fetchRedPacketOfficial } from 'slices/envelope'
import { getLocalCache, removeLocalCache } from 'utils'

const Content = () => {
  const dispatch = useDispatch()
  const [status, setStatus] = useState('fail')
  const [visible, setVisible] = useState(false)
  const [data, setData] = useState({})
  const [confData, setConfData] = useState({})

  const getConf = async () => {
    try {
      const res = await dispatch(fetchRedPacketOfficial())
      if (res.code === 0 && res.data) {
        setConfData(res.data)
      }
    } catch (error) {}
  }

  const getReceive = async () => {
    try {
      const packetData = getLocalCache('red_packet')
      if (packetData?.red_packet_no) {
        const res = await dispatch(
          recvLogin({
            red_packet_no: packetData.red_packet_no,
            red_packet_freeze_no: packetData.red_packet_freeze_no
          })
        )
        if (res.code === '0' && res.succeeded === 'True') {
          setStatus('success')
          setData(res.data)
        }
        setVisible(true)
        removeLocalCache('red_packet')
      }
    } catch (error) {
      setVisible(true)
      removeLocalCache('red_packet')
    }
  }

  useEffect(() => {
    getConf()
    getReceive()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return visible ? (
    <ReceiveHomeModal
      data={data}
      confData={confData}
      status={status}
      visible={visible}
      onClose={() => {
        setVisible(false)
      }}
    />
  ) : null
}

export default () => {
  const show = ['/user/home', '/'].includes(window.location.pathname)
  return show ? <Content /> : null
}

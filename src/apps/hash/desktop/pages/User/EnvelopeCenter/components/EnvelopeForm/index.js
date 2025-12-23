import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { Toast } from 'antd-mobile'
import { fetchAgentLinks, fetchAgentCommissionFeeConfs } from 'slices/agent'
import { navigate } from '@reach/router'
// import { CenterFlex, BetweenFlex, StartFlex } from 'components/El'
import { fetchRedPacketOfficial } from 'slices/envelope'
import EnvelopeRules from './EnvelopeRules'
import ConfigWithEnvelope from './ConfigWithEnvelope'
import Poster from './Poster'

const Layout = styled.div`
  box-sizing: border-box;
  position: relative;
  width: 680px;
  margin: 0 auto;
  padding: 10px 10px 40px;
`

export const ErrorText = styled.div`
  color: red;
  position: absolute;
  bottom: -14px;
  left: 10px;
  font-size: 12px;
`

const EnvelopeForm = () => {
  const dispatch = useDispatch()
  const [shareType, setShareType] = useState(2)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    dispatch(fetchRedPacketOfficial()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
    dispatch(fetchAgentLinks({ page: 1, limit: 299 })).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
    dispatch(fetchAgentCommissionFeeConfs()).catch(error => {
      error && Toast.fail(error?.message, 1.5)
    })
  }, [dispatch])
  return (
    <>
      <Layout>
        <EnvelopeRules />
        <ConfigWithEnvelope
          onShare={type => {
            setShareType(type)
            if (type === 1) {
              navigate('/user/guidelines')
            } else {
              setVisible(true)
            }
          }}
        />
      </Layout>
      <Poster
        shareType={shareType}
        visible={visible}
        onClose={() => setVisible(false)}
      />
    </>
  )
}
export default EnvelopeForm

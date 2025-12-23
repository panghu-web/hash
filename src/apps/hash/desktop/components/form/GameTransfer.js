/**
 * 游戏转账表单组件
 */
import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import { Field } from 'formik'
import { Link } from '@reach/router'
import Button from '../Button'
import { BetweenFlex, StartFlex } from '../Flex'
import { InputItem } from '../Input'
import TransferScollView from '../model/TransferScollView'
import { CommonSpan } from '../Text'
import { TextField } from '../Input'
import Toast from '../Toast'

const Layout = styled(StartFlex)`
  border: 0;
  border-radius: 5px;
  padding: 0 10px;
  box-sizing: border-box;
  background-color: ${p => p.theme.colors.navy};
`

/**
 *
 * 游戏转出组件
 */

export const GameTransferSrcField = ({ values, handleChange, ...props }) => {
  const [mask, setMask] = useState(false)
  const { data } = useSelector(state => state.wallet)
  const { banWallet } = useSelector(state => state.user)
  return (
    <BetweenFlex height="40px" mt="10px">
      {banWallet ? (
        <div style={{ width: '100%' }}>
          <InputItem
            label={'转出'}
            value={values.src ? data[values.src].name : '中心钱包'}
            balance={
              values.src
                ? `￥${data[values.src].balance}`
                : `￥${props.data[0].balance}`
            }
            readOnly
          />
        </div>
      ) : (
        <div onClick={() => setMask(true)} style={{ width: '100%' }}>
          <InputItem
            label={'转出'}
            value={values.src ? data[values.src].name : '中心钱包'}
            balance={
              values.src
                ? `￥${data[values.src].balance}`
                : `￥${props.data[0].balance}`
            }
          />
        </div>
      )}
      <Button
        width="33%"
        ml="10px"
        variant="primary"
        style={{
          border: 'none'
        }}
      >
        <Link to="/user/deposit" style={{ color: '#fff' }}>
          先去存款
        </Link>
      </Button>
      {mask && (
        <TransferScollView
          mask={mask}
          setMask={setMask}
          values={values}
          handleChange={handleChange}
          {...props}
        />
      )}
    </BetweenFlex>
  )
}

/**
 * 转入组件
 */

export const GameTransferDstField = ({ values, handleChange, ...props }) => {
  const [mask, setMask] = useState(false)
  const { data } = useSelector(state => state.wallet)
  return (
    <div style={{ width: '100%' }}>
      <BetweenFlex height="40px" mt="10px" onClick={() => setMask(true)}>
        <InputItem
          label={'转入'}
          value={
            values.dst
              ? (data[values.dst] && data[values.dst].name) || '请选择钱包'
              : '中心钱包'
          }
          balance={
            values.dst
              ? `￥${data[values.dst].balance}`
              : `￥${props.data[0].balance}`
          }
          readOnly
          showArrow
        />
      </BetweenFlex>
      {mask && (
        <TransferScollView
          mask={mask}
          setMask={setMask}
          values={values}
          handleChange={handleChange}
          {...props}
        />
      )}
    </div>
  )
}

/**
 * 输入金额表单
 */
export const GameTransferAmountField = ({
  values,
  loading,
  p2p,
  setFieldValue,
  setFieldError
}) => {
  useEffect(() => {
    setFieldError('amount', '')
  }, [setFieldError])
  const { balance } = useSelector(state => state.wallet)
  return (
    <BetweenFlex height="40px" mt="10px">
      <Layout style={{ border: '1px solid #ccc' }}>
        <CommonSpan
          lineHeight="40px"
          color="#aaa"
          style={{ whiteSpace: 'nowrap' }}
        >
          金额：
        </CommonSpan>
        <Field
          autoFocus={true}
          name="amount"
          component={TextField}
          style={{
            boxSizing: 'border-box',
            color: '#9d7e47'
          }}
          type={'number'}
        />
        <Button
          width="33%"
          disabled={loading}
          variant="border"
          type="button"
          style={{ border: 0, color: '#9d7e47' }}
          onClick={() => {
            setFieldValue('amount', balance)
            if (balance < 1) {
              Toast.info('余额不足')
              return
            }
            p2p({ amount: balance, dst: values.dst, src: values.src })
              .then(data => {
                Toast.info('转账成功')
              })
              .catch(({ message }) => {
                Toast.fail(message && String(message))
              })
          }}
        >
          {loading ? '转入中...' : '全部转入'}
        </Button>
      </Layout>
    </BetweenFlex>
  )
}

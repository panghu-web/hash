/**
 * USDT添加钱包
 */

import React, { useState, useEffect, useRef } from 'react'
import { connect, useSelector } from 'react-redux'
import styled from 'styled-components'
import CenterFlex, { BetweenFlex, AroundFlex, StartFlex } from '../Flex'
import { CommonSpan } from '../Text'
import { Input } from '../Input'
import withField from 'hoc/withField'
import withCounter from 'hoc/withCounter'
import { Form, withFormik, Field, ErrorMessage } from 'formik'
import Button from '../Button'
import { AddeEWallet, UpdateEWallet } from 'slices/card'
import { ewalletSchema } from 'schema/cashier'
import { sendCode } from 'slices/register'
import Toast from '../Toast'
import { ErrorText } from '../Input'
import { navigate } from '@reach/router'
import FillImg from '../Img'
import QrCode from 'qrcode-reader'
import QRCode from 'qrcode.react'

const Img = {
  quan: require('../../assets/img/deposit/quan.png'),
  activeQuan: require('../../assets/img/deposit/activeQuan.png'),
  upload: require('../../assets/img/withdraw/upload.svg')
}
const mapStateToProps = ({ card: { error, loading } }) => ({
  loading,
  error
})
const mapDispatchToProps = dispatch => ({
  sendCode: phone => dispatch(sendCode(phone)),
  ewallet: values => dispatch(AddeEWallet(values)), //添加钱包
  updateEwallet: values => dispatch(UpdateEWallet(values)), //添加钱包
  // setDefaultCard: id => dispatch(setDefaultCard(id)),
  // onSuccess: () => dispatch(hideMask(false)),
  dispatch: dispatch
})
const withEWallet = ({
  initialValues,
  validationSchema,
  next = 'ewallet',
  onReady,
  onSuccess,
  onError
}) => WrappedForm => {
  const FormComponent = withFormik({
    mapPropsToValues: () => initialValues,
    validateOnChange: false,
    validationSchema,
    handleSubmit: (values, { setFieldError, setSubmitting, props }) => {
      onReady && onReady({ props, values })
      // const { address, qrcode } = values
      // if (!address && !qrcode) {
      //   Toast.fail('USDT钱包地址和二维码至少填一项', 1)
      //   setSubmitting(false)
      //   return
      // }

      props[next](values)
        .then(data => {
          props.onSuccess && props.onSuccess(props)
          onSuccess && onSuccess({ props, data })
        })
        .catch(error => {
          onError && onError({ error, props })
        })
        .finally(() => setSubmitting(false))
    }
  })(WrappedForm)
  return connect(mapStateToProps, mapDispatchToProps)(FormComponent)
}

const Content = styled.div`
  width: 100%;
  height: auto;
  padding: 0 10px;
  box-sizing: border-box;
`
const Title = styled(StartFlex)`
  height: 30px;
`
const CodeBox = styled(StartFlex)`
  height: 40px;
  border-bottom: 1px solid #233a66;
`

const Code = styled(Input).attrs({
  placeholder: '请输入短信验证'
})`
  color: #e6c75e;
  font-size: 12px;
  width: 60%;
  padding-left: 20px;
  box-sizing: border-box;
  ::-webkit-input-placeholder {
    color: rgb(170, 170, 170);
  }
`
const AddressBox = styled(Input).attrs({
  placeholder: '请输入或长按粘贴地址，必填'
})`
  color: #e6c75e;
  font-size: 12px;
  width: 85%;
  box-sizing: border-box;
  ::-webkit-input-placeholder {
    color: rgb(170, 170, 170);
  }
`
const SenCodes = styled(Button)`
  width: 86px;
  height: 28px;
  background-color: rgba(22, 155, 213, 1);
  border: none;
  border-radius: 5px;
  font-size: 12px;
  color: #fff;
`

const ProBox = styled.div``
const Pact = styled(BetweenFlex)`
  height: 30px;
`
const ChosePro = styled(AroundFlex)`
  height: 30px;
`
const ChoseProItem = styled(CenterFlex)`
  width:94px;
  height:26px;
  font-size:12px;
  border:${props => (props.active ? '1px solid #E6C75E' : '1px solid #7f7f7f')}
  color: ${props => (props.active ? '#E6C75E' : '#7f7f7f')};
`
const Tip = styled(StartFlex)`
  height: 30px;
`
const FileBox = styled(CenterFlex)`
  height: 40px;
  position: relative;
  width: 15%;
`
const FileInput = styled.input`
  width: 30px;
  height: 20px;
  opacity: 0;
`
const CodeField = withField(Code)
const AddressBoxField = withField(AddressBox)
const CounterButton = withCounter(SenCodes, {})
const Tie = ({ phone }) => {
  const formatTel = tel => {
    let reg = /^(\d{3})\d{4}(\d{4})$/
    return tel.replace(reg, '$1****$2')
  }
  return (
    <div>
      <Title>
        <CommonSpan color="#E6C75E">修改钱包</CommonSpan>
      </Title>
      <Title>
        <CommonSpan color="#f2f2f2" fontSize="12px" style={{ width: '15%' }}>
          手机号
        </CommonSpan>
        <CommonSpan
          color="#E6C75E"
          fontSize="12px"
          style={{ marginLeft: '20px' }}
        >
          {formatTel(phone)}
        </CommonSpan>
      </Title>
    </div>
  )
}

const Coding = ({ counter, handleSendCode, setCounter }) => {
  return (
    <CodeBox>
      <CommonSpan color="#f2f2f2" fontSize="12px" style={{ width: '15%' }}>
        验证码
      </CommonSpan>
      <Field name={'code'} component={CodeField} />

      {counter ? (
        <CounterButton
          disabled={true}
          variant="primary"
          handleDone={() => {
            setCounter(false)
          }}
        />
      ) : (
        <Button
          variant="primary"
          style={{
            color: '#fff',
            background: 'rgba(22, 155, 213, 1)',
            border: 'none',
            fontSize: '12px',
            borderRadius: '5px'
          }}
          width=" 86px"
          height="28px"
          type={'button'}
          onClick={() => {
            handleSendCode()
          }}
        >
          发送验证码
        </Button>
      )}
    </CodeBox>
  )
}

const Protocol = ({ setFieldValue, values }) => {
  const data = [
    { text: 'ERC20', protocol: 'erc20' },
    { text: 'OMNI', protocol: 'omni' },
    { text: 'TRC20', protocol: 'trc20' }
  ]
  let index = 0
  if (values.protocol) {
    let tempIndex = data.findIndex(s => s.protocol === values.protocol)
    index = tempIndex > -1 ? tempIndex : 0
  }
  const [tab, setTab] = useState(data[index])
  useEffect(() => {
    setFieldValue('protocol', tab.protocol)
  }, [tab, setFieldValue])
  return (
    <ProBox>
      <Pact>
        <CommonSpan color="#f2f2f2">{'选择协议'}</CommonSpan>
        <CommonSpan
          fontSize="12px"
          color="#E6C75E"
          onClick={() => {
            navigate('/help/deposit-help?type=usdt&tab=wallet')
          }}
        >
          {'钱包协议的区别?'}
        </CommonSpan>
      </Pact>
      <ChosePro>
        {data.map((item, index) => (
          <ChoseProItem
            key={index}
            active={tab.protocol === item.protocol}
            onClick={() => {
              setTab(item)
            }}
          >
            <FillImg
              src={tab.protocol === item.protocol ? Img.activeQuan : Img.quan}
              style={{ width: '12px', height: '12px', marginRight: '10px' }}
            />
            {item.text}
          </ChoseProItem>
        ))}
      </ChosePro>
    </ProBox>
  )
}

const getObjectURL = file => {
  let url = null
  if (window.createObjectURL !== undefined) {
    // basic
    url = window.createObjectURL(file)
  } else if (window.URL !== undefined) {
    // mozilla(firefox)
    url = window.URL.createObjectURL(file)
  } else if (window.webkitURL !== undefined) {
    // webkit or chrome
    url = window.webkitURL.createObjectURL(file)
  }
  return url
}

const qrDecode = (file, onSuccess, onError) => {
  const qrcode = new QrCode()
  qrcode.decode(getObjectURL(file))
  qrcode.callback = (error, data) => {
    if (error) {
      onError && onError(error)
      return
    }
    onSuccess && onSuccess(data)
  }
}
const toBase64 = (file, onSuccess, onError) => {
  const reader = new FileReader()
  reader.readAsDataURL(file)
  reader.onload = function() {
    onSuccess && onSuccess(reader.result)
  }
  reader.onerror = function(error) {
    onError && onError(error)
  }
}

const Address = ({ values, setFieldValue, ...props }) => {
  const [qrcode, setQrcode] = useState(values.qrcode)
  const [address, setAddress] = useState(values.address)
  useEffect(() => {
    setFieldValue('qrcode', qrcode)
    setFieldValue('address', address)
  }, [setFieldValue, qrcode, address])
  return (
    <div>
      <Tip>
        <CommonSpan color="#f2f2f2" fontSize="12px">
          添加USDT钱包地址
        </CommonSpan>
      </Tip>
      <CodeBox>
        <Field name={'address'} component={AddressBoxField} />
        <FileBox>
          <FillImg
            src={Img.upload}
            style={{
              width: '20px',
              height: '20px',
              position: 'absolute',
              top: '10px',
              right: '10px'
            }}
          />
          <FileInput
            type="file"
            name="file"
            accept="image/*"
            onChange={e => {
              const maxSize = 64
              const file = e.target.files[0]
              if (file) {
                qrDecode(
                  file,
                  data => {
                    setAddress(data.result)
                  },
                  err => {
                    console.log(err)
                  }
                )
                if (file.size / 1024 < maxSize) {
                  toBase64(file, setQrcode) //转base64
                } else {
                  Toast.fail('二维码图片大小不能超过64KB！')
                }
              } else {
                Toast.info('操作取消!')
              }
            }}
          />
        </FileBox>
      </CodeBox>
      <ErrorMessage name={'address'} component={ErrorText} />
    </div>
  )
}

const Qrcode2 = ({ setFieldValue, ...props }) => {
  const ref = useRef()
  const { address } = props.initialValues
  useEffect(() => {
    if (address && ref && ref.current && ref.current.firstChild) {
      const qrcode2Base64 = ref.current.firstChild.toDataURL('image/png')
      setFieldValue('qrcode2', qrcode2Base64)
    } else {
      setFieldValue('qrcode2', '')
    }
  }, [setFieldValue, address, ref])
  return (
    <div style={{ display: 'none' }}>
      <Input name={'qrcode2'} type={'hidden'} />
      {address && (
        <div
          ref={ref}
          style={{ width: '300px', height: '300px', background: '#fff' }}
        >
          <QRCode value={address} style={{ width: '300px', height: '300px' }} />
        </div>
      )}
    </div>
  )
}

/**修改钱包 */
const ChangeBag = ({
  handleSubmit,
  isSubmitting,
  setFieldValue,
  loading = false,
  phone,
  ...props
}) => {
  const [counter, setCounter] = useState(false)
  const handleSendCode = () => {
    props
      .sendCode({ phone: phone })
      .then(() => {
        setCounter(true)
      })
      .catch(console.warn)
  }
  return (
    <Form onSubmit={handleSubmit}>
      <Content
        onClick={event => {
          event.stopPropagation()
        }}
      >
        <Tie phone={phone} />
        <Coding
          counter={counter}
          setCounter={setCounter}
          handleSendCode={handleSendCode}
        />
        <ErrorMessage name="code" component={ErrorText} />
        <Protocol setFieldValue={setFieldValue} {...props} />
        <Tip>
          <CommonSpan color="#EC808D" fontSize="12px">
            {'充值前务必确认地址及币种协议信息无误，否则无法到账。'}
          </CommonSpan>
        </Tip>
        <Address setFieldValue={setFieldValue} {...props} />
        <Qrcode2 setFieldValue={setFieldValue} {...props} />
        <Button
          variant="active"
          type="submit"
          disabled={isSubmitting}
          style={{
            color: '#5D2C14',
            background: '#ECCB5E',
            border: 'none',
            marginTop: '10px'
          }}
        >
          {isSubmitting ? '提交中...' : ' 提交'}
        </Button>
      </Content>
    </Form>
  )
}

export const ChangeUsdtBag = ({ update, ...props }) => {
  const { activeUsdt } = useSelector(state => state.card)
  const ChangeUsdtWallet = withEWallet({
    initialValues: { qrcode2: '', ...(update ? update : activeUsdt) },
    validationSchema: ewalletSchema,
    next: 'updateEwallet',
    onSuccess: ({ props }) => {
      Toast.success('修改成功！')
      props.setType({ show: false })
    },
    onError: ({ error }) => {
      Toast.info(error ? error.message : '未知消息')
    }
  })(ChangeBag)
  return <ChangeUsdtWallet {...props} />
}

/**
 * 存款表单
 */
import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { Form } from 'formik'
import { Toast } from 'antd-mobile'
import { AmountTip } from './DepositTip'
import DepositJob from './DepositJob'
import { useDispatch, useSelector } from 'react-redux'
//import DepositSuccessRate from './DepositSuccessRate'
import {
  AmountField,
  OpenNameField,
  Last4Field,
  ChatNameField,
  // BankFlied,
  OpenBankNameField
  //OpenBankNumberField
} from '../form/DepositForm'
import { UsdtField } from '../form/DepositForm2'
import { ChannelField, JobField, PayeeField } from 'components/Form/Bank'
import FillImg from '../Img'
import { CommonSpan } from '../Text'
import CenterFlex, { BetweenFlex, ColumnFlex, StartFlex } from '../Flex'
//import IconFont from '../IconFont'
import { selectPayee } from 'components/Form'
//import Button from '../../components/Button'
import withServer from 'hoc/withServer'
import { navigate } from '@reach/router'
import { fetchProtocolData } from 'slices/recharge'

const Img = {
  title: require('../../assets/img/deposit2/title.png'),
  sign: require('../../assets/img/deposit2/sign.png'),
  little: require('../../assets/img/deposit2/little.svg'),
  shadow: require('../../assets/img/deposit2/shadow.png'),
  shape: require('../../assets/img/deposit2/shape.svg'),
  mix: require('../../assets/img/deposit2/mix.svg'),
  bian: require('../../assets/img/deposit2/bian.svg'),
  center: require('../../assets/img/deposit2/center.png'),
  fire: require('../../assets/img/deposit2/fire.png'),
  gou1: require('../../assets/img/deposit2/gou1.png'),
  icon: require('../../assets/img/deposit2/icon.png')
}

const ConfirmButton = styled.button.attrs({
  type: 'submit'
})`
  background-color: #ff00cc;
  display: block;
  width: 94%;
  margin: 12px auto 0;
  height: 40px;
  border: none;
  border-radius: 6px;
  color: #fff;
`
const SureButton = styled.button.attrs({
  type: 'submit'
})`
  background-color: #ff00cc;
  display: block;
  width: 94%;
  height: 40px;
  border: none;
  border-radius: 6px;
  margin: 0 auto;
  color: #fff;
`
/**
 * 错误提示函数
 */
const ErrorsTip = errors => {
  if (Object.keys(errors).length) {
    Toast.info(errors[Object.keys(errors)[0]])
  }
}

/**
 * 实际到账金额
 * 如果选择参加活动 则按照初始比例+赠送比例
 * 首次充值：赠送金额最大为3000
 * 二次充值：无最大金额限制
 */
const amountHint = (flag, value, ratio, sendMoney, grants, setActualAmount) => {
  let num = 0
  if (flag) {
    //如果参加活动 赠送金额大于最大金额
    if (sendMoney > 0 && Number(value) * Number(ratio) >= sendMoney) {
      num = Number(sendMoney) + Number(value) * (1 + Number(grants) / 100)
      setActualAmount(num)
    } else {
      //如果参加活动 赠送金额小于最大金额
      num = Number(value) * (1 + Number(ratio) + Number(grants) / 100)
      setActualAmount(num)
    }
  } else {
    //如果不参加活动
    if (value < 100) {
      num = Number(value)
    } else {
      num = Number(value) * (1 + Number(grants) / 100)
    }
    setActualAmount(num)
  }
  return num.toFixed(2)
}

export const BankDepositForm = ({
  isSubmitting,
  jupmJisu,
  jisuDepositIndex,
  activeIndex,
  handleSubmit,
  setFieldTouched,
  values,
  errors,
  setActualAmount,
  setFieldValue,
  showBigAmountFlag,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
  }, [setFieldTouched])
  return (
    <Form onSubmit={handleSubmit}>
      <ChannelField />
      <PayeeField />
      <JobField />
      <div style={{ marginTop: '5px', background: '#fff' }}>
        {/* <DepositSuccessRate /> */}
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
        />
        <AmountTip />
        <OpenNameField />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          setFlag={setFlag}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(!flag)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? (
            <span>跳转中...</span>
          ) : (
            <>
              <span style={{ display: 'none' }}>
                实际到账金额：{getAmountHint()}
              </span>
              <span>下一步</span>
            </>
          )}
        </ConfirmButton>
        {/* {showBigAmountFlag && activeIndex !== jisuDepositIndex && (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        )} */}
      </div>
    </Form>
  )
}

/**
 *
 * 银行卡弹窗
 */
export const BankInfoForm = ({
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
  }, [setFieldTouched])
  return (
    <Form onSubmit={handleSubmit}>
      <ChannelField />
      <PayeeField />
      <JobField />
      <div style={{ marginTop: '5px', background: '#fff' }}>
        {/* <DepositSuccessRate /> */}
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
        />
        <AmountTip />
        {/* <BankFlied
           setFieldValue={setFieldValue}
           setFieldTouched={setFieldTouched}
           {...props}
         /> */}
        {/* <OpenBankNumberField /> */}
        <OpenBankNameField />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          setFlag={setFlag}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(!flag)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? (
            <span>跳转中...</span>
          ) : (
            <>
              <span style={{ display: 'none' }}>
                实际到账金额：{getAmountHint()}
              </span>
              <span>下一步</span>
            </>
          )}
        </ConfirmButton>
        {/* {showBigAmountFlag && (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        )} */}
      </div>
    </Form>
  )
}

/*云闪付*/
export const DepositForm = ({
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
  }, [setFieldTouched])
  return (
    <Form onSubmit={handleSubmit}>
      <ChannelField />
      <PayeeField />
      <JobField />
      <div style={{ marginTop: '5px', background: '#fff' }}>
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
        />
        <AmountTip />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          setFlag={setFlag}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(!flag)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? (
            <span>跳转中...</span>
          ) : (
            <>
              <span style={{ display: 'none' }}>
                实际到账金额：{getAmountHint()}
              </span>
              <span>下一步</span>
            </>
          )}
        </ConfirmButton>
        {/* {showBigAmountFlag && (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        )} */}
      </div>
    </Form>
  )
}

export const AccountDepositForm = ({
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
  }, [setFieldTouched])
  return (
    <Form onSubmit={handleSubmit}>
      <ChannelField />
      <PayeeField />
      <JobField />
      <div style={{ marginTop: '5px', background: '#fff' }}>
        {/* <DepositSuccessRate /> */}
        <OpenNameField />
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
        />
        <AmountTip />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          setFlag={setFlag}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(!flag)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? (
            <span>跳转中...</span>
          ) : (
            <>
              <span style={{ display: 'none' }}>
                实际到账金额：{getAmountHint()}
              </span>
              <span>下一步</span>
            </>
          )}
        </ConfirmButton>
        {/* {showBigAmountFlag && (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        )} */}
      </div>
    </Form>
  )
}

export const WxtoPhoneForm = ({
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
  }, [setFieldTouched])
  return (
    <Form onSubmit={handleSubmit}>
      <ChannelField />
      <PayeeField />
      <JobField />
      <div style={{ marginTop: '5px', background: '#fff' }}>
        {/* <DepositSuccessRate /> */}
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
        />
        <AmountTip />
        <Last4Field />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          setFlag={setFlag}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(!flag)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? (
            <span>跳转中...</span>
          ) : (
            <>
              <span style={{ display: 'none' }}>
                实际到账金额：{getAmountHint()}
              </span>
              <span>下一步</span>
            </>
          )}
        </ConfirmButton>
        {/* {showBigAmountFlag && (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        )} */}
      </div>
    </Form>
  )
}

export const NewBankForm = ({
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
  }, [setFieldTouched])
  return (
    <Form onSubmit={handleSubmit}>
      <ChannelField />
      <PayeeField />
      <JobField />
      <div style={{ marginTop: '5px', background: '#fff' }}>
        {/* <DepositSuccessRate /> */}
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
        />
        <AmountTip />
        <OpenNameField />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          setFlag={setFlag}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(!flag)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? (
            <span>跳转中...</span>
          ) : (
            <>
              <span style={{ display: 'none' }}>
                实际到账金额：{getAmountHint()}
              </span>
              <span>下一步</span>
            </>
          )}
        </ConfirmButton>
        {/* {showBigAmountFlag && (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        )} */}
      </div>
    </Form>
  )
}

export const ChatForm = ({
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
  }, [setFieldTouched])
  return (
    <Form onSubmit={handleSubmit}>
      <ChannelField />
      <PayeeField />
      <JobField />
      <div style={{ marginTop: '5px', background: '#fff' }}>
        {/* <DepositSuccessRate /> */}
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
        />
        <AmountTip />
        <ChatNameField />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          setFlag={setFlag}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(!flag)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? (
            <span>跳转中...</span>
          ) : (
            <>
              <span style={{ display: 'none' }}>
                实际到账金额：{getAmountHint()}
              </span>
              <span>下一步</span>
            </>
          )}
        </ConfirmButton>
        {/* {showBigAmountFlag && (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        )} */}
      </div>
    </Form>
  )
}

const FatherOne = styled.div`
  display: ${props => (props.active ? 'block' : 'none')};
`
const FatherTwo = styled.div`
  display: ${props => (props.active ? 'none' : 'block')};
`

const Box = styled(StartFlex)`
  height: 40px;
  border-radius: 6px;
`
const BoxLeft = styled(StartFlex)`
  width: 60%;
  margin-right: 30px;
`
const BoxRight = styled(CenterFlex)`
  width: 45%;
  height: 40px;
`
const ChooseBox = styled(CenterFlex)`
  width: 25%;
  height: 40px;
  background: #fff;
  border-radius: 6px;
  -box-shadow: 0px 0px 5px #ff00cc;
  border: 1px solid #ff00cc;
  position: relative;
`
const All = styled.div`
  width: 95%;
  height: 450px;
  margin: 10px auto;
  border-radius: 6px;
`
const AllHead = styled(BetweenFlex)`
  height: 40px;
  width: 95%;
  margin: 10px auto;
`
const CheckBox = styled(CenterFlex)`
  width: 85px;
  height: 30px;
  border-radius: 6px;
  color: #fff;
  font-size: 12px;
  background: #ff00cc;
`
const AllContent = styled(StartFlex)`
  height: auto;
  flex-wrap: wrap;
`
const ListItem = styled(ColumnFlex)`
  width: 47%;
  height: 88px;
  border-radius: 6px;
  margin: 5px 5px;
`
const ListTop = styled(CenterFlex)`
  height: 64px;
  background: #244481;
  position: relative;
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;
`
const Badge = styled.div`
  display: ${props => (props.active ? 'block' : 'none')};
  position: absolute;
  right: 0px;
  top: 0px;
  width: 20px;
  height: 20px;
  background-color: #ff00cc;
  border-radius: 6px;
  border-top-left-radius: 0px;
  border-bottom-right-radius: 0px;
  font-size: 12px;
  color: #fff;
  text-align: center;
  line-height: 20px;
`
const ListBottom = styled(CenterFlex)`
  height: 24px;
  background: ${props => (props.active ? '#FF00CC' : '#0F2C66')};
  color: ${props => (props.active ? '#fff' : '#aaa')};
  border-bottom-left-radius: 6px;
  border-bottom-right-radius: 6px;
  font-size: 12px;
`
const Know = styled(CenterFlex)`
  height: 40px;
  width: 100%;
  color: #fff;
  font-size: 12px;
  margin-top: 20px;
  background: #ff00cc;
  border-radius: 6px;
`
const List = [
  // {
  //   active: true,
  //   img: Img.mix,
  //   text: '支持支付宝',
  //   link: 'https://mixpay.com/'
  // },
  // {
  //   active: true,
  //   img: Img.fire,
  //   text: '帮助中心',
  //   link: 'https://www.huobi.com/zh-cn/'
  // },
  {
    active: true,
    img: Img.bian,
    text: '帮助中心',
    link: 'https://www.binance.com/cn'
  },
  // {
  //   active: false,
  //   img: Img.okCoin,
  //   text: '帮助中心',
  //   link: 'https://www.okcoin.com/spot/trade'
  // },
  // {
  //   active: false,
  //   img: Img.okEx,
  //   text: '帮助中心',
  //   link: 'https://www.okex.com/otc'
  // },
  {
    active: false,
    img: Img.center,
    text: '帮助中心',
    link: 'https://www.zb.com/cn/'
  }
]
const FormBox = styled.div`
  height: auto;
  border-radius: 6px;
`
const Rote = styled(BetweenFlex)`
  width: 100%;
  height: 30px;
`
const Rotin = styled(StartFlex)`
  width: 100%;
  height: 30px;
`
const Tips = styled(StartFlex)`
  width: 100%;
  height: 30px;
`
const SelectAmountBox = styled(StartFlex)`
  height: auto;
  flex-wrap: wrap;
`
const SelectAmountItem = styled(CenterFlex)`
  font-size: 12px;
  width: 23%;
  height: 30px;
  box-sizing: border-box;
  margin: 10px 2px 0 5px;
  border-radius: 6px;
  background: ${props => (props.active ? '#fff' : '#F2F2FA')};
  border-radius: 6px;
  color: ${props => (props.active ? '#000' : '#aaa')};
  box-shadow: ${props => (props.active ? '0px 0px 5px #FF00CC' : 'none')};
  position: relative;
`
const Reveal = styled(BetweenFlex)`
  height: 40px;
  background: #fff;
  padding: 0 10px;
  margin-bottom: 10px;
  display: none;
`
const ButtonList = styled(BetweenFlex)`
  width: 98%;
  height: 40px;
  margin: 10px 0;
  padding: 0 5px;
`
const ChosePro = styled(StartFlex)`
  height: 40px;
  margin-bottom: 5px;
`
const ChoseProItem = styled(CenterFlex)`
  width: 94px;
  height: 40px;
  font-size: 12px;
  background: ${props => (props.active ? '#fff' : '#F2F2FA')};
  border-radius: 6px;
  color: ${props => (props.active ? '#000' : '#aaa')};
  -box-shadow: ${props => (props.active ? '0px 0px 5px #FF00CC' : 'none')};
  border: ${props => (props.active ? '1px solid #FF00CC' : 'none')};
  position: relative;
  margin-right: 20px;
`
const IncludeBox = styled.div`
  background: #fff;
  width: 100%;
  margin: 5px auto;
  padding: 0 10px;
  box-sizing: border-box;
`

const Service = () => (
  <CenterFlex style={{ height: '40px', paddingBottom: '20px' }}>
    <CommonSpan color="#7F7F7F" fontSize="12px!important">
      如需帮助，请联系
    </CommonSpan>
    <CommonSpan active fontSize="12px!important">
      在线客服
    </CommonSpan>
  </CenterFlex>
)
const ServiceLink = withServer(Service)
const AmountBox = ({
  channel,
  cny,
  setCny,
  setTab,
  setFieldValue,
  setFieldTouched
}) => {
  const s = selectPayee(channel)
  const data = s.amount_fixed || '' ? s.amount_fixed.split(',') : [] //快捷金额数据
  //const data = [100, 200, 300, 400, 1000, 2000, 3000, 4000]
  return (
    <SelectAmountBox>
      {data.map((s, i) => (
        <SelectAmountItem
          active={s === cny}
          onClick={() => {
            setTab('number')
            setFieldValue(
              'amount',
              (s / channel.payees[0].exchange_rate).toFixed(2)
            )
            setFieldTouched('amount', true)
            setCny(s)
          }}
          key={i}
        >
          {s}
          {s === cny && (
            <FillImg
              src={Img.gou1}
              style={{
                position: 'absolute',
                width: '20px',
                height: '20px',
                bottom: '0px',
                right: '0px'
              }}
            />
          )}
        </SelectAmountItem>
      ))}
    </SelectAmountBox>
  )
}
// const Cunkuan = styled(StartFlex)`
//   height: 30px;
// `
// const ChannelBox = styled(StartFlex)`
//   height: 80px;
//   padding: 10px 0;
//   box-sizing: border-box;
// `
// const ChannelSmall = styled(ColumnFlex)`
//   height: 65px;
//   width: 55px;
//   background: #fff;
//   border-radius: 6px;
//   box-shadow: 0px 0px 5px #FF00CC;
// `
export const UsdtForm = ({
  ChooseChannel,
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [active, setActive] = useState(true)
  const [code, setCode] = useState('number')
  const [tab, setTab] = useState('number')
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount * props.payee.exchange_rate,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
    setFieldValue('type', 'usdt')
  }, [setFieldTouched, setFieldValue])
  const [cny, setCny] = useState('')
  const { protocolData } = useSelector(state => state.recharge)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchProtocolData(props.payee.id)).catch(console.wran)
  }, [dispatch, props.payee.id])
  const data = protocolData.map(s => s.protocol)
  const [protocol, setProtocol] = useState(null)
  useEffect(() => {
    setFieldValue('protocol', protocol)
  }, [protocol, setFieldValue])
  useEffect(() => {
    protocolData.length > 0 && setProtocol(protocolData[0].protocol)
  }, [protocolData])
  return (
    <div>
      <FatherOne active={active}>
        {/* <IncludeBox>
          <Cunkuan>
            <CommonSpan fontSize="12px" color="#495977">
              存款通道
            </CommonSpan>
          </Cunkuan>
          <ChannelBox>
            <ChannelSmall>
              <FillImg
                src={Img.icon}
                style={{ width: '20px', height: '20px' }}
              />
              <CommonSpan fontSize="12px" mt="10px" color="#495977">
                虚拟币
              </CommonSpan>
            </ChannelSmall>
          </ChannelBox>
        </IncludeBox> */}
        <IncludeBox>
          <ChooseChannel />
          <Rote>
            <CommonSpan fontSize="12px" color="#495977">
              虚拟币种类
            </CommonSpan>
            <CommonSpan
              fontSize="12px"
              color="active"
              style={{ textDecoration: 'underline' }}
              onClick={() => {
                window._open('https://zxmishu.com/', '_blank')
                navigate('/')
              }}
            >
              了解虚拟币
            </CommonSpan>
          </Rote>
          <ChooseBox>
            <CommonSpan color="#495977" fontSize="12px">
              USDT
            </CommonSpan>
            <FillImg
              src={Img.gou1}
              style={{
                width: '20px',
                height: '20px',
                position: 'absolute',
                bottom: '0',
                right: '0'
              }}
            />
          </ChooseBox>
          <Rote>
            <CommonSpan fontSize="12px" color="#495977">
              选择协议
            </CommonSpan>
          </Rote>
          <ChosePro>
            {data.map((item, index) => (
              <ChoseProItem
                key={index}
                active={item === protocol}
                onClick={() => {
                  setProtocol(item)
                }}
              >
                {item.toUpperCase()}
                {item === protocol && (
                  <FillImg
                    src={Img.gou1}
                    style={{
                      position: 'absolute',
                      width: '20px',
                      height: '20px',
                      bottom: '0px',
                      right: '0px'
                    }}
                  />
                )}
              </ChoseProItem>
            ))}
          </ChosePro>
          <Tips>
            <CommonSpan
              fontSize="12px"
              color="#EC808D"
              style={{ lineHeight: '16px' }}
            >
              存款前务必确认地址及币种协议信息无误，否则无法到账。
            </CommonSpan>
          </Tips>
        </IncludeBox>
        <Form onSubmit={handleSubmit}>
          <FormBox>
            <IncludeBox>
              <ChannelField />
              <PayeeField />
              <JobField />
              <UsdtField
                title={'存款金额'}
                {...props}
                setFieldTouched={setFieldTouched}
                setFieldValue={setFieldValue}
                values={values}
                tab={tab}
                setTab={setTab}
                setCode={setCode}
                cny={cny}
                setCny={setCny}
                placeholder={`单笔充值个数为${(
                  props.channel.payees[0].amount_min / props.payee.exchange_rate
                ).toFixed(2)}-${(
                  props.channel.payees[0].amount_max / props.payee.exchange_rate
                ).toFixed(2)}个`}
              />
              <Box>
                <BoxLeft>
                  <Rotin>
                    <CommonSpan
                      fontSize="12px"
                      color="#aaa"
                      style={{ marginRight: '5px' }}
                    >
                      参考汇率
                    </CommonSpan>
                    <CommonSpan fontSize="12px" active>
                      1 USDT≈{props.payee.exchange_rate} CNY
                    </CommonSpan>
                  </Rotin>
                </BoxLeft>
                {code === 'number' ? (
                  <BoxRight>
                    <CommonSpan color="#aaa" fontSize="12px">
                      预计支付
                    </CommonSpan>
                    <CommonSpan
                      color="active"
                      fontSize="12px"
                      style={{ margin: '0 5px' }}
                    >
                      {values.amount ? values.amount : 0}
                    </CommonSpan>
                    <CommonSpan color="#aaa" fontSize="12px">
                      USDT
                    </CommonSpan>
                  </BoxRight>
                ) : (
                  <BoxRight>
                    <CommonSpan color="#aaa" fontSize="12px">
                      预计支付
                    </CommonSpan>
                    <CommonSpan
                      color="active"
                      fontSize="12px"
                      style={{ margin: '0 5px' }}
                    >
                      {values.amount
                        ? values.amount * props.payee.exchange_rate
                        : 0}
                    </CommonSpan>
                    <CommonSpan color="#aaa" fontSize="12px">
                      RMB
                    </CommonSpan>
                  </BoxRight>
                )}
              </Box>
              <Reveal>
                <CommonSpan fontSize="12px" color="main">
                  预计到帐≈人民币（CNY）
                </CommonSpan>
                <CommonSpan active>{getAmountHint()}</CommonSpan>
              </Reveal>
              <Tips>
                <CommonSpan
                  fontSize="12px"
                  color="#aaa"
                  style={{ lineHeight: '16px' }}
                >
                  请以实际支付时的汇率为准，到帐金额为提交订单时的RMB金额
                </CommonSpan>
              </Tips>
              {/* {true && ( */}
              {!(props.payee.amount_type === 'free') && tab === 'number' && (
                <AmountBox
                  cny={cny}
                  setCny={setCny}
                  setTab={setTab}
                  channel={props.channel}
                  setFieldValue={setFieldValue}
                  setFieldTouched={setFieldTouched}
                />
              )}
            </IncludeBox>
            <IncludeBox>
              <DepositJob
                amount={(values.amount * props.payee.exchange_rate).toFixed(2)}
                value={values.job_id}
                setFlag={setFlag}
                handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
                  setFlag(!flag)
                  setRatio(bonus_ratio)
                  setSendMonry(bonus_max)
                  checked
                    ? setFieldValue('job_id', value)
                    : setFieldValue('job_id', 0)
                }}
              />
            </IncludeBox>
            <ButtonList>
              <SureButton
                disabled={isSubmitting}
                onClick={e => {
                  ErrorsTip(errors)
                  if (cny && Number(cny) < Number(props.payee.amount_min)) {
                    Toast.info('不能低于最低存款金额')
                    e.preventDefault()
                  }
                  if (cny && Number(cny) > Number(props.payee.amount_max)) {
                    Toast.info('不能超过最高存款金额')
                    e.preventDefault()
                  }
                }}
              >
                {isSubmitting ? (
                  <span>跳转中...</span>
                ) : (
                  //<span>下一步</span>
                  <span>下一步</span>
                )}
              </SureButton>
            </ButtonList>
            <ServiceLink />
          </FormBox>
        </Form>
      </FatherOne>
      <FatherTwo active={active}>
        <All>
          <AllHead>
            <CommonSpan active>请使用以下任一平台买入USDT</CommonSpan>
            <CheckBox
              onClick={() => {
                navigate('/help/deposit-help?type=usdt&tab=deposit')
              }}
            >
              查看帮助
            </CheckBox>
          </AllHead>
          <AllContent>
            {List.map((item, index) => (
              <ListItem
                key={index}
                onClick={() => {
                  window._open(item.link, '_target')
                }}
              >
                <ListTop>
                  <FillImg
                    src={item.img}
                    style={{ width: '90px', height: '28px' }}
                  />
                  <Badge active={item.active}>荐</Badge>
                </ListTop>
                <ListBottom active={item.active}>{item.text}</ListBottom>
              </ListItem>
            ))}
          </AllContent>
          <Know
            onClick={() => {
              setActive(!active)
            }}
          >
            已了解，立即存款
          </Know>
        </All>
      </FatherTwo>
    </div>
  )
}

export const UsdtOnlineForm = ({
  ChooseChannel,
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [active, setActive] = useState(true)
  const [code, setCode] = useState('number')
  const [tab, setTab] = useState('number')
  const [ratio, setRatio] = useState(0) //比例
  const [sendMoney, setSendMonry] = useState(0) //赠送金额
  const getAmountHint = () => {
    //计算实际到账金额
    return amountHint(
      flag,
      values.amount * props.payee.exchange_rate,
      ratio,
      sendMoney,
      props.channel.grants,
      setActualAmount
    )
  }
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
    setFieldValue('type', 'usdt')
  }, [setFieldTouched, setFieldValue])
  const [cny, setCny] = useState('')
  // const { protocolData } = useSelector(state => state.recharge)
  // const dispatch = useDispatch()
  // useEffect(() => {
  //   dispatch(fetchProtocolData(props.payee.id)).catch(console.wran)
  // }, [dispatch, props.payee.id])
  // const data = protocolData.map(s => s.protocol)
  // const [protocol, setProtocol] = useState(null)
  // useEffect(() => {
  //   setFieldValue('protocol', protocol)
  // }, [protocol, setFieldValue])
  // useEffect(() => {
  //   protocolData.length > 0 && setProtocol(protocolData[0].protocol)
  // }, [protocolData])
  return (
    <div>
      <FatherOne active={active}>
        {/* <IncludeBox>
          <Cunkuan>
            <CommonSpan fontSize="12px" color="#495977">
              存款通道
            </CommonSpan>
          </Cunkuan>
          <ChannelBox>
            <ChannelSmall>
              <FillImg
                src={Img.icon}
                style={{ width: '20px', height: '20px' }}
              />
              <CommonSpan fontSize="12px" mt="10px" color="#495977">
                虚拟币
              </CommonSpan>
            </ChannelSmall>
          </ChannelBox>
        </IncludeBox> */}
        <IncludeBox>
          <ChooseChannel />
          <Rote>
            <CommonSpan fontSize="12px" color="#495977">
              虚拟币种类
            </CommonSpan>
            <CommonSpan
              fontSize="12px"
              color="active"
              style={{ textDecoration: 'underline' }}
              onClick={() => {
                window._open('https://zxmishu.com/', '_blank')
                navigate('/')
              }}
            >
              了解虚拟币
            </CommonSpan>
          </Rote>
          <ChooseBox>
            <CommonSpan color="#495977" fontSize="12px">
              USDT
            </CommonSpan>
            <FillImg
              src={Img.gou1}
              style={{
                width: '20px',
                height: '20px',
                position: 'absolute',
                bottom: '0',
                right: '0'
              }}
            />
          </ChooseBox>
          {/* <Rote>
            <CommonSpan fontSize="12px" color="#495977">
              选择协议
            </CommonSpan>
          </Rote>
          <ChosePro>
            {data.map((item, index) => (
              <ChoseProItem
                key={index}
                active={item === protocol}
                onClick={() => {
                  setProtocol(item)
                }}
              >
                {item.toUpperCase()}
                {item === protocol && (
                  <FillImg
                    src={Img.gou1}
                    style={{
                      position: 'absolute',
                      width: '20px',
                      height: '20px',
                      bottom: '0px',
                      right: '0px'
                    }}
                  />
                )}
              </ChoseProItem>
            ))}
          </ChosePro> */}
          <Tips>
            <CommonSpan
              fontSize="12px"
              color="#EC808D"
              style={{ lineHeight: '16px' }}
            >
              存款前务必确认地址及币种协议信息无误，否则无法到账。
            </CommonSpan>
          </Tips>
        </IncludeBox>
        <Form onSubmit={handleSubmit}>
          <FormBox>
            <IncludeBox>
              <ChannelField />
              <PayeeField />
              <JobField />
              <UsdtField
                title={'存款金额'}
                {...props}
                setFieldTouched={setFieldTouched}
                setFieldValue={setFieldValue}
                values={values}
                tab={tab}
                setTab={setTab}
                setCode={setCode}
                cny={cny}
                setCny={setCny}
                placeholder={`单笔充值个数为${(
                  props.channel.payees[0].amount_min / props.payee.exchange_rate
                ).toFixed(2)}-${(
                  props.channel.payees[0].amount_max / props.payee.exchange_rate
                ).toFixed(2)}个`}
              />
              <Box>
                <BoxLeft>
                  <Rotin>
                    <CommonSpan
                      fontSize="12px"
                      color="#aaa"
                      style={{ marginRight: '5px' }}
                    >
                      参考汇率
                    </CommonSpan>
                    <CommonSpan fontSize="12px" active>
                      1 USDT≈{props.payee.exchange_rate} CNY
                    </CommonSpan>
                  </Rotin>
                </BoxLeft>
                {code === 'number' ? (
                  <BoxRight>
                    <CommonSpan color="#aaa" fontSize="12px">
                      预计支付
                    </CommonSpan>
                    <CommonSpan
                      color="active"
                      fontSize="12px"
                      style={{ margin: '0 5px' }}
                    >
                      {values.amount ? values.amount : 0}
                    </CommonSpan>
                    <CommonSpan color="#aaa" fontSize="12px">
                      USDT
                    </CommonSpan>
                  </BoxRight>
                ) : (
                  <BoxRight>
                    <CommonSpan color="#aaa" fontSize="12px">
                      预计支付
                    </CommonSpan>
                    <CommonSpan
                      color="active"
                      fontSize="12px"
                      style={{ margin: '0 5px' }}
                    >
                      {values.amount
                        ? values.amount * props.payee.exchange_rate
                        : 0}
                    </CommonSpan>
                    <CommonSpan color="#aaa" fontSize="12px">
                      RMB
                    </CommonSpan>
                  </BoxRight>
                )}
              </Box>
              <Reveal>
                <CommonSpan fontSize="12px" color="main">
                  预计到帐≈人民币（CNY）
                </CommonSpan>
                <CommonSpan active>{getAmountHint()}</CommonSpan>
              </Reveal>
              <Tips>
                <CommonSpan
                  fontSize="12px"
                  color="#aaa"
                  style={{ lineHeight: '16px' }}
                >
                  请以实际支付时的汇率为准，到帐金额为提交订单时的RMB金额
                </CommonSpan>
              </Tips>
              {/* {true && ( */}
              {!(props.payee.amount_type === 'free') && tab === 'number' && (
                <AmountBox
                  cny={cny}
                  setCny={setCny}
                  setTab={setTab}
                  channel={props.channel}
                  setFieldValue={setFieldValue}
                  setFieldTouched={setFieldTouched}
                />
              )}
            </IncludeBox>
            <IncludeBox>
              <DepositJob
                amount={(values.amount * props.payee.exchange_rate).toFixed(2)}
                value={values.job_id}
                setFlag={setFlag}
                handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
                  setFlag(!flag)
                  setRatio(bonus_ratio)
                  setSendMonry(bonus_max)
                  checked
                    ? setFieldValue('job_id', value)
                    : setFieldValue('job_id', 0)
                }}
              />
            </IncludeBox>
            <ButtonList>
              <SureButton
                disabled={isSubmitting}
                onClick={e => {
                  ErrorsTip(errors)
                  if (cny && Number(cny) < Number(props.payee.amount_min)) {
                    Toast.info('不能低于最低存款金额')
                    e.preventDefault()
                  }
                  if (cny && Number(cny) > Number(props.payee.amount_max)) {
                    Toast.info('不能超过最高存款金额')
                    e.preventDefault()
                  }
                }}
              >
                {isSubmitting ? (
                  <span>跳转中...</span>
                ) : (
                  //<span>下一步</span>
                  <span>下一步</span>
                )}
              </SureButton>
            </ButtonList>
            <ServiceLink />
          </FormBox>
        </Form>
      </FatherOne>
      <FatherTwo active={active}>
        <All>
          <AllHead>
            <CommonSpan active>请使用以下任一平台买入USDT</CommonSpan>
            <CheckBox
              onClick={() => {
                navigate('/help/deposit-help?type=usdt&tab=deposit')
              }}
            >
              查看帮助
            </CheckBox>
          </AllHead>
          <AllContent>
            {List.map((item, index) => (
              <ListItem
                key={index}
                onClick={() => {
                  window._open(item.link, '_target')
                }}
              >
                <ListTop>
                  <FillImg
                    src={item.img}
                    style={{ width: '90px', height: '28px' }}
                  />
                  <Badge active={item.active}>荐</Badge>
                </ListTop>
                <ListBottom active={item.active}>{item.text}</ListBottom>
              </ListItem>
            ))}
          </AllContent>
          <Know
            onClick={() => {
              setActive(!active)
            }}
          >
            已了解，立即存款
          </Know>
        </All>
      </FatherTwo>
    </div>
  )
}
const LinkBox = styled.div`
  width: 94%;
  margin: 0 auto;
  margin-top: 20px;
  padding: 20px 0;
  height: 300px;
  border-radius: 5px;
`
const LinkTitle = styled(CenterFlex)`
  width: 75%;
  margin: 0 auto;
  height: 60px;
`
const Bewrite = styled(CenterFlex)`
  margin-top: 20px;
  height: 15px;
  background: url(${Img.sign}) left center no-repeat;
  background-size: 100% 100%;
`
const Girl = styled(StartFlex)`
  width: 257px;
  height: 56px;
  margin: 0 auto 20px;
  margin-top: 20px;
  background: #f4fbff;
  border-radius: 6px;
`
const Jum = styled(CenterFlex)`
  width: 140px;
  height: 40px;
  margin: 0 auto;
  background: #4289ed;
  color: #fff;
  font-size: 12px;
  border-radius: 6px;
`
//跳转客服链接
export const VipLink = ({ handleClick, ...props }) => {
  return (
    <LinkBox>
      <LinkTitle>
        <FillImg src={Img.title} />
      </LinkTitle>
      <Bewrite>
        <CommonSpan color="active" fontWeight="bold">
          单笔存款:2万-10万
        </CommonSpan>
      </Bewrite>
      <Girl>
        <FillImg src={Img.little} style={{ width: '56px', height: '56px' }} />
        <CommonSpan color="active" ml="10px">
          10秒内到账，点击咨询客服
        </CommonSpan>
      </Girl>
      <Jum
        onClick={() => {
          handleClick && handleClick(props)
        }}
      >
        点击咨询
      </Jum>
      <ColumnFlex style={{ marginTop: '20px', height: '30px' }}>
        <CommonSpan color="#ec808d" fontSize="12px">
          存款前请先联系1对1存款专员获取最新存款信息，
        </CommonSpan>
        <CommonSpan color="#ec808d" fontSize="12px">
          未完成存款时请勿关闭对话窗口。
        </CommonSpan>
      </ColumnFlex>
    </LinkBox>
  )
}

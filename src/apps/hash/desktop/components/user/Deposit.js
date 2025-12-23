/**
 * 存款表单
 */
import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { Form } from 'formik'
import Toast from '../Toast'
import { AmountTip } from './DepositTip'
import DepositJob from './DepositJob'
import { MessageModelBottom } from '../model/MessageModel'
import { useDispatch, useSelector } from 'react-redux'
import {
  AmountField,
  OpenNameField,
  Last4Field,
  ChatNameField,
  UsdtField,
  OpenBankNameField,
  GopayFiled
} from '../form/DepositForm'
import { ChannelField, JobField, PayeeField } from 'components/Form/Bank'
import FillImg from '../Img'
import { CommonSpan } from '../Text'
import CenterFlex, { BetweenFlex, ColumnFlex, StartFlex } from '../Flex'
import { selectPayee } from 'components/Form'
import withServer from 'hoc/withServer'
import { navigate } from '@reach/router'
import { fetchProtocolData } from 'slices/recharge'
import { WalletLogo } from '../form/WithdrawForm'
const Img = {
  tanhao: require('../../assets/img/deposit/tanhao.png'),
  title: require('../../assets/img/deposit/title.png'),
  sign: require('../../assets/img/deposit/sign.png'),
  girl1: require('../../assets/img/deposit/girl1.png'),
  girl2: require('../../assets/img/deposit/girl2.png'),
  shadow: require('../../assets/img/deposit/shadow.png'),
  gou: require('../../assets/img/user/gou.png')
}

const ConfirmButton = styled.button.attrs({
  type: 'submit'
})`
  background-color: ${p => p.theme.colors.active};
  display: block;
  width: 49%;
  height: 40px;
  border: none;
  border-radius: 6px;
  color: ${p => p.theme.colors.primaryText};
`
const JumpJisuButton = styled.button.attrs({
  type: 'button'
})`
  background-color: ${p => p.theme.colors.tableBgColor};
  display: block;
  width: 49%;
  height: 40px;
  border: none;
  border-radius: 6px;
  color: #fff;
`
const ButtonList = styled(BetweenFlex)`
  margin: 15px 0;
`
/**
 * 错误提示函数
 */
const ErrorsTip = errors => {
  if (Object.keys(errors).length) {
    Toast.offline(errors[Object.keys(errors)[0]])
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
  ChooseChannel,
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
  const amount_list =
    props.channel.amount_list || '' ? props.channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <Form onSubmit={handleSubmit}>
      <FormLayout>
        <ChooseChannel />

        <ChannelField />
        <PayeeField />
        <JobField />
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
          actualAmount={getAmountHint()}
        />
        {!amount_list.length && <AmountTip />}
        <OpenNameField />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        <JumpJisuButton
          onClick={() => {
            navigate('/help/deposit-help')
          }}
        >
          查看帮助
        </JumpJisuButton>
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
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
  ChooseChannel,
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
  const isGoPlay = props.channel.extra && props.channel.extra.last_8
  useEffect(() => {
    isGoPlay && setFieldValue('last_6', '')
  }, [isGoPlay, setFieldValue])
  const amount_list =
    props.channel.amount_list || '' ? props.channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <Form onSubmit={handleSubmit}>
      <FormLayout>
        <ChooseChannel />
        <ChannelField />
        <PayeeField />
        <JobField />
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
          actualAmount={getAmountHint()}
        />
        {!amount_list.length && <AmountTip />}
        {isGoPlay && <GopayFiled setFieldValue={setFieldValue} />}
        <OpenBankNameField />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        {showBigAmountFlag ? (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        ) : (
          <JumpJisuButton
            onClick={() => {
              navigate('/help/deposit-help')
            }}
          >
            查看帮助
          </JumpJisuButton>
        )}
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
    </Form>
  )
}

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
  ChooseChannel,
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
  const amount_list =
    props.channel.amount_list || '' ? props.channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <Form onSubmit={handleSubmit}>
      <FormLayout>
        <ChooseChannel />

        <ChannelField />
        <PayeeField />
        <JobField />
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
          actualAmount={getAmountHint()}
        />
        {!amount_list.length && <AmountTip />}
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        {showBigAmountFlag ? (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        ) : (
          <JumpJisuButton
            onClick={() => {
              navigate('/help/deposit-help')
            }}
          >
            查看帮助
          </JumpJisuButton>
        )}
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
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
  ChooseChannel,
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
  const amount_list =
    props.channel.amount_list || '' ? props.channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <Form onSubmit={handleSubmit}>
      <FormLayout>
        <ChooseChannel />

        <ChannelField />
        <PayeeField />
        <JobField />
        <OpenNameField />
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
          actualAmount={getAmountHint()}
        />
        {!amount_list.length && <AmountTip />}
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        {showBigAmountFlag ? (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        ) : (
          <JumpJisuButton
            onClick={() => {
              navigate('/help/deposit-help')
            }}
          >
            查看帮助
          </JumpJisuButton>
        )}
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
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
  ChooseChannel,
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
  const amount_list =
    props.channel.amount_list || '' ? props.channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <Form onSubmit={handleSubmit}>
      <FormLayout>
        <ChooseChannel />
        <ChannelField />
        <PayeeField />
        <JobField />
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
          actualAmount={getAmountHint()}
        />
        {!amount_list.length && <AmountTip />}
        <Last4Field />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        {showBigAmountFlag ? (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        ) : (
          <JumpJisuButton
            onClick={() => {
              navigate('/help/deposit-help')
            }}
          >
            查看帮助
          </JumpJisuButton>
        )}
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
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
  ChooseChannel,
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
  const amount_list =
    props.channel.amount_list || '' ? props.channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <Form onSubmit={handleSubmit}>
      <FormLayout>
        <ChooseChannel />

        <ChannelField />
        <PayeeField />
        <JobField />
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
          actualAmount={getAmountHint()}
        />
        {!amount_list.length && <AmountTip />}
        <OpenNameField />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        {showBigAmountFlag ? (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        ) : (
          <JumpJisuButton
            onClick={() => {
              navigate('/help/deposit-help')
            }}
          >
            查看帮助
          </JumpJisuButton>
        )}
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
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
  ChooseChannel,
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
  const amount_list =
    props.channel.amount_list || '' ? props.channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <Form onSubmit={handleSubmit}>
      <FormLayout>
        <ChooseChannel />

        <ChannelField />
        <PayeeField />
        <JobField />
        <AmountField
          title={'充值金额:'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          placeholder={`单笔充值金额为${props.channel.amount_min}元-${props.channel.amount_max}元`}
          actualAmount={getAmountHint()}
        />
        {!amount_list.length && <AmountTip />}
        <ChatNameField />
        <DepositJob
          amount={values.amount}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        {showBigAmountFlag ? (
          <JumpJisuButton onClick={() => jupmJisu()}>
            大额转账通道
          </JumpJisuButton>
        ) : (
          <JumpJisuButton
            onClick={() => {
              navigate('/help/deposit-help')
            }}
          >
            查看帮助
          </JumpJisuButton>
        )}
        <ConfirmButton
          disabled={isSubmitting}
          onClick={() => ErrorsTip(errors)}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
    </Form>
  )
}

const FormLayout = styled.div`
  padding: 10px;
  background: ${p => p.theme.colors.navy};
  border-radius: 10px;
  box-sizing: border-box;
`
const Rote = styled(BetweenFlex)`
  height: 30px;
`
const Tips = styled(StartFlex)`
  height: 30px;
`
const SelectAmountBox = styled(StartFlex)`
  height: auto;
  flex-wrap: wrap;
`
const SelectAmountItem = styled.div`
  color: ${p => p.theme.colors.silver};
  font-size: 12px;
  width: 19%;
  text-align: center;
  line-height: 28px;
  height: 30px;
  box-sizing: border-box;
  margin: 0 1% 8px 0;
  position: relative;
  border-radius: 6px;
  border: 1px solid ${p => p.theme.colors.borderDark};
  ${props =>
    props.active &&
    `
    color: ${props.theme.colors.active};
    border:1px solid ${props.theme.colors.active};
    `}
`
const ShowImg = styled.img`
  width: 20px;
  height: 20px;
  display: none;
  position: absolute;
  bottom: 0;
  right: 0;
  ${props =>
    props.active &&
    `
   display:block;
    `}
`

const ServiceBar = () => (
  <>
    <CommonSpan color="silver" fontSize="12px">
      如需帮助，请联系
    </CommonSpan>
    <CommonSpan active fontSize="12px" ml="1">
      在线客服
    </CommonSpan>
  </>
)
const Service = withServer(ServiceBar)
const ServiceLink = prorp => (
  <CenterFlex>
    <Service {...prorp} />
  </CenterFlex>
)
const AmountBox = ({
  channel,
  cny,
  setCny,
  setFieldValue,
  setFieldTouched
}) => {
  const s = selectPayee(channel)
  const data = s.amount_fixed || '' ? s.amount_fixed.split(',') : [] //快捷金额数据
  return (
    <SelectAmountBox>
      {data.map((s, i) => (
        <SelectAmountItem
          active={s === cny}
          onClick={() => {
            setFieldValue(
              'amount',
              (s / channel.payees[0].exchange_rate).toFixed(2)
            )
            setFieldTouched('amount', true)
            setCny(s)
          }}
          key={i}
        >
          <ShowImg src={Img.gou} active={Number(cny) === Number(s)} alt="" />
          {s}
        </SelectAmountItem>
      ))}
    </SelectAmountBox>
  )
}

const Pact = styled(BetweenFlex)`
  height: 30px;
`
const Chose = styled.div`
  height: 40px;
`
const ChoseItem = styled(CenterFlex)`
  width: 30%;
  height: 40px;
  float: left;
  :not(:nth-child(3n)) {
    margin-right: 5%;
  }
  border: ${props =>
    props.active
      ? `1px solid ${props.theme.colors.active}`
      : `1px solid ${props.theme.colors.borderDark}`};
  color: ${props =>
    props.active ? props.theme.colors.active : props.theme.colors.silver};
  border-radius: 6px;
  position: relative;
`
const BuyInLayout = styled.div`
  padding: 0 10px 0;
`
const BuyInItem = styled(ColumnFlex)`
  width: 20%;
  margin: 0 10px;
`
const BuyIn = () => {
  const { huobi_url, zb_url } = useSelector(state => state.site)
  const List = [
    {
      platform: '欧易',
      link: huobi_url
    },
    {
      platform: '中币',
      link: zb_url
    }
  ]
  return (
    <BuyInLayout>
      <CenterFlex style={{ width: '100%', flexWrap: 'wrap' }}>
        {List.map((item, index) => (
          <BuyInItem
            key={index}
            onClick={() => {
              window._open(item.link, '_target')
            }}
          >
            <WalletLogo
              platform={item.platform}
              style={{ width: '40px', height: '40px', borderRadius: '8px' }}
            />
            <CommonSpan color="silver" fontSize="12px" mt="2">
              {item.platform}
            </CommonSpan>
          </BuyInItem>
        ))}
      </CenterFlex>
      <CommonSpan color="#EC808D" fontSize="12px" lineHeight="40px">
        如果您持有USDT，可直接进行存款
      </CommonSpan>
    </BuyInLayout>
  )
}

export const UsdtForm = ({
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ChooseChannel,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [active, setActive] = useState(false)
  // const [tab, setTab] = useState('rmb')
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
  const id = props.channel.payees[0].id
  useEffect(() => {
    setFieldTouched('amount', true) //初次加载就获取errors错误信息
    setFieldValue('type', 'usdt')
  }, [setFieldTouched, setFieldValue])
  const [cny, setCny] = useState('')
  const { protocolData } = useSelector(state => state.recharge)
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(fetchProtocolData(id)).catch(console.wran)
  }, [dispatch, id])
  const data = protocolData.map(s => s.protocol)
  const [protocol, setProtocol] = useState(null)
  useEffect(() => {
    setFieldValue('protocol', protocol)
  }, [protocol, setFieldValue])
  useEffect(() => {
    protocolData.length > 0 && setProtocol(protocolData[0].protocol)
  }, [protocolData])
  //(values.amount * props.payee.exchange_rate).toFixed(2)

  return (
    <Form onSubmit={handleSubmit}>
      <MessageModelBottom
        mask={active}
        model={active}
        title="官方推荐USDT买入平台"
        Contents={BuyIn}
        confirm={'已了解，立即存款'}
        hideMaskClick={() => setActive(false)}
        confirmHandClick={() => setActive(false)}
        hideClick={() => setActive(false)}
      />
      <FormLayout>
        <ChooseChannel />
        <ChannelField />
        <PayeeField />
        <JobField />
        <Pact>
          <CommonSpan color="light-gray">{'选择协议'}</CommonSpan>
          <CommonSpan
            fontSize="12px"
            color="#5FA1FD"
            onClick={() => {
              navigate('/help/deposit-help?type=usdt&tab=wallet')
            }}
          >
            {'钱包协议的区别>>'}
          </CommonSpan>
        </Pact>
        <Chose>
          {data.map((item, index) => (
            <ChoseItem
              key={index}
              active={item === protocol}
              onClick={() => {
                setProtocol(item)
              }}
            >
              {item === protocol && (
                <FillImg
                  src={Img.gou}
                  style={{
                    position: 'absolute',
                    right: '0',
                    bottom: '0',
                    width: '20px',
                    height: '20px'
                  }}
                />
              )}
              {item.toUpperCase()}
            </ChoseItem>
          ))}
        </Chose>
        <UsdtField
          title={'充值金额/数量'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          cny={cny}
          setCny={setCny}
          placeholder={`单笔充值个数为${(
            props.channel.payees[0].amount_min / props.payee.exchange_rate
          ).toFixed(2)}-${(
            props.channel.payees[0].amount_max / props.payee.exchange_rate
          ).toFixed(2)}个`}
          showBuyIn={() => {
            setActive(true)
          }}
        />
        <Rote>
          <CommonSpan fontSize="12px" color="silver">
            参考汇率:
            <CommonSpan fontSize="12px" active>
              ￥{props.payee.exchange_rate}/USDT
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="silver" fontSize="12px">
            实际到账
            <CommonSpan color="active" fontSize="12px">
              ￥{getAmountHint()}
            </CommonSpan>
          </CommonSpan>
        </Rote>
        {!(props.payee.amount_type === 'free') && (
          <AmountBox
            cny={cny}
            setCny={setCny}
            channel={props.channel}
            setFieldValue={setFieldValue}
            setFieldTouched={setFieldTouched}
          />
        )}
        <Tips>
          <CommonSpan
            fontSize="12px"
            color="#EC808D"
            style={{ lineHeight: '16px' }}
          >
            三方交易所存款会收取手续费，存款金额不包含手续费，请务必转入与订单相符的数字币金额，否则将无法到账！
          </CommonSpan>
        </Tips>
        <DepositJob
          amount={(values.amount * props.payee.exchange_rate).toFixed(2)}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        <JumpJisuButton
          onClick={() => {
            navigate('/help/deposit-help?type=usdt&tab=deposit')
          }}
        >
          查看帮助
        </JumpJisuButton>
        <ConfirmButton
          disabled={isSubmitting}
          onClick={e => {
            ErrorsTip(errors)
            if (cny && Number(cny) < Number(props.payee.amount_min)) {
              Toast.offline('不能低于最低存款金额')
              e.preventDefault()
            }
            if (cny && Number(cny) > Number(props.payee.amount_max)) {
              Toast.offline('不能超过最高存款金额')
              e.preventDefault()
            }
          }}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
    </Form>
  )
}

export const UsdtOnlineForm = ({
  jupmJisu,
  showBigAmountFlag,
  isSubmitting,
  values,
  setActualAmount,
  setFieldTouched,
  setFieldValue,
  handleSubmit,
  errors,
  ChooseChannel,
  ...props
}) => {
  const [flag, setFlag] = useState(false) //判断是否参加活动状态
  const [active, setActive] = useState(false)
  // const [tab, setTab] = useState('rmb')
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
  //(values.amount * props.payee.exchange_rate).toFixed(2)
  return (
    <Form onSubmit={handleSubmit}>
      <MessageModelBottom
        mask={active}
        model={active}
        title="官方推荐USDT买入平台"
        Contents={BuyIn}
        confirm={'已了解，立即存款'}
        hideMaskClick={() => setActive(false)}
        confirmHandClick={() => setActive(false)}
        hideClick={() => setActive(false)}
      />
      <FormLayout>
        <ChooseChannel />
        <ChannelField />
        <PayeeField />
        <JobField />
        <UsdtField
          title={'充值金额/数量'}
          {...props}
          setFieldTouched={setFieldTouched}
          setFieldValue={setFieldValue}
          values={values}
          cny={cny}
          setCny={setCny}
          placeholder={`单笔充值个数为${(
            props.channel.payees[0].amount_min / props.payee.exchange_rate
          ).toFixed(2)}-${(
            props.channel.payees[0].amount_max / props.payee.exchange_rate
          ).toFixed(2)}个`}
          showBuyIn={() => {
            setActive(true)
          }}
        />
        <Rote>
          <CommonSpan fontSize="12px" color="silver">
            参考汇率:
            <CommonSpan fontSize="12px" active>
              ￥{props.payee.exchange_rate}/USDT
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="silver" fontSize="12px">
            实际到账
            <CommonSpan color="active" fontSize="12px">
              ￥{getAmountHint()}
            </CommonSpan>
          </CommonSpan>
        </Rote>
        {/* {true && ( */}
        {!(props.payee.amount_type === 'free') && (
          <AmountBox
            cny={cny}
            setCny={setCny}
            channel={props.channel}
            setFieldValue={setFieldValue}
            setFieldTouched={setFieldTouched}
          />
        )}
        <Tips>
          <CommonSpan
            fontSize="12px"
            color="#EC808D"
            style={{ lineHeight: '16px' }}
          >
            三方交易所存款会收取手续费，存款金额不包含手续费，请务必转入与订单相符的数字币金额，否则将无法到账！
          </CommonSpan>
        </Tips>
        <DepositJob
          amount={(values.amount * props.payee.exchange_rate).toFixed(2)}
          value={values.job_id}
          handleChange={({ value, checked, bonus_ratio, bonus_max }) => {
            setFlag(checked)
            setRatio(bonus_ratio)
            setSendMonry(bonus_max)
            checked
              ? setFieldValue('job_id', value)
              : setFieldValue('job_id', 0)
          }}
        />
      </FormLayout>
      <ButtonList>
        <JumpJisuButton
          onClick={() => {
            navigate('/help/deposit-help?type=usdt&tab=deposit')
          }}
        >
          查看帮助
        </JumpJisuButton>
        <ConfirmButton
          disabled={isSubmitting}
          onClick={e => {
            ErrorsTip(errors)
            if (cny && Number(cny) < Number(props.payee.amount_min)) {
              Toast.offline('不能低于最低存款金额')
              e.preventDefault()
            }
            if (cny && Number(cny) > Number(props.payee.amount_max)) {
              Toast.offline('不能超过最高存款金额')
              e.preventDefault()
            }
          }}
        >
          {isSubmitting ? <span>跳转中...</span> : <span>下一步</span>}
        </ConfirmButton>
      </ButtonList>
      <ServiceLink k="payment_cs" />
    </Form>
  )
}

const LinkBox = styled.div`
  width: 94%;
  margin: 0 auto;
  margin-top: 10px;
  padding: 10px 0 20px;
  border-radius: 10px;
`
const LinkTitle = styled(CenterFlex)`
  width: 75%;
  margin: 0 auto;
  height: 60px;
`
const Girl = styled(BetweenFlex)`
  height: 148px;
  margin: 0 auto;
  margin-top: 20px;
`
const GirlItem = styled.div`
  width: 127px;
  height: 100%;
  position: relative;
`
const Shadow = styled(CenterFlex)`
  height: 30px;
  width: 100%;
  background: url(${Img.shadow}) left center no-repeat;
  background-size: 100% 100%;
  position: absolute;
  left: 0;
  bottom: 0;
`
//跳转客服链接
export const VipLink = ({ handleClick, ...props }) => {
  const List = [
    { img: Img.girl1, title: 'VIP专员' },
    { img: Img.girl2, title: 'VIP专员' }
  ]
  return (
    <FormLayout>
      <LinkBox>
        <LinkTitle>
          <FillImg src={Img.title} />
        </LinkTitle>
        <CenterFlex height="34px" mt="20px">
          <FillImg
            src={Img.tanhao}
            style={{ width: '16px', height: '16px' }}
            mt="-16px"
          />
          <CommonSpan
            fontSize="12px"
            color="light-gray"
            ml="2"
            lineHeight="17px"
          >
            存款前请先联系1对1存款专员获取最新存款信息，未完成存款时请勿关闭对话窗口。
          </CommonSpan>
        </CenterFlex>
        <Girl>
          {List.map((item, index) => (
            <GirlItem
              key={index}
              onClick={() => {
                handleClick && handleClick(props)
              }}
            >
              <FillImg src={item.img} />
              <Shadow>
                <CommonSpan color="active" fontWeight="bold">
                  {item.title}
                </CommonSpan>
              </Shadow>
            </GirlItem>
          ))}
        </Girl>
        <ColumnFlex style={{ marginTop: '20px', height: '34px' }}>
          <CommonSpan lineHeight="17px" fontSize="12px" color="light-gray">
            10秒内到账，点击头像联系专员
          </CommonSpan>
          <CommonSpan lineHeight="17px" fontSize="12px" color="light-gray">
            为保证您的信息安全，请勿添加存款专员微信
          </CommonSpan>
        </ColumnFlex>
      </LinkBox>
    </FormLayout>
  )
}

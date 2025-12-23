/**
 *
 * 存款表单组件
 */
import React, { useState } from 'react'
import styled from 'styled-components'
import { Field } from 'formik'
import withField from 'hoc/withField'
import { Input } from '../Input'
import CenterFlex, { StartFlex } from '../Flex'
//import { selectPayee } from 'components/Form'
import { BetweenFlex } from '../Flex'
//import { navigate } from '@reach/router'
//import FillImg from '../Img'
import withCounter, { minuteFormatter } from 'hoc/withCounter'
import { CommonSpan } from '../Text'
import Scollview from '../model/Bankview'
import bankData from 'data/bank'
import { useSelector } from 'react-redux'
import { formatName } from 'utils'

const Img = {
  check: require('../../assets/img/home/check.png'),
  ratio_15: require('../../assets/img/deposit/ratio_15.gif'),
  ratio_13: require('../../assets/img/deposit/ratio_13.gif'),
  change: require('../../assets/img/deposit/change.svg'),
  gou: require('../../assets/img/deposit/gou.png')
}

/**
 * 参加活动checkbox
 */
const Checkbox = styled.div`
  width: 15px;
  height: 15px;
  border: 1px solid #ff00cc;
  border-radius: 5px;
  background-image: url(${props => (props.active ? Img.check : '')});
  background-color: ${props => (props.active ? '#FF00CC' : '')};
  background-position: center center;
  background-repeat: no-repeat;
`
export const TextInput = styled(Input)`
  border: none;
  text-align: center;
  font-size: 12px;
  color: #ff00cc;
  ::-webkit-input-placeholder {
    text-align: center;
    color: rgb(161, 161, 161);
    font-size: 12px;
  }
`
const AmountInput = styled(TextInput)`
  width: 100%;
  border: none;
  text-align: center;
  font-size: 12px;
  color: #ff00cc;
  ::-webkit-input-placeholder {
    text-align: center;
    color: rgb(161, 161, 161);
    font-size: 12px;
  }
`
const AloneInput = styled.input`
  border: none;
  text-align: left;
  font-size: 12px;
  color: #ff00cc;
  ::-webkit-input-placeholder {
    text-align: center;
    color: rgb(161, 161, 161);
    font-size: 12px;
  }
`
const AmountFieldLayout = styled.div`
  width: 94%;
  margin: auto;
`
const BankInput = styled.input`
  border: none;
  text-align: left;
  font-size: 12px;
  color: #ff00cc;
  ::-webkit-input-placeholder {
    text-align: center;
    color: rgb(161, 161, 161);
    font-size: 12px;
  }
`
const LabelLayout = styled(StartFlex)`
  color: #495977;
  font-size: 12px;
  height: 30px;
`
const FieldBox = styled(CenterFlex)`
  height: 40px;
  border: 1px solid #e4e4e4;
  border-radius: 6px;
`
const FieldAll = styled(BetweenFlex)`
  height: 40px;
  background: #fff;
`
const TextShow = styled(StartFlex)`
  width: 30%;
  height: 40px;
  color: #aaa;
  font-size: 12px;
`
const SelectAmountBox = styled(StartFlex)`
  height: auto;
  flex-wrap: wrap;
`
const SelectAmountItem = styled(CenterFlex)`
  color: ${props => (props.active ? '#495977' : '#000')};
  font-size: 12px;
  width: 20%;
  height: 40px;
  box-sizing: border-box;
  margin: 10px 5% 0 0;
  border-radius: 5px;
  background: ${props => (props.active ? '#fff' : '#F2F2FA')};
  box-shadow: ${props => (props.active ? '0px 0px 5px #FF00CC' : 'none')};
  position: relative;
`
const ShowImg = styled.img`
  width: 20px;
  height: 20px;
  display: none;
  position: absolute;
  bottom: -1px;
  right: 0;
  ${props =>
    props.active &&
    `
   display:block;
    `}
`
const OpenNameFieldLayout = styled(AmountFieldLayout)``
export const CheckboxField = withField(Checkbox) //参加活动checkbox
export const TextField = withField(TextInput)
export const Amount = withField(AmountInput)
export const Bank = withField(BankInput)

// const Badge = ({ grants }) => {
//   const grantsType = {
//     '1.5': 'ratio_15',
//     '1.3': 'ratio_13'
//   }
//   const c = grantsType[Number(grants)] || null
//   return <>{c && <BadgeImg src={Img[c]} alt="" />}</>
// }

/**
 * 金额表单
 */

export const AmountField = ({
  channel = {},
  payee,
  placeholder = '请输入金额',
  setFieldValue,
  setFieldTouched,
  title,
  ...props
}) => {
  const data = channel.amount_list || '' ? channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <AmountFieldLayout>
      <LabelLayout>{title}</LabelLayout>
      <FieldBox>
        <Field
          onFocus={() => {
            if (payee.amount_type === 'fixed') {
              return
            }
            setFieldValue('amount', '')
          }}
          name={'amount'}
          component={Amount}
          placeholder={placeholder}
          type={'number'}
          readOnly={payee.amount_type === 'fixed' ? true : false}
        />
        {/* <Badge grants={channel.grants} /> */}
      </FieldBox>
      <SelectAmountBox>
        {data.map((s, i) => (
          <SelectAmountItem
            active={Number(props.values.amount) === Number(s)}
            onClick={() => {
              setFieldValue('amount', s)
              setFieldTouched('amount', true)
            }}
            key={i}
          >
            <ShowImg
              src={Img.gou}
              active={Number(props.values.amount) === Number(s)}
              alt=""
            />
            {s}
          </SelectAmountItem>
        ))}
      </SelectAmountBox>
    </AmountFieldLayout>
  )
}

/**
 * 存款下姓名表单
 */
export const OpenNameField = ({ ...props }) => {
  const { real_name } = useSelector(state => state.user)
  return (
    <OpenNameFieldLayout>
      <LabelLayout>持卡人姓名:</LabelLayout>
      <FieldBox>
        <Field
          name={'open_name'}
          readOnly={formatName(real_name) ? true : false}
          component={TextField}
          placeholder={'请输入持卡人姓名'}
        />
      </FieldBox>
    </OpenNameFieldLayout>
  )
}

/**
 * 微信转手机号 付款凭证
 */
export const Last4Field = ({ ...props }) => (
  <OpenNameFieldLayout>
    <LabelLayout>付款凭证:</LabelLayout>
    <FieldBox>
      <Field
        name={'last_6'}
        component={TextField}
        placeholder={'请输入转账单号后四位数字'}
      />
    </FieldBox>
  </OpenNameFieldLayout>
)

/**
 * 闲聊支付 昵称
 */
export const ChatNameField = ({ ...props }) => (
  <OpenNameFieldLayout>
    <LabelLayout>闲聊昵称:</LabelLayout>
    <FieldBox>
      <Field
        name={'last_6'}
        component={TextField}
        placeholder={'请输入闲聊昵称'}
      />
    </FieldBox>
  </OpenNameFieldLayout>
)

const BigBox = styled.div`
  position: relative;
`
const NumberBox = styled.div`
  display: ${props => (props.tab === 'number' ? 'block' : 'none')};
`
const UsdtBox = styled.div`
  display: ${props => (props.tab === 'usdt' ? 'block' : 'none')};
`
const RouterItem = styled(CenterFlex)`
  width: 30%;
  height: 30px;
  font-size: 12px;
  -font-weight: bold;
  border-bottom: ${props => (props.active ? '1px solid #FF00CC' : 'none')};
`
/**虚拟货币 */

export const UsdtField = ({
  payee,
  placeholder = '请输入金额',
  setFieldValue,
  setFieldTouched,
  title,
  cny,
  setCny,
  tab,
  setTab,
  setCode,
  other,
  ...props
}) => {
  const TabList = [
    { text: '按金额购买', class: 'number' },
    { text: '按数量购买', class: 'usdt' }
  ]
  return (
    <AmountFieldLayout style={{ width: '100%' }}>
      <StartFlex>
        {TabList.map((item, index) => (
          <RouterItem
            style={{ color: '#495977' }}
            key={index}
            active={tab === item.class}
            onClick={() => {
              setCode(item.class)
              setTab(item.class)
              // setCny('')
              // setFieldValue('amount', '')
            }}
          >
            {item.text}
          </RouterItem>
        ))}
      </StartFlex>
      <BigBox>
        <NumberBox tab={tab}>
          <FieldAll
            style={{
              borderBottom: '1px solid #F5F4F9',
              padding: '0 10px'
            }}
          >
            <TextShow>{'金额（CNY）'}</TextShow>
            <AloneInput
              style={{
                width: '65%',
                textAlign: 'left',
                height: '40px',
                background: 'none',
                border: 'none',
                color: '#FF00CC'
              }}
              // onFocus={e => {
              //   setCny('')
              //   setFieldValue('amount', '')
              // }}
              onChange={e => {
                if (Number(e.target.value) > Number(payee.amount_max)) {
                  e.target.value = Number(payee.amount_max)
                }
                setCny(e.target.value)
                setFieldValue(
                  'amount',
                  (e.target.value / payee.exchange_rate).toFixed(2)
                )
                setFieldTouched('amount', true)
              }}
              value={cny}
              placeholder={`单笔限额￥${payee.amount_min}-${payee.amount_max}`}
            />
          </FieldAll>
        </NumberBox>
        <UsdtBox tab={tab}>
          <FieldAll>
            <TextShow>{'数量（USDT）'}</TextShow>
            <Field
              tabIndex="-1" //阻止tab自动切换到下一个输入
              style={{ width: '65%', textAlign: 'left' }}
              // onFocus={() => {
              //   setFieldValue('amount', '')
              //   setCny('')
              // }}
              onChange={e => {
                if (
                  e.target.value * payee.exchange_rate >
                  Number(payee.amount_max)
                ) {
                  e.target.value = Number(
                    (payee.amount_max / payee.exchange_rate).toFixed(2)
                  )
                }
                setCny((e.target.value * payee.exchange_rate).toFixed(2))
                setFieldTouched('amount', true)
              }}
              name={'amount'}
              component={Amount}
              placeholder={placeholder}
              // readOnly={payee.amount_type === 'fixed' ? true : false}
              // onClick={() =>
              //   !(payee.amount_type === 'free') && alert('仅支持快捷输入')
              // }
            />
          </FieldAll>
        </UsdtBox>
      </BigBox>
    </AmountFieldLayout>
  )
}

/**
 * 银行卡
 */

export const OpenBankNameField = ({ ...props }) => (
  <OpenNameFieldLayout>
    <LabelLayout>持卡人姓名:</LabelLayout>
    <FieldBox>
      <Field
        style={{
          width: '80%',
          textAlign: 'center',
          height: '40px',
          background: 'none',
          border: 'none'
        }}
        name={'open_name'}
        component={TextField}
        placeholder={'请输入持卡人姓名'}
      />
    </FieldBox>
  </OpenNameFieldLayout>
)

export const OpenBankNumberField = ({ ...props }) => (
  <OpenNameFieldLayout>
    <LabelLayout>银行卡号:</LabelLayout>
    <FieldBox>
      <Field
        style={{
          width: '80%',
          height: '40px',
          background: 'none',
          border: 'none'
        }}
        name={'last_6'}
        component={TextField}
        placeholder="请输入转账银行卡后四位数"
      />
    </FieldBox>
  </OpenNameFieldLayout>
)

export const BankFlied = ({ setFieldValue, setFieldTouched, ...props }) => {
  const [mask, setMask] = useState(false)
  const [value, setValue] = useState('中国工商银行')
  return (
    <OpenNameFieldLayout>
      <LabelLayout>存款方式:</LabelLayout>
      <FieldBox>
        <BankInput
          style={{
            width: '80%',
            height: '40px',
            background: 'none',
            border: 'none'
          }}
          name={'description'}
          // onClick={() => {
          //   setMask(true)
          // }}
          value={value}
          placeholder={'请选择存款方式！'}
        />
        {mask && (
          <Scollview
            mask={mask}
            setMask={setMask}
            data={bankData}
            optionClick={e => {
              setValue(e.label)
              setFieldValue('description', e.value)
              setFieldTouched('description', true)
            }}
          />
        )}
      </FieldBox>
    </OpenNameFieldLayout>
  )
}

export const OrderEffectiveTime = ({
  setText,
  setCountdownLoading,
  validPeriod = 0,
  ...props
}) => {
  const CounterTime = styled.span``
  const Counter = withCounter(CounterTime, { initial: validPeriod })
  return validPeriod > 0 ? (
    <CenterFlex style={{ height: '30px' }}>
      <CommonSpan>
        请在
        <Counter
          handleDone={() => {
            setText('订单已失效，请重新下单')
            setCountdownLoading(true)
          }}
          format={minuteFormatter}
          style={{ color: '#4189ED', marginLeft: '10px' }}
        />
        内完成充值
      </CommonSpan>
    </CenterFlex>
  ) : (
    <CenterFlex style={{ height: '30px' }}>
      <CommonSpan color="red" textAlign="center">
        订单已超时，请重新下单
      </CommonSpan>
    </CenterFlex>
  )
}

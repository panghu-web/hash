/**
 *
 * 存款表单组件
 */
import React, { useState } from 'react'
import styled from 'styled-components'
import { Field } from 'formik'
import withField from 'hoc/withField'
import { Input } from '../Input'
import CenterFlex, { StartFlex, BetweenFlex, ColumnFlex } from '../Flex'
import { msFotmatter, withCoundownMs } from 'hoc/withCounter'
import { CommonSpan } from '../Text'
//import { selectPayee } from 'components/Form'
import { navigate } from '@reach/router'
import FillImg from '../Img'
import Scollview from '../model/Bankview'
import bankData from 'data/bank'
import { useSelector } from 'react-redux'
import { formatName } from 'utils'

const Img = {
  check: require('../../assets/img/home/check.png'),
  ratio_15: require('../../assets/img/deposit/ratio_15.gif'),
  ratio_13: require('../../assets/img/deposit/ratio_13.gif'),
  change: require('../../assets/img/deposit/change.png'),
  usdt: require('../../assets/img/deposit/usdt.png'),
  gou: require('../../assets/img/user/gou.png'),
  time: require('../../assets/img/deposit/time.svg')
}

/**
 * 参加活动checkbox
 */
const Checkbox = styled.div`
  width: 15px;
  height: 15px;
  border: 1px solid ${props => props.theme.colors.active};
  border-radius: 5px;
  background-image: url(${props => (props.active ? Img.check : '')});
  background-color: ${props => (props.active ? props.theme.colors.active : '')};
  background-position: center center;
  background-repeat: no-repeat;
`
export const TextInput = styled(Input)`
  font-size: 12px;
  color: ${props => props.theme.colors.active};
  width: 100%;
  box-sizing: border-box;
  border-radius: 6px;
  border: 1px solid ${props => props.theme.colors.borderDark};
  padding-left: 10px;
  ::placeholder {
    color: ${props => props.theme.colors.silver};
    font-size: 12px;
  }
  &:focus {
    border: 1px solid ${props => props.theme.colors.active};
  }
`
const AloneInput = styled.input`
  font-size: 12px;
  color: ${props => props.theme.colors.active};
  padding-left: 10px;
  border-radius: 6px;
  border: 1px solid ${props => props.theme.colors.borderDark};
  ::placeholder {
    color: ${props => props.theme.colors.silver};
    font-size: 12px;
  }
  &:focus {
    border: 1px solid ${props => props.theme.colors.active};
  }
`
const BankInput = styled.input`
  font-size: 12px;
  color: ${props => props.theme.colors.active};
  border-radius: 6px;
  padding-left: 10px;
  border: 1px solid ${props => props.theme.colors.borderDark};
  ::placeholder {
    color: ${props => props.theme.colors.silver};
    font-size: 12px;
  }
  &:focus {
    border: 1px solid ${props => props.theme.colors.active};
  }
`
const AmountFieldLayout = styled.div``
const LabelLayout = styled.div`
  color: ${props => props.theme.colors['dark-gray']};
  line-height: 40px;
  font-size: 14px;
`
const FieldBox = styled(CenterFlex)`
  height: 40px;
`
const FieldAll = styled(BetweenFlex)`
  height: 40px;
`
const TextShow = styled(CenterFlex)`
  width: 50px;
  height: 40px;
  padding-left: 10px;
  color: ${props => props.theme.colors.silver};
  font-size: 12px;
`
const SelectAmountBox = styled(StartFlex)`
  height: auto;
  flex-wrap: wrap;
`
const SelectAmountItem = styled.div`
  color: ${props => props.theme.colors.silver};
  font-size: 12px;
  width: 19%;
  text-align: center;
  line-height: 28px;
  height: 30px;
  box-sizing: border-box;
  margin: 8px 1% 0 0;
  position: relative;
  border-radius: 6px;
  border: 1px solid ${props => props.theme.colors.borderDark};
  ${props =>
    props.active &&
    `
    color:  ${props.theme.colors.active};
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
const BadgeImg = styled.img`
  width: 37px;
  height: 18px;
  position: absolute;
  right: 23px;
`
const OpenNameFieldLayout = styled(AmountFieldLayout)``
export const CheckboxField = withField(Checkbox) //参加活动checkbox
export const TextField = withField(TextInput)

export const Bank = withField(BankInput)

export const Badge = ({ grants }) => {
  const grantsType = {
    '1.5': 'ratio_15',
    '1.3': 'ratio_13'
  }
  const c = grantsType[Number(grants)] || null
  return <>{c && <BadgeImg src={Img[c]} alt="" />}</>
}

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
  actualAmount,
  ...props
}) => {
  const data = channel.amount_list || '' ? channel.amount_list.split(',') : [] //快捷金额数据
  return (
    <AmountFieldLayout>
      <BetweenFlex>
        <LabelLayout>{title}</LabelLayout>
        <CommonSpan color="silver" fontSize="12px">
          实际到账
          <CommonSpan color="active" fontSize="12px">
            ￥{actualAmount}
          </CommonSpan>
        </CommonSpan>
      </BetweenFlex>
      <FieldBox>
        <Field
          onFocus={() => {
            if (payee.amount_type === 'fixed') {
              return
            }
            setFieldValue('amount', '')
          }}
          name={'amount'}
          component={TextField}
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
          component={TextField}
          placeholder={'请输入持卡人姓名'}
          readOnly={formatName(real_name) ? true : false}
          maxLength={20}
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
  border: 1px solid ${props => props.theme.colors.borderDark};
  border-radius: 6px;
  flex: 1;
  position: relative;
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
  other,
  showBuyIn,
  ...props
}) => {
  return (
    <AmountFieldLayout>
      <BetweenFlex>
        <LabelLayout>{title}</LabelLayout>
        <LabelLayout
          onClick={() => {
            navigate('/help/deposit-help?type=usdt&tab=usdt')
          }}
          style={{
            color: '#5FA1FD',
            fontSize: '12px'
          }}
        >
          {'USDT是什么>>'}
        </LabelLayout>
      </BetweenFlex>
      <BetweenFlex>
        <BigBox>
          <FieldAll style={{ borderBottom: '1px solid #ccc' }}>
            <TextShow>{'金额：'}</TextShow>
            <AloneInput
              style={{
                flex: '1',
                background: 'none',
                border: 'none'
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
          <FieldAll>
            <TextShow>{'数量：'}</TextShow>
            <Field
              tabIndex="-1" //阻止tab自动切换到下一个输入
              style={{
                flex: '1',
                background: 'none',
                border: 'none'
              }}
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
              component={TextField}
              placeholder={placeholder}
              readOnly={payee.amount_type === 'fixed' ? true : false}
              onClick={() =>
                !(payee.amount_type === 'free') && alert('仅支持快捷输入')
              }
            />
          </FieldAll>
          <FillImg
            src={Img.change}
            style={{
              width: '27px',
              height: '27px',
              position: 'absolute',
              right: '0',
              top: '26px'
            }}
          />
        </BigBox>

        <ColumnFlex
          onClick={showBuyIn}
          style={{
            width: '66px',
            height: '79px',
            marginLeft: '10px',
            backgroundColor: '#f2f2f2',
            borderRadius: '10px'
          }}
        >
          <FillImg
            src={Img.usdt}
            style={{
              width: '30px',
              height: '30px'
            }}
          />
          <CommonSpan color="active" fontSize="12px" mt="2">
            USDT买入
          </CommonSpan>
        </ColumnFlex>
      </BetweenFlex>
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
        name={'open_name'}
        component={TextField}
        placeholder={'请输入持卡人姓名'}
        maxLength={20}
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
          textAlign: 'left',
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

export const GopayFiled = ({ setFieldValue }) => {
  return (
    <OpenNameFieldLayout>
      <LabelLayout>银行卡号:</LabelLayout>
      <FieldBox>
        <Field
          style={{
            width: '80%',
            textAlign: 'left',
            height: '40px',
            background: 'none',
            border: 'none'
          }}
          name={'last_6'}
          component={TextField}
          onChange={e => {
            let value = e.target.value.replace(/[^\d]/gi, '')
            e.target.value = value.substring(0, 8)
            setFieldValue('last_6', e.target.value)
          }}
          placeholder="请输入转账银行卡后四位数"
        />
      </FieldBox>
    </OpenNameFieldLayout>
  )
}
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
            textAlign: 'left',
            height: '40px',
            background: 'none',
            border: 'none'
          }}
          name={'description'}
          onClick={() => {
            // setMask(true)
          }}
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
  const Counter = withCoundownMs(CounterTime, { initial: validPeriod })
  return validPeriod > 0 ? (
    <BetweenFlex>
      <StartFlex>
        <FillImg src={Img.time} style={{ width: '14px', height: '14px' }} />
        <CommonSpan color="#EC808D" fontSize="12px" ml="2">
          支付剩余时间：
        </CommonSpan>
      </StartFlex>
      <Counter
        handleDone={() => {
          setText('订单已超时，请重新下单')
          setCountdownLoading(true)
        }}
        format={msFotmatter}
        style={{ color: '#EC808D', fontSize: '12px' }}
      />
    </BetweenFlex>
  ) : (
    <CenterFlex width="100%">
      <CommonSpan color="red" textAlign="center">
        订单已超时，请重新下单
      </CommonSpan>
    </CenterFlex>
  )
}

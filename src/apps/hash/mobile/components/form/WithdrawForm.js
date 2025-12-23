/**
 * 提款表单
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import withField from 'hoc/withField'
import { navigate } from '@reach/router'
import { Field, ErrorMessage } from 'formik'
import CenterFlex, { ColumnFlex, BetweenFlex, StartFlex } from '../Flex'
import { CommonSpan } from '../Text'
import { Input } from '../Input'
import FillImg from '../Img'
import IconFont from '../IconFont'
import MessageModel from '../model/MessageModel'
import { CheckWithdraw } from './BasicInfoForm'
const withdrawImg = {
  shuxian: require('../../assets/img/user/shuxian.png')
}
const Imgs = {
  Mix: require('../../assets/img/withdraw/MIXPAY.jpg'),
  币安: require('../../assets/img/withdraw/bian.jpg'),
  中币: require('../../assets/img/withdraw/zb.jpg'),
  OKCOIN: require('../../assets/img/withdraw/OKCOIN.jpg'),
  火币: require('../../assets/img/withdraw/hb.jpg'),
  Mobi: require('../../assets/img/withdraw/Mobi.jpg'),
  其他: require('../../assets/img/withdraw/other.jpg'),
  自定义: require('../../assets/img/withdraw/self.jpg'),
  change: require('../../assets/img/deposit/change.png'),
  copy: require('../../assets/img/deposit/copy.svg'),
  欧易: require('../../assets/img/withdraw/ok.png')
}

const Shuxian = styled.img`
  width: 2px;
  height: 24px;
  margin-right: 8px;
`
const Copy = styled(BetweenFlex)`
  opacity: ${props => (props.flag ? '100' : '0')};
`
const Paste = styled(CommonSpan)`
  text-align: center;
  position: absolute;
  top: 11px;
  right: 10px;
  opacity: ${props => (props.flag ? '0' : '100')};
`
const WithdrawMoneyContent = styled(ColumnFlex)`
  align-items: flex-start;
  justify-content: space-between;
`
const InputLayout = styled(StartFlex)`
  height: 40px;
  width: 100%;
  position: relative;
  margin-bottom: 10px;
`
const InputStyle = styled(Input)`
  padding: 0 10px;
  border-radius: 6px;
  box-sizing: border-box;
  width: 100%;
  font-size: 12px;
  color: #333;
  border: 1px solid #ccc;
  background-color: transparent;
  ::placeholder {
    color: #aaa;
    font-size: 12px;
  }
  &:focus {
    border: 1px solid ${p => p.theme.colors.active};
  }
`
const Money = styled(InputStyle)``
const Domain = styled(InputStyle).attrs({
  placeholder: '输入上方易记域名进行验证，不区分大小写'
})``
const Password = styled(InputStyle).attrs({
  placeholder: '请输入提款密码',
  type: 'password'
})``
const Mess = styled(InputStyle).attrs({
  placeholder: '输入附言'
})``
const ErrorText = styled.div`
  color: red;
  position: absolute;
  top: 40px;
  left: 10px;
  font-size: 12px;
`
const UsdtBox = styled(StartFlex)`
  padding: 0 10px;
  height: 40px;
  width: 100%;
  border-radius: 6px;
  box-sizing: border-box;
  border: 1px solid ${p => p.theme.colors.borderDark};
  background-color: transparent;
`
const BigBox = styled.div`
  border: 1px solid ${p => p.theme.colors.borderDark};
  background-color: transparent;
  border-radius: 6px;
  width: 100%;
  position: relative;
  position: relative;
  margin-bottom: 10px;
`
const AloneBox = styled(StartFlex)`
  height: 40px;
  position: relative;
`
const AloneInput = styled.input`
  border: none;
  text-align: left;
  font-size: 12px;
  width: 45%;
  padding: 0 10px;
  color: ${p => p.theme.colors.active};
  height: 40px;
  background: none;
  ::placeholder {
    text-align: left;
    color: ${p => p.theme.colors.silver};
    font-size: 14px;
  }
`
const MoneyField = withField(Money)
const PasswordField = withField(Password)
const DomainField = withField(Domain)
const MessField = withField(Mess)

/**
 * USDT金额
 */
export const UsdtMoney = ({
  setFieldValue,
  setFieldTouched,
  value,
  setValue,
  ewallet
}) => {
  return (
    <WithdrawMoneyContent>
      <BetweenFlex height="35px">
        <CommonSpan color="light-gray" fontSize="12px">
          提现金额/数量：
        </CommonSpan>
        <CommonSpan
          active
          fontSize="12px"
          onClick={e => {
            setFieldValue('amount', ewallet.usdt)
            setValue((ewallet.usdt * ewallet.exchange_rate).toFixed(2))
            setFieldTouched('amount', true)
          }}
        >
          全部提现
        </CommonSpan>
      </BetweenFlex>
      <BigBox>
        <AloneBox style={{ borderBottom: '1px solid #ccc' }}>
          <CenterFlex style={{ width: '20%' }} ml="10px">
            <CommonSpan color="light-gray" fontSize="12px">
              提款金额：
            </CommonSpan>
          </CenterFlex>
          <AloneInput
            // type={'number'}
            placeholder={'请输入取款金额'}
            // onFocus={() => {
            //   setFieldValue('amount', '')
            //   setValue('')
            // }}
            onChange={e => {
              setValue(Number(e.target.value))
              setFieldValue(
                'amount',
                Number(
                  (Number(e.target.value) / ewallet.exchange_rate).toFixed(2)
                )
              )
            }}
            value={value}
          />
        </AloneBox>
        <AloneBox>
          <CenterFlex style={{ width: '20%' }} ml="10px">
            <CommonSpan color="light-gray" fontSize="12px">
              提币数量：
            </CommonSpan>
          </CenterFlex>
          <Field
            name={'amount'}
            component={MoneyField}
            placeholder="请输入提币数量"
            // type={'number'}
            style={{ border: 'none', background: 'none', width: '45%' }}
            // onFocus={() => {
            //   setFieldValue('amount', '')
            //   setValue('')
            // }}
            onChange={e => {
              setValue(
                Number(
                  (Number(e.target.value) * ewallet.exchange_rate).toFixed(2)
                )
              )
            }}
          />
        </AloneBox>
        <FillImg
          src={Imgs.change}
          style={{
            width: '27px',
            height: '27px',
            position: 'absolute',
            right: '0',
            top: '26px'
          }}
        />
        <ErrorMessage
          name={'amount'}
          component={ErrorText}
          style={{ top: '80px', left: '87px' }}
        />
      </BigBox>
    </WithdrawMoneyContent>
  )
}

/**
 * USDT钱包
 */
export const WalletLogo = ({ platform, style = {} }) => (
  <FillImg
    src={Imgs[platform] || Imgs['自定义']}
    style={{ width: '24px', height: '24px', borderRadius: '50%', ...style }}
  />
)

export const UsdtPackage = ({ arr, ewallets, setType }) => {
  return (
    <WithdrawMoneyContent>
      <BetweenFlex height="35px">
        <CommonSpan color="light-gray" fontSize="12px">
          提币地址：
        </CommonSpan>
        <CommonSpan
          active
          fontSize="12px"
          onClick={() => navigate('/user/certification?to=usdt')}
        >
          添加钱包
        </CommonSpan>
      </BetweenFlex>
      <UsdtBox>
        {ewallets.length ? (
          <StartFlex
            onClick={() => {
              setType({ show: true, value: 'list' })
            }}
          >
            <FillImg
              src={Imgs[arr.platform] || Imgs['自定义']}
              style={{ width: '24px', height: '24px', borderRadius: '50%' }}
            />
            <CommonSpan active fontSize="12px" ml="1">
              {arr.platform}({arr.protocol?.toUpperCase()})
            </CommonSpan>
            <CommonSpan
              color="silver"
              ml="1"
              style={{
                width: '50%',
                flex: '1',
                fontSize: '10px',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
            >
              {arr.address}
            </CommonSpan>
            <IconFont
              className="icon-jiantou"
              color="silver"
              fontSize="12px!important"
            />
          </StartFlex>
        ) : (
          <StartFlex
            style={{ width: '60%' }}
            onClick={() => {
              navigate('/user/certification?to=usdt')
            }}
          >
            <CommonSpan fontSize="12px" active>
              + 暂无钱包地址，立即添加
            </CommonSpan>
          </StartFlex>
        )}
      </UsdtBox>
    </WithdrawMoneyContent>
  )
}

/**
 *USDT密码
 */
export const UsdtPassWord = () => {
  const [visible, setVisible] = useState(false)

  return (
    <WithdrawMoneyContent>
      <BetweenFlex height="35px">
        <CommonSpan color="light-gray" fontSize="12px">
          资金密码：
        </CommonSpan>
        <CommonSpan active fontSize="12px" onClick={() => setVisible(true)}>
          忘记密码?
        </CommonSpan>
      </BetweenFlex>
      <InputLayout>
        <Field name={'wh_pass'} component={PasswordField} tabIndex="-1" />
        <ErrorMessage name={'wh_pass'} component={ErrorText} />
      </InputLayout>
      <MessageModel
        mask={visible}
        title="找回资金密码"
        Contents={CheckWithdraw}
        setVisible={setVisible}
        hideMaskClick={() => setVisible(false)}
        hideClick={() => setVisible(false)}
        buttonShow={false}
      />
    </WithdrawMoneyContent>
  )
}

/**
 *  USDT附言
 */
export const UsdtMess = () => (
  <UsdtBox>
    <CenterFlex style={{ width: '20%' }}>
      <CommonSpan color="#f2f2f2" fontSize="12px">
        附言
      </CommonSpan>
    </CenterFlex>
    <Shuxian src={withdrawImg.shuxian} />
    <Field
      name={'description'}
      component={MessField}
      style={{ width: '60%' }}
    />
  </UsdtBox>
)
/**
 * 持卡人姓名
 */
const WithdrawNameLayout = styled(StartFlex)`
  background: #f2f2f2;
  border-radius: 6px;
  padding: 0 10px;
`
export const WithdrawName = ({ user }) => (
  <WithdrawMoneyContent>
    <BetweenFlex height="35px">
      <CommonSpan color="light-gray" fontSize="12px">
        持卡人姓名：
      </CommonSpan>
    </BetweenFlex>
    <InputLayout>
      <WithdrawNameLayout>
        <CommonSpan color="light-gray" fontSize="12px">
          {user.username}
        </CommonSpan>
      </WithdrawNameLayout>
    </InputLayout>
  </WithdrawMoneyContent>
)
/**
 * 提现金额表单
 */

export const WithdrawMoney = () => (
  <WithdrawMoneyContent>
    <BetweenFlex height="35px">
      <CommonSpan color="light-gray" fontSize="12px">
        提现金额：
      </CommonSpan>
      <CommonSpan color="silver" fontSize="12px">
        单笔提款限额(元)：100-49000
      </CommonSpan>
    </BetweenFlex>
    <InputLayout>
      <Field
        name={'amount'}
        component={MoneyField}
        type={'number'}
        placeholder="请输入提款金额"
      />
      <ErrorMessage name={'amount'} component={ErrorText} />
    </InputLayout>
  </WithdrawMoneyContent>
)
const Yu = ({ CopyHandClick, shortUrl, flag }) => (
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <CommonSpan color="silver" fontSize="12px">
      易记域名：
    </CommonSpan>
    <CommonSpan color="#EC808D" fontSize="12px">
      https://
    </CommonSpan>
    <CommonSpan active fontSize="12px">
      {shortUrl}
    </CommonSpan>
    <Copy flag={flag} width="42px" ml="3" onClick={CopyHandClick}>
      <FillImg style={{ width: '14px', height: '14px' }} src={Imgs.copy} />
      <CommonSpan fontSize="12px" color="silver">
        复制
      </CommonSpan>
    </Copy>
  </div>
)
export const WithdrawDomain = ({
  CopyHandClick,
  shortUrl,
  PasteHandClick,
  flag
}) => (
  <WithdrawMoneyContent>
    <BetweenFlex height="35px">
      <CommonSpan color="light-gray" fontSize="12px">
        域名验证：
      </CommonSpan>
      <Yu CopyHandClick={CopyHandClick} shortUrl={shortUrl} flag={flag} />
    </BetweenFlex>
    <InputLayout>
      <Field name={'shortUrl'} component={DomainField} />
      <Paste onClick={PasteHandClick} flag={flag} active>
        粘贴
      </Paste>
      <ErrorMessage name={'shortUrl'} component={ErrorText} />
    </InputLayout>
  </WithdrawMoneyContent>
)
/**
 * 提款密码表单
 */

export const WithdrawPassword = () => {
  const [visible, setVisible] = useState(false)

  return (
    <WithdrawMoneyContent>
      <BetweenFlex height="35px">
        <CommonSpan color="light-gray" fontSize="12px">
          资金密码：
        </CommonSpan>
        <CommonSpan
          color="#02A7F0"
          fontSize="12px"
          onClick={() => setVisible(true)}
        >
          忘记密码？
        </CommonSpan>
      </BetweenFlex>
      <InputLayout>
        <Field name={'wh_pass'} component={PasswordField} />
        <ErrorMessage name={'wh_pass'} component={ErrorText} />
      </InputLayout>
      <MessageModel
        mask={visible}
        title="找回资金密码"
        Contents={CheckWithdraw}
        setVisible={setVisible}
        hideMaskClick={() => setVisible(false)}
        hideClick={() => setVisible(false)}
        buttonShow={false}
      />
    </WithdrawMoneyContent>
  )
}

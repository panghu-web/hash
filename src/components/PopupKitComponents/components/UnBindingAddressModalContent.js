import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
// import { navigate } from '@reach/router'
import { useTranslation } from 'react-i18next'
import { domToPng } from 'modern-screenshot'
import { useDispatch, useSelector } from 'react-redux'
import { Field, Form } from 'formik'
import { QRCodeSVG } from 'qrcode.react'
import { setShowModal } from 'slices/ui'
import withIconField from 'hoc/withIconField'
import Icon from 'components/IconFont2'
import { TimeRemind } from 'components/Custom'
// import useCheckBinding from 'hooks/useCheckBinding'
import {
  copyTextToClipboard,
  downloadImage,
  hasMobile,
  maskString
} from 'utils'
import {
  Flex,
  StartFlex,
  CenterFlex,
  BetweenFlex,
  Button,
  Text,
  Img
} from 'components/El'
import withUnBindingAddress from 'hoc/withUnBindingAddress'
import {
  featchTransferVucherByAddress,
  featchTransferVerifyAddress,
  featchTransferWpVucher,
  featchTransferVucher,
  featchTransferWpPure,
  checkTransferVucherByAddress,
  checkTransferVerifyAddress,
  checkTransferAdress,
  checkTransferAdressPure
} from 'slices/user'
const tagBg = require('assets/envelope/tag_icon.png')
const tagBg2 = require('assets/envelope/tag_icon2.png')
const Fields = styled(Field)`
  border: 1px solid #e7ebf9;
  background: #f6f9fe;
  height: 40px;
  width: 100%;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  ::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`

const RedButton = styled(CenterFlex)`
  position: relative;
  height: 38px;
  border-radius: 8px;
  background-color: ${({ bg }) => bg};
  /* &:last-child {
    &::before {
      content: '红包';
      position: absolute;
      right: 0;
      top: 0;
      width: 30px;
      height: 24px;
      line-height: 16px;
      color: #fff;
      font-size: 10px;
      text-align: center;
      background-image: url("${tagBg}");
      background-position: center;
      background-repeat: no-repeat;
      background-size: cover;
      z-index: 1;
    }
  } */
`
const RedButton2 = styled(CenterFlex)`
  position: relative;
  height: 36px;
  border-radius: 8px;
  background-color: ${({ bg }) => bg};
  &:first-child {
    &::before {
      content: '极速验证 立即到账';
      position: absolute;
      right: 0;
      top: -10px;
      width: 92px;
      height: 24px;
      line-height: 16px;
      color: #fff;
      font-size: 10px;
      text-align: center;
      background-image: url("${tagBg2}");
      background-position: center;
      background-repeat: no-repeat;
      background-size: cover;
      z-index: 1;
    }
  }
`

const QRCodeView = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 160px;
  margin-top: 10px;
`
const ScrollView = styled(Flex)`
  flex-direction: column;
  height: auto;
  max-height: 70vh;
  overflow-y: auto;
  overflow-x: hidden;
`

const tabs = ['绑定地址', '验证地址']
const codeTabs = [
  { label: '存款验证', value: 'large' },
  { label: '转账验证', value: 'small' }
]

const TextIconField = withIconField(Fields)

const TabContent = ({ currentTab }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex borderRadius="8px" bg="#e7ebf9" mb="8px">
      {tabs.map((tab, index) => (
        <RedButton
          bg={currentTab === tab ? 'active' : 'transparent'}
          key={index.toString()}
        >
          <CenterFlex
            width="16px"
            height="16px"
            mr="6px"
            borderRadius="50%"
            bg="#fff"
          >
            <Icon
              className={index ? 'icon-yz' : 'icon-bddz'}
              color="#575e71"
              style={{ fontSize: 10 }}
            />
          </CenterFlex>

          <Text
            color={currentTab === tab ? '#ffffff' : '#575e71'}
            fontSize="14px"
            // onClick={() => {
            //   if (disabled) return
            //   onTabChange(tab)
            // }}
          >
            {t(tab)}
          </Text>
        </RedButton>
      ))}
    </BetweenFlex>
  )
}

const TabCodeContent = ({ amountType, onCodeTabChange }) => {
  const { t } = useTranslation()
  return (
    <BetweenFlex borderRadius="8px" bg="#e7ebf9">
      {codeTabs.map((tab, index) => (
        <RedButton2
          bg={amountType === tab.value ? 'active' : 'transparent'}
          key={index.toString()}
        >
          <Text
            color={amountType === tab.value ? '#ffffff' : '#575e71'}
            fontSize="14px"
            onClick={() => onCodeTabChange(tab.value)}
          >
            {t(tab.label)}
          </Text>
        </RedButton2>
      ))}
    </BetweenFlex>
  )
}

const FormContent = ({
  values,
  extra,
  currentTab,
  setFieldValue,
  setCurrentTab,
  validateForm,
  hideClick
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  // const { address } = useSelector(state => state.user)
  const { entrance, filledAddress, hasVerification, disabled } = extra
  const handleNext = useCallback(
    type => {
      validateForm()
        .then(e => {
          const errorsText = Object.values(e).join(',')
          if (errorsText) {
            Toast.fail(errorsText, 2)
          } else {
            if (filledAddress && type !== 'binding') {
              // 已经填写地址切换到验证
              setCurrentTab('验证地址')
            } else {
              dispatch(
                setShowModal({
                  type: 'PreBindingAddress',
                  extra: {
                    ...extra,
                    values,
                    verifyType: type
                  }
                })
              )
            }
          }
        })
        .catch(err => {
          console.log(err, 'err----')
        })
    },
    [dispatch, extra, filledAddress, setCurrentTab, validateForm, values]
  )
  return (
    <>
      <Flex height="auto" mt="10px">
        <Text color="#575e71" fontSize="14px" lineHeight="22px">
          {t('检测到您的账号未绑定及验证地址，')}
          <Text color="#ff3636" fontSize="14px" lineHeight="22px">
            {t('完成绑定及验证，即可领取抽取红包机会！')}
          </Text>
        </Text>
      </Flex>
      <Flex color="#333" fontSize="14px" mb="5px" mt="10px">
        {t('您的地址')}
      </Flex>
      <CenterFlex style={{ position: 'relative' }}>
        <Field
          name="address"
          component={TextIconField}
          placeholder={filledAddress ? '最近一次使用的地址' : '请输入TRC20地址'}
          type="text"
          icon={disabled ? '' : 'copy'}
          disabled={disabled}
          onPaste={text => setFieldValue('address', text)}
        />
      </CenterFlex>
      <Flex height="auto" my="10px">
        <Icon
          className={'icon-jdg'}
          color="#ff3636"
          style={{ fontSize: 12, marginTop: 1 }}
        />
        <Text color="#575e71" fontSize="12px" lineHeight="18px">
          &ensp;{t('请确保您填写的TRC20地址是')}
          <Text color="#ff3636" fontSize="12px" lineHeight="18px">
            {t('【去中心化钱包地址】')}
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="18px">
            {t('，不能填写')}
          </Text>
          <Text color="#ff3636" fontSize="12px" lineHeight="18px">
            {t('【交易所热钱包】')}
          </Text>
          <Text color="#575e71" fontSize="12px" lineHeight="18px">
            {t('的地址')}
          </Text>
        </Text>
      </Flex>
      <BetweenFlex height="40px">
        <CenterFlex
          color="#fff"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          onClick={() => handleNext('verify')}
        >
          {t('下一步')}
        </CenterFlex>
      </BetweenFlex>
      {!filledAddress && entrance !== 'change_password' && (
        <BetweenFlex height="auto" mt="20px">
          <CenterFlex
            color="#aab7cf"
            fontSize="12px"
            width="48%"
            onClick={() => {
              dispatch(setShowModal({ type: 'ADDRESS_BIND_CANCEL' }))
            }}
          >
            {t('稍后绑定')}
          </CenterFlex>
          <CenterFlex
            color="#aab7cf"
            fontSize="12px"
            width="48%"
            onClick={() => handleNext('binding')}
          >
            {t('直接绑定地址')}
          </CenterFlex>
        </BetweenFlex>
      )}
      {filledAddress && !hasVerification && (
        <BetweenFlex height="auto" mt="20px">
          <CenterFlex
            color="#aab7cf"
            fontSize="12px"
            onClick={() => handleNext('binding')}
          >
            {t('跳过验证，绑定地址')}
          </CenterFlex>
        </BetweenFlex>
      )}
    </>
  )
}

const CodeCheckContent = ({ values, extra, setCurrentTab, hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { username, address, address_confirmed } = useSelector(
    state => state.user
  )
  const {
    entrance,
    noSecurityPassword,
    wp_password,
    filledAddress,
    withdrawal,
    isLogin,
    hasVerification,
    isVerifyAddress,
    onOk
  } = extra
  const ref = useRef()
  const [amountType, setAmountType] = useState('large')
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState({
    address: '',
    amount: '',
    v_code: ''
  })
  // 保存二维码
  const handleSaveCode = useCallback(() => {
    const isMobile = hasMobile()
    if (isMobile) {
      domToPng(ref.current, { quality: 1, pixelRatio: 1 })
        .then(dataUrl => {
          downloadImage(
            dataUrl,
            `二维码${Math.floor(Math.random() * 10) + 1}.png`
          )
          Toast.success('二维码保存成功！', 1.5)
        })
        .catch(console.warn)
    } else {
      Toast.fail('PC上请使用电脑截图', 2)
    }
  }, [])
  const handleSelect = useCallback(() => {
    let request = featchTransferVerifyAddress
    let params = { amount_type: amountType }
    if (entrance === 'reset_wp') {
      // 找回资金密码进来, 地址还没验证过就用(4.1 获取验证凭证)的接口，验证过就用原来的
      request = address_confirmed
        ? featchTransferWpVucher
        : noSecurityPassword
        ? featchTransferVucherByAddress
        : featchTransferVerifyAddress
      if (address_confirmed) {
        params.p_type = 'transfer'
      } else {
        params.address = values.address ? values.address.trim() : ''
        if (!noSecurityPassword) {
          params.wp_password = wp_password
        }
        params.trans_type = 'verify_address'
      }
    } else if (entrance === 'find_user') {
      request = featchTransferVucherByAddress
      params.address = values.address ? values.address.trim() : ''
      params.trans_type = 'find_user'
    } else if (entrance === 'change_old_password') {
      request = address_confirmed
        ? featchTransferWpPure
        : featchTransferVerifyAddress
      if (!address_confirmed) {
        params.address = values.address ? values.address.trim() : ''
        params.wp_password = wp_password
        params.trans_type = 'verify_address'
      }
    } else if (entrance === 'change_password') {
      // 找回密码
      if (isLogin) {
        request = address_confirmed
          ? featchTransferVucher
          : featchTransferVerifyAddress
      } else {
        request = isVerifyAddress
          ? featchTransferVucherByAddress
          : featchTransferVucher
      }
      if (isLogin) {
        params.address = values.address ? values.address.trim() : ''
        if (!address_confirmed) {
          params.trans_type = 'verify_address'
          params.wp_password = wp_password || null
        }
        params.p_type = 'transfer'
        params.username = extra?.username
      } else {
        if (isVerifyAddress) {
          params.address = values.address ? values.address.trim() : ''
          params.trans_type = 'verify_address'
        } else {
          params.p_type = 'transfer'
          params.username = extra?.username
        }
      }
    } else if (
      ['google_authenticator', 'withdrawal', 'dangerous'].includes(entrance)
    ) {
      // 谷歌验证器进来, 地址还没验证过就用(4.1 获取验证凭证)的接口，验证过就用原来的
      request = address_confirmed
        ? featchTransferVucher
        : featchTransferVerifyAddress
      if (address_confirmed) {
        params.p_type = 'transfer'
        params.trans_type = withdrawal ? 'withdrawal_cny' : 'dangerous'
        params.username = username
      } else {
        params.address = values.address ? values.address.trim() : ''
        params.wp_password = wp_password
        params.trans_type = 'verify_address'
      }
    } else {
      if (filledAddress && extra?.trans_type === 'new_address') {
        request = featchTransferVucherByAddress
        params.address = values.address ? values.address.trim() : ''
        params.trans_type = extra?.trans_type
      } else {
        request = featchTransferVerifyAddress
        if (noSecurityPassword) {
          // 注册进来
          params.address = values.address ? values.address.trim() : ''
          params.trans_type = 'verify_address'
        } else {
          // 注册后退出重新登录的需传资金密码
          params.address = values.address ? values.address.trim() : ''
          params.wp_password = wp_password
          params.trans_type = 'verify_address'
        }
      }
    }

    dispatch(request(params))
      .then(data => {
        setData(data)
      })
      .catch(error => {
        Toast.fail(error?.message, 2)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    address_confirmed,
    amountType,
    dispatch,
    entrance,
    noSecurityPassword,
    username,
    values.address,
    withdrawal,
    wp_password
  ])
  const handleCheckOk = useCallback(() => {
    setLoading(true)
    let request = checkTransferVerifyAddress
    let params = { amount_type: amountType }
    if (entrance === 'reset_wp') {
      if (!address_confirmed) {
        // 地址还没验证(4.2 验证绑定地址)
        request = noSecurityPassword
          ? checkTransferVucherByAddress
          : checkTransferVerifyAddress
        params.address = values.address ? values.address.trim() : ''
        if (!noSecurityPassword) {
          params.wp_password = wp_password
        }
        params.trans_type = 'verify_address'
      } else {
        // 找回资金密码点我已转账的时候没有调接口(原有的逻辑，在提交表单的时候校验)
        if (onOk) {
          onOk({ ...data, amountType }, extra)
        }
        setLoading(false)
        hideClick && hideClick()
        return
      }
    } else if (entrance === 'find_user') {
      request = checkTransferVucherByAddress
      params.address = values.address ? values.address.trim() : ''
      params.trans_type = 'find_user'
      params.unLogin = !isLogin
    } else if (entrance === 'change_old_password') {
      request = address_confirmed
        ? checkTransferAdressPure
        : checkTransferVerifyAddress
      if (!address_confirmed) {
        params.address = values.address ? values.address.trim() : ''
        params.wp_password = wp_password
        params.trans_type = 'verify_address'
      }
    } else if (entrance === 'change_password') {
      // 找回密码
      if (isLogin) {
        request = address_confirmed
          ? checkTransferAdress
          : checkTransferVerifyAddress
      } else {
        request = isVerifyAddress
          ? checkTransferVucherByAddress
          : checkTransferAdress
      }
      if (isLogin) {
        params.address = values.address ? values.address.trim() : ''
        if (!address_confirmed) {
          params.trans_type = 'verify_address'
          params.wp_password = wp_password || null
        }
        params.p_type = 'transfer'
        params.username = extra?.username
      } else {
        if (isVerifyAddress) {
          params.address = values.address ? values.address.trim() : ''
          params.trans_type = 'verify_address'
        } else {
          params.p_type = 'transfer'
          params.username = extra?.username
        }

        params.unLogin = true
      }
    } else if (
      ['google_authenticator', 'withdrawal', 'dangerous'].includes(entrance)
    ) {
      // 谷歌验证器进来
      request = address_confirmed
        ? checkTransferAdress
        : checkTransferVerifyAddress
      if (address_confirmed) {
        params.p_type = 'transfer'
        params.trans_type = withdrawal ? 'withdrawal_cny' : 'dangerous'
        params.username = username
      } else {
        params.address = values.address ? values.address.trim() : ''
        params.wp_password = wp_password
        params.trans_type = 'verify_address'
      }
    } else {
      if (filledAddress && extra?.trans_type === 'new_address') {
        request = checkTransferVucherByAddress
        params.address = values.address ? values.address.trim() : ''
        params.trans_type = extra?.trans_type
        params.unLogin = extra?.unLogin
      } else {
        request = checkTransferVerifyAddress
        if (noSecurityPassword) {
          // 注册进来的
          params.address = values.address ? values.address.trim() : ''
          params.trans_type = 'verify_address'
        } else {
          // 注册后退出重新登录的需传资金密码
          params.address = values.address ? values.address.trim() : ''
          params.wp_password = wp_password
          params.trans_type = 'verify_address'
        }
      }
    }

    dispatch(request(params))
      .then(res => {
        if (!address_confirmed) {
          if (onOk) {
            const rData = { ...data, amount_type: amountType, amountType }
            if (entrance === 'google_authenticator') {
              const transaction_success_key =
                res?.data?.transaction_success_key || ''
              rData.transaction_success_key = transaction_success_key
            } else if (entrance === 'find_user') {
              rData.data = data || null
              rData.checkSuccessData = res?.data || null
            }
            onOk(rData)
          } else {
            // navigate('/user/binding_success', {
            //   replace: true,
            //   state: { entrance: entrance }
            // })
            Toast.success('验证成功', 1.5)
          }
        } else {
          if (onOk) {
            const rData = { ...data, amount_type: amountType, amountType }
            if (entrance === 'google_authenticator') {
              const transaction_success_key =
                res?.data?.transaction_success_key || ''
              rData.transaction_success_key = transaction_success_key
            } else if (entrance === 'find_user') {
              rData.data = res
            }
            onOk(rData)
          } else {
            Toast.success('验证成功', 1.5)
          }
        }
        setLoading(false)
        hideClick && hideClick()
      })
      .catch(err => {
        Toast.fail(err?.message, 2)
        setLoading(false)
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    address_confirmed,
    amountType,
    data,
    dispatch,
    entrance,
    extra,
    hideClick,
    noSecurityPassword,
    onOk,
    username,
    values.address,
    withdrawal,
    wp_password
  ])

  useEffect(() => {
    handleSelect('small')
  }, [handleSelect])
  return (
    <ScrollView>
      <CenterFlex flexDirection="column">
        {data?.ttl > 0 && <TimeRemind countTime={data?.ttl || 0} />}
        <TabCodeContent
          amountType={amountType}
          onCodeTabChange={type => setAmountType(type)}
        />
        <Text color="#ff3636" fontSize="12px" mt="10px">
          {t('请使用您绑定的地址，向以下地址转账')}
        </Text>
        <Text color="active" fontSize="12px" mt="5px">
          {maskString(values.address)}
        </Text>
        {/* <Text color="#ff3636" fontSize="12px" mt="5px">
          {t('向以下地址存款')}
        </Text> */}
        <CenterFlex mt="10px" height="auto">
          <Text color="active" fontSize="20px">
            {data.amount}
          </Text>
          <Text color="#575e71" fontSize="20px" ml="5px">
            TRX
          </Text>
          <Img
            src={require('assets/icons/copy.png')}
            width="12px"
            height="auto"
            style={{ marginLeft: 8 }}
            onClick={() => {
              copyTextToClipboard(data.amount)
              Toast.success(t('复制成功'), 5)
            }}
          />
        </CenterFlex>
        <QRCodeView ref={ref}>
          {data?.address && <QRCodeSVG value={data?.address} size={160} />}
        </QRCodeView>
        <BetweenFlex
          bg="#f6f9fe"
          borderRadius="8px"
          height="38px"
          padding="0 10px"
          mt="15px"
        >
          <Text color="#6476a0" fontSize="12px">
            {data.address}
          </Text>
          <Img
            src={require('assets/icons/copy.png')}
            width="12px"
            height="auto"
            onClick={() => {
              copyTextToClipboard(data.address)
              Toast.success(t('复制成功'), 5)
            }}
          />
        </BetweenFlex>
        <BetweenFlex height="auto" mt="15px">
          {address ||
          [
            'reset_wp',
            'find_user',
            'google_authenticator',
            'withdrawal',
            'dangerous',
            'change_old_password',
            'change_password'
          ].includes(entrance) ? (
            <CenterFlex
              bg="#e1f1ff"
              height="34px"
              borderRadius="4px"
              width="48%"
            >
              <Button
                color="active"
                width="100%"
                height="100%"
                fontSize="14px"
                fontWeight="bold"
                type="button"
                disabled={loading}
                onClick={handleSaveCode}
              >
                {t('保存二维码')}
              </Button>
            </CenterFlex>
          ) : (
            <CenterFlex
              bg="#e1f1ff"
              height="34px"
              borderRadius="4px"
              width="48%"
            >
              <Button
                color="active"
                width="100%"
                height="100%"
                fontSize="14px"
                fontWeight="bold"
                type="button"
                disabled={loading}
                onClick={() => setCurrentTab('绑定地址')}
              >
                {t('无法验证？')}
              </Button>
            </CenterFlex>
          )}

          <CenterFlex bg="active" height="34px" borderRadius="4px" width="48%">
            <Button
              color="white"
              width="100%"
              height="100%"
              fontSize="14px"
              fontWeight="bold"
              type="button"
              disabled={loading}
              onClick={handleCheckOk}
            >
              {t('我已转账')}
            </Button>
          </CenterFlex>
        </BetweenFlex>
        <BetweenFlex height="auto" mt="20px">
          {address ||
          hasVerification ||
          [
            'reset_wp',
            'find_user',
            'google_authenticator',
            'withdrawal',
            'dangerous',
            'change_old_password'
          ].includes(entrance) ||
          entrance === 'change_password' ? (
            <CenterFlex
              color="#aab7cf"
              fontSize="12px"
              width="100%"
              onClick={() => {
                if (
                  [
                    'reset_wp',
                    'find_user',
                    'google_authenticator',
                    'withdrawal',
                    'dangerous',
                    'change_old_password',
                    'change_password'
                  ].includes(entrance) ||
                  hasVerification
                ) {
                  hideClick && hideClick()
                } else {
                  dispatch(
                    setShowModal({
                      type: 'Authentication',
                      extra: {
                        ...extra,
                        values,
                        verifyType: 'binding',
                        fromVerifyCode: true
                      }
                    })
                  )
                }
              }}
            >
              {t('暂不验证')}
            </CenterFlex>
          ) : (
            <>
              {!filledAddress && (
                <CenterFlex
                  color="#aab7cf"
                  fontSize="12px"
                  width="31%"
                  onClick={() => {
                    dispatch(setShowModal({ type: 'ADDRESS_BIND_CANCEL' }))
                  }}
                >
                  {t('稍后绑定')}
                </CenterFlex>
              )}

              <CenterFlex
                color="#aab7cf"
                fontSize="12px"
                width={filledAddress ? '48%' : '31%'}
                onClick={handleSaveCode}
              >
                {t('保存二维码')}
              </CenterFlex>
              <CenterFlex
                color="#aab7cf"
                fontSize="12px"
                width={filledAddress ? '48%' : '31%'}
                onClick={() => {
                  dispatch(
                    setShowModal({
                      type: 'Authentication',
                      extra: {
                        ...extra,
                        values,
                        verifyType: 'binding',
                        fromVerifyCode: true
                      }
                    })
                  )
                }}
              >
                {t('直接绑定地址')}
              </CenterFlex>
            </>
          )}
        </BetweenFlex>
      </CenterFlex>
    </ScrollView>
  )
}

const AddressForm = ({
  extra,
  values,
  handleSubmit,
  setFieldValue,
  loading,
  validateForm,
  hideClick
}) => {
  // const dispatch = useDispatch()

  const { activeTab, hideTab } = extra
  const [currentTab, setCurrentTab] = useState(activeTab || '绑定地址')

  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
      <StartFlex flexDirection="column" bg="#fff" padding="10px 16px 16px 16px">
        {!hideTab && (
          <TabContent
            currentTab={currentTab}
            disabled={activeTab === '验证地址'}
            onTabChange={setCurrentTab}
          />
        )}
        {currentTab === '绑定地址' && (
          <FormContent
            values={values}
            extra={extra}
            setCurrentTab={setCurrentTab}
            currentTab={currentTab}
            setFieldValue={setFieldValue}
            validateForm={validateForm}
            hideClick={hideClick}
          />
        )}
        {currentTab === '验证地址' && (
          <CodeCheckContent
            values={values}
            extra={extra}
            setCurrentTab={setCurrentTab}
            hideClick={hideClick}
          />
        )}
      </StartFlex>
    </Form>
  )
}

const UnBindingAddressModalContent = props => {
  const { extra } = props
  const { values } = extra
  const Com = withUnBindingAddress({
    initialValues: {
      ...(values ? values : { address: '' })
    },
    next: 'register',
    onSuccess: ({ data }) => {},
    onError: ({ error }) => {
      error && Toast.fail(error.message, 2)
    }
  })(AddressForm)
  return useMemo(() => {
    return <Com {...props} />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

export default UnBindingAddressModalContent

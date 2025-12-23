import React, { useMemo, useState, useEffect, useCallback } from 'react'
import {
  Flex,
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Button,
  Text,
  Img
} from 'components/El'
import styled from 'styled-components'
import { useDispatch } from 'react-redux'
import { Field, Form, ErrorMessage } from 'formik'
import { FadingCircle } from 'styled-spinkit'
import { useSelector } from 'react-redux'
import { navigate } from '@reach/router'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import withField from 'hoc/withField'
import withData from 'hoc/withData'
import { fetchEnvelopesConf, saveEnvelopesConf } from 'slices/envelope'
import withHashWithEnvelope from 'hoc/withHashWithEnvelope'
import { CustomRadio, CurrencySelect } from 'components/Custom'
import { ListLoading } from 'components/Loading'
import { modelDatas, wayDatas, timesDatas } from './EnumData'
import { SplitInputField } from 'components/FormField'
import Icon2 from 'components/IconFont2'
import { withEnvelopeSchema } from 'schema/cashier'
import DropdownSelect from 'components/DropdownSelect'
import { defaultTabList } from 'hoc/withTabs'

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

const ErrorText = styled.div`
  color: #ff3636;
  position: absolute;
  bottom: -14px;
  left: 0;
  font-size: 12px;
`

const Underline = styled(Text)`
  font-size: 12px;
  color: 'var(--active)';
  text-decoration: underline;
`

const TextField = withField(Fields)

const WithEnvelopeForm = ({
  loading,
  values,
  handleSubmit,
  setFieldValue,
  validateForm,
  errors,
  touched,
  onShare,
  isGoogle,
  setIsGoogle,
  renderTabs
}) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  /**
   * 红包来源（分享方式） 1 TG 2 H5
   * @param {number} type
   * @returns
   */
  const handleShare = async type => {
    if (loading) return
    try {
      // setFieldValue('recv_source', type)
      const validate = await validateForm()
      const errorsText = Object.values(validate).join(',')
      setFieldValue('recv_source', type)
      dispatch(
        saveEnvelopesConf({
          group: values.group || '',
          link: values.link || ''
        })
      )
      if (type === 2) {
        if (errorsText) {
          Toast.fail(errorsText, 2)
        } else {
          handleSubmit({ ...values, recv_source: type })
        }
      } else {
        if (errorsText) {
          Toast.fail(errorsText, 2)
        } else {
          handleSubmit({ ...values, recv_source: type })
        }
      }
    } catch (error) {}
  }

  const { links, agent_commission_fee_confs_map } = useSelector(
    state => state.agent
  )

  const formatDesc = useCallback(
    s => {
      if (!s) return ''
      return `${s.default ? '默认链接' : '普通链接'} 代理连接${s.id} 彩票赔率${
        s.lott_odds
      } ${s.rate ? `实时工资比列${s.rate * 100}%` : ''} ${
        s.cfc_id
          ? `日结工资比例${agent_commission_fee_confs_map?.[s.cfc_id]?.amount /
              10000}万-${(
              agent_commission_fee_confs_map?.[s.cfc_id]?.rate * 100
            )?.toFixed(2)}%`
          : ''
      }`
    },
    [agent_commission_fee_confs_map]
  )

  const _links = useMemo(
    () =>
      links.map((s, i) => ({
        ...s,
        urlLink: `${window.location.origin}/register?line=${s.key}`,
        desc: formatDesc(s)
      })),
    [links, formatDesc]
  )

  useEffect(() => {
    if (_links?.length > 0 && !values.link) {
      const d = _links[0]
      if (d && d.default) {
        setFieldValue('link', d.urlLink)
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [_links])

  return (
    <Form onSubmit={handleSubmit}>
      <BetweenFlex mt="13px">
        <StartFlex
          width="auto"
          pl="6px"
          borderLeft="3px solid #CE1C0D"
          height="14px"
          fontSize="14px"
          color="#575e71"
          fontWeight="600"
        >
          {t('红包配置')}
        </StartFlex>
        <Button
          width="auto"
          height="auto"
          color="active"
          fontSize="12px"
          onClick={() => {
            navigate('/user/envelope_record')
          }}
        >
          {t('我的红包记录')}
          <Icon2
            className="icon-right"
            color="active"
            style={{ fontSize: 10 }}
          />
        </Button>
      </BetweenFlex>

      <StartFlex
        bg="#fff"
        style={{
          boxShadow: '0 0 10px 1px #eaf0ff'
        }}
        borderRadius="8px"
        padding="16px 16px 10px 16px"
        flexDirection="column"
        mt="10px"
      >
        <CurrencySelect
          label="币种选择"
          selected={values.currency}
          onSelected={s => setFieldValue('currency', Number(s))}
        />
        <CustomRadio
          options={modelDatas}
          label="红包模式"
          selected={values.mode}
          onSelected={radio => setFieldValue('mode', radio.value)}
        />
        <Flex color="#333" fontSize="14px" mb="10px" mt="15px">
          {t('红包个数')}
        </Flex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="nums"
            component={TextField}
            placeholder={'请输入'}
            type="number"
          />
          <ErrorMessage component={ErrorText} name={'nums'} />
        </CenterFlex>
        <Flex color="#333" fontSize="14px" mb="10px" mt="15px">
          {values.mode === 1 ? t('单个红包金额') : t('总金额')}
        </Flex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="amount"
            component={TextField}
            placeholder={'请输入'}
            type="number"
          />
          <ErrorMessage component={ErrorText} name={'amount'} />
        </CenterFlex>
        <CustomRadio
          options={wayDatas}
          label="领取方式"
          span={1}
          selected={values.recv_method}
          onSelected={radio => setFieldValue('recv_method', radio.value)}
        />
        <CustomRadio
          options={timesDatas}
          label="是否消耗领取次数"
          selected={values.is_spent_times}
          onSelected={radio => setFieldValue('is_spent_times', radio.value)}
        />
        <Flex color="#333" fontSize="14px" mb="10px" mt="15px">
          {t('流水倍数')}
        </Flex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="flow"
            component={TextField}
            placeholder={'请输入1~100的流水倍数'}
            type="number"
          />
          <ErrorMessage component={ErrorText} name={'flow'} />
        </CenterFlex>
        <Flex color="#333" fontSize="14px" mb="10px" mt="15px">
          {t('未领取红包退回时间（填写0将不会自动退回红包）')}
        </Flex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="expired_nums"
            onKeyDown={event => {
              const invalidChars = ['-', '+', 'e', 'E', '.']
              if (invalidChars.includes(event.key)) {
                event.preventDefault()
              }
            }}
            component={TextField}
            placeholder={'请输入退回时间'}
            type="number"
            style={{
              padding: '0 40px 0 10px'
            }}
          />
          <ErrorMessage component={ErrorText} name={'expired_nums'} />
          <Text
            color="#333"
            fontSize="14px"
            style={{
              position: 'absolute',
              right: '10px',
              top: 0,
              lineHeight: '40px'
            }}
          >
            小时
          </Text>
        </CenterFlex>
        {/* <StartFlex color="#333" fontSize="14px" mb="10px" mt="15px">
          {t('红包群链接')}
          <Text color="#909fbb" fontSize="14px">
            （{t('选填')}）
          </Text>
        </StartFlex>
        <CenterFlex style={{ position: 'relative' }}>
          <Field
            name="group"
            component={TextField}
            placeholder={'请输入红包群链接'}
            type="text"
          />
          <ErrorMessage component={ErrorText} name={'group'} />
        </CenterFlex> */}
        <StartFlex color="#333" fontSize="14px" mb="10px" mt="15px">
          {t('跳转域名')}
        </StartFlex>
        <DropdownSelect
          marginBottom="15px"
          options={_links.map(s => s.urlLink)}
          selectedValue={values.link}
          setSelectedValue={value => setFieldValue('link', value)}
          name="跳转域名"
          placeholder="请选择跳转链接"
          selectedFormatter={urlLink => {
            // 选中显示框：显示简化的描述信息
            const item = _links.find(s => s.urlLink === urlLink)
            if (!item) return urlLink
            return `${urlLink}`
          }}
          labelFormatter={urlLink => {
            // 下拉列表：显示完整的多行信息
            const item = _links.find(s => s.urlLink === urlLink)
            if (!item) return urlLink
            return `${item.desc} ${urlLink}`
          }}
        />
        <BetweenFlex mt="10px">
          <Text>{t('资金密码')}</Text>
          <Text
            color="var(--active)"
            fontSize="12px"
            onClick={() => navigate('/user/reset_wp')}
            style={{ cursor: 'pointer' }}
          >
            {t('忘记密码')}?
          </Text>
        </BetweenFlex>
        <SplitInputField />
        {/* 验证标签页 */}
        {renderTabs({
          customStyle: {
            margin: '5px 0'
          }
        })}
        <BetweenFlex
          height="60px"
          bg="#fff"
          padding="10px 5px"
          style={{
            position: 'fixed',
            left: '50%',
            transform: 'translateX(-50%)',
            bottom: 0,
            maxWidth: 500,
            zIndex: 10
          }}
        >
          <Button
            mx="5px"
            type="button"
            onClick={() => navigate('/user/fund_details?tabIndex=Transfer')}
          >
            <CenterFlex bg={'#e1f1ff'} height="40px" borderRadius="8px">
              <Text fontSize="13px" color="active" ml="5px">
                {t('红包记录')}
              </Text>
            </CenterFlex>
          </Button>
          <Button
            mx="5px"
            color="white"
            fontSize="13px"
            fontWeight="bold"
            type="button"
            onClick={() => handleShare(2)}
          >
            <CenterFlex bg={'#24b3a2'} height="40px" borderRadius="8px">
              {loading && values?.recv_source === 2 ? (
                <>
                  <CenterFlex height="auto">
                    <CenterFlex width="18px" height="18px">
                      <FadingCircle size={16} color={'white'} />
                    </CenterFlex>
                    <Text fontSize="13px" color="white" ml="5px">
                      {t('生成中')}...
                    </Text>
                  </CenterFlex>
                </>
              ) : (
                <>
                  <Img
                    src={require('assets/agent/share.png')}
                    width="13px"
                    height="auto"
                  />
                  <Text fontSize="13px" color="white" ml="5px">
                    {t('分享网页')}
                  </Text>
                </>
              )}
            </CenterFlex>
          </Button>
          <Button
            mx="5px"
            color="white"
            fontSize="13px"
            fontWeight="bold"
            type="button"
            onClick={() => handleShare(1)}
          >
            <CenterFlex bg={'active'} height="40px" borderRadius="8px">
              {loading && values?.recv_source === 1 ? (
                <>
                  <CenterFlex height="auto">
                    <CenterFlex width="18px" height="18px">
                      <FadingCircle size={16} color={'white'} />
                    </CenterFlex>
                    <Text fontSize="13px" color="white" ml="5px">
                      {t('生成中')}...
                    </Text>
                  </CenterFlex>
                </>
              ) : (
                <>
                  <Img
                    src={require('assets/agent/share.png')}
                    width="13px"
                    height="auto"
                  />
                  <Text fontSize="13px" color="white" ml="5px">
                    {t('分享Telegram')}
                  </Text>
                </>
              )}
            </CenterFlex>
          </Button>
        </BetweenFlex>
      </StartFlex>
    </Form>
  )
}

const WithEnvelopeCom = props => {
  const { two_factor_auth, security_question } = useSelector(
    state => state.user
  )
  const [isGoogle, setIsGoogle] = useState(two_factor_auth?.enabled_google)
  const { currency } = useSelector(state => state.wallet)
  const { data } = useSelector(state => state.envelope)
  const { onShare } = props
  const extraValues = useMemo(() => {
    return isGoogle
      ? {
          google_code: ''
        }
      : {
          security_question,
          security_code: ''
        }
  }, [isGoogle, security_question])
  const Com = withHashWithEnvelope({
    initialValues: {
      nums: '', // 红包个数
      mode: '', // 红包模式
      currency: Number(currency), // 币种
      amount: '', // 总金额
      recv_method: '', // 领取方式
      is_spent_times: false, // 是否需要消耗领取红包的次数
      recv_source: 0,
      wp_password: '',
      flow: '1',
      expired_nums: 10,
      group: data?.group || '',
      link: data?.link || '',
      ...extraValues
    },
    tabList: defaultTabList,
    onSuccess: ({ values, resetForm }) => {
      onShare && onShare(values?.recv_source)
      resetForm && resetForm()
    },
    validationSchema: () => withEnvelopeSchema(isGoogle),
    isControlTab: true,
    onError: ({ error, props, setFieldError }) => {
      // console.log(props, 'props')
      if (error.code === 40040 && error.message) {
        // 红包数超额提示
        setFieldError('nums', error.message)
      } else if (error.code === 70001 && error.message) {
        // 余额不足提示
        const balanceDesc = error.message.split('余额: ')[1]
        if (balanceDesc) {
          setFieldError(
            'amount',
            <Text fontSize="12px">
              对不起，您的钱包账户余额为{balanceDesc}，前往
              <Underline onClick={() => navigate('/user/recharge')}>
                充值
              </Underline>
            </Text>
          )
        } else {
          error && Toast.fail(error.message, 2)
        }
      } else if (error.code === 40000 && error.message) {
        error && Toast.fail(error.message, 3)
        //  navigate('/user/promote?tabIndex=Links')
      } else {
        error && Toast.fail(error.message, 2)
      }
    }
  })(WithEnvelopeForm)
  return useMemo(() => {
    return <Com {...props} isGoogle={isGoogle} setIsGoogle={setIsGoogle} />
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [extraValues, isGoogle])
}

export default withData({
  action: fetchEnvelopesConf,
  Loading: ListLoading
})(WithEnvelopeCom)

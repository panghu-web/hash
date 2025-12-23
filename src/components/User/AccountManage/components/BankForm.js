import React, { useEffect } from 'react'
import styled from 'styled-components'
import { Form, Field } from 'formik'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import { FadingCircle } from 'styled-spinkit'
import { useSelector, useDispatch } from 'react-redux'
import withField from 'hoc/withField'
import { Flex, StartFlex, Text, CenterFlex, BetweenFlex, Button } from 'components/El'
import SecurityBoundVerifiedFormContent from 'components/ModalKitComponents/SecurityBoundVerifiedFormContent'
import Icon2 from 'components/IconFont2'
import BankIcon from 'components/BankIcon'
import { AccountTypeField } from './CommonForm'
import areaData from 'data/area.json'
import bankCardList from 'data/bankcard.json'
// import useParams from 'hooks/useParams'
import useSecurityForm from 'hooks/useSecurityForm'
import useBindRealName from 'hooks/useBindRealName'
import { formatName } from 'utils'
import { setShowModal } from 'slices/ui'
import { addCard, editCard } from 'slices/cards'

const TextInput = styled.input`
  outline: none;
  box-sizing: border-box;
  width: 100%;
  height: 40px;
  padding: 0 10px;
  background-color: #fff;
  color: #575e71;
  &::placeholder {
    color: #aab7cf;
    font-size: 14px;
  }
  border: 1px solid #e7ebf9;
  border-radius: 8px;
  &:focus {
    border-color: #5180f6;
  }
  &:disabled {
    background-color: #f6f9fe;
  }
`
const LabelText = styled(Text)`
  flex: 1;
  margin-bottom: 4px;
  font-size: 14px;
  color: #6476a0;
`
const PickerField = styled(BetweenFlex)`
  height: 40px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid #e7ebf9;
  background-color: #fff;
`
const EllipsisText = styled(Text)`
  flex: 1;
  font-size: 14px;
  color: ${(p)=> p.color};
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`
const UnitText = styled(CenterFlex)`
  width: auto;
  margin-left: 3px;
`
const NameText = styled(StartFlex)`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 40px;
  font-size: 14px;
  color: #909fbb;
  text-indent: 10px;
  border-radius: 8px;
  border: 1px solid #e7ebf9;
  background-color: #f6f9fe;
`

// 格式化区域数据
const formartterData = (data) =>
  Object.entries(data).map(([label, value]) => ({
    value: label,
    label,
    areaId: value.val,
    ...(value.items && value.items.length > 0
      ? { items: formartterData(value.items) }
      : {}),
  }))

const Input = withField(TextInput)

const PickerSelectorSearchItem = ({ item }) => {
  return (
    <StartFlex width="auto" height="auto">
      <BankIcon type={item.code} />
      <Text color="#5e5f6f" fontSize="14px" ml="3px">{item.label}</Text>
    </StartFlex>
  )
}

// 选择器项
const SelectorItem = (props) => {
  const { t } = useTranslation()
  const { type = '',label, value, placeholder, onClick } = props
  return(
     <Flex flexDirection="column" padding="0 0 10px 0">
      {label && <LabelText>{t(label)}</LabelText>}
      <CenterFlex
        position="relative"
        onClick={onClick}
      >
        <PickerField>
          <StartFlex width="auto" height="auto">
            {type === 'bank' && value && <BankIcon name={value} />}
            <EllipsisText color={value ? '#575e71' : '#aab7cf'}>{t(value || placeholder)}</EllipsisText>
          </StartFlex>
          <UnitText>
            <Icon2 className="icon-xl" color="#aab7cf" style={{ fontSize: 6}} />
          </UnitText>
        </PickerField>
      </CenterFlex>
    </Flex>
  )

}

const FormComponent = (props) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { handleOpenBindRealName } = useBindRealName()
  const { handleSubmit, loading, values, setFieldValue, onFormValuesChange } = props
  const { real_name: name } = useSelector((state) => state.user)
  const formartterBankList = bankCardList.map((item) => {
    return {
      ...item,
      label: item.name,
      value: item.name,
    }
  })
  const {
    real_name,
    province,
    city,
    account,
    open_bank,
    sub_bank,
    wp_password,
  } = values

  /**
   *  格式化数据 省份列表 options
   * @type {Array<{
   *  value: string, // 区域名称
   *  label: string, // 区域名称
   *  areaId: string, // 区域ID
   *  items?: Array} // 子区域
   */
  const provinceOptions = formartterData(areaData) || []

  /**
   *  格式化数据 市区列表 options
   * @type {Array<{
   *  value: string, // 区域名称
   *  label: string, // 区域名称
   *  areaId: string, // 区域ID
   *  items?: Array} // 子区域
   */
  const cityOptions = province
    ? formartterData(areaData[province].items) || []
    : []

  useEffect(() => { 
    onFormValuesChange && onFormValuesChange(values)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values])

  
  return (
    <Form onSubmit={handleSubmit} style={{ width: '100%' }}>
       <CenterFlex
          flexDirection="column"
        >
          <AccountTypeField label="账户类型" value={"银行卡"} type="bank" />
          {/* 姓名 */}
          <Flex flexDirection="column">
            <LabelText>{t('姓名')}</LabelText>
            <CenterFlex style={{ position: 'relative' }}>
              <Field
                disabled={name}
                name={'real_name'}
                placeholder={t('请输入姓名,仅支持"中文"“英语”和”.“')}
                component={Input}
                type="text"
                autoComplete="off"
                onBlur={() => {
                  if (!Boolean(name) && values.real_name) {
                    handleOpenBindRealName(values)
                  }
                }}
              />
              {Boolean(name) && (
                <NameText>{formatName(name)}</NameText>
              )}
            </CenterFlex>

          </Flex>
          {/* 银行卡号 */}
          <Flex flexDirection="column" padding="10px 0">
            <LabelText>{t('银行卡号')}</LabelText>
            <Field
              name={'account'}
              placeholder={t('请输入16-19位银行卡号')}
              component={Input}
              type="text"
              autoComplete="off"
            />
          </Flex>
          {/* 开户银行 */}
          <SelectorItem
            type="bank"
            label="开户银行"
            value={open_bank}
            placeholder="请选择开户银行"
            onClick={() => {
              dispatch(setShowModal({
                type: 'PickerSelectorSearch',
                extra: {
                  title: '开户银行',
                  value: open_bank,
                  options: formartterBankList,
                  renderItem: (item) => <PickerSelectorSearchItem item={item} />,
                  onSeleted: (i) => {
                    setFieldValue('open_bank', i.label)
                    setFieldValue('open_bank_code', i.code)
                  }
                }
              }))
            }}
          />
          {/* 开户省份 */}
          <SelectorItem
            label="开户省份"
            value={province}
            placeholder="请选择开户省份"
            onClick={() => {
              dispatch(setShowModal({
                type: 'PickerSelectorSearch',
                extra: {
                  title: '开户省份',
                  value: province,
                  options: provinceOptions,
                  onSeleted: (i) => {
                    setFieldValue('province', i.label)
                  }
                }
              }))
            }}
          />
          {/* 开户市县 */}
          <SelectorItem
            label="开户城市"
            value={city}
            placeholder="请选择开户城市"
            onClick={() => {
              dispatch(setShowModal({
                type: 'PickerSelectorSearch',
                extra: {
                  title: '开户城市',
                  value: city,
                  options: cityOptions,
                  onSeleted: (i) => {
                    setFieldValue('city', i.label)
                  }
                }
              }))
            }}
          />

          {/* 支行名称 */}
          <Flex flexDirection="column">
            <LabelText>{t('支行名称')}</LabelText>
            <Field
              name={'sub_bank'}
              placeholder={t('请输入支行名称')}
              component={Input}
              type="text"
              autoComplete="off"
            />
          </Flex>

          {/* 安全验证 */}
           <Flex flexDirection="column" padding="10px 0">
             <SecurityBoundVerifiedFormContent {...props} />
           </Flex>
         

          <Button
            fontSize="14px"
            height="34px"
            width="100%"
            color="#fff"
            borderRadius="6px"
            bg={
              real_name &&
              province &&
              city &&
              account &&
              open_bank &&
              sub_bank &&
              wp_password
                ? '#5180f6'
                : '#c5cee0'
            } // 默认和禁用的背景色
            disabled={
              loading &&
              real_name &&
              province &&
              city &&
              account &&
              open_bank &&
              sub_bank &&
              wp_password
            }
          >
            {loading ? (
              <>
                <CenterFlex width="18px" height="18px">
                  <FadingCircle size={16} color="#fff" />
                </CenterFlex>
                <Text fontSize="14px" color="#fff" ml="5px">
                  {t('提交中')}...
                </Text>
              </>
            ) : (
              <Text fontSize="14px" color="#fff">
                {t('确定')}
              </Text>
            )}
          </Button>
      </CenterFlex>
    </Form>
  )
}

export default (props) => {
 const { onSuccess, item, accountItem } = props
 const { real_name = '' } = useSelector(state => state.user)
  const isUpdate = Boolean(accountItem?.id)
  const describeText = isUpdate ? '修改' : '绑定'
  const initialValues = {
      real_name,
      province: accountItem?.province || '',
      city: accountItem?.city || '',
      account: accountItem?.account || '',
      open_bank: accountItem?.open_bank || '',
      sub_bank: accountItem?.sub_bank || '',
      open_bank_code: accountItem?.open_bank_code || '',
      wp_password: '',
      type: 'bank',
    }
    if (accountItem?.id) {
      initialValues.card_id = accountItem?.id
    }
    return useSecurityForm({
      ...props,
      initialValues: initialValues,
      action: isUpdate ? editCard : addCard,
      WrappedForm: FormComponent,
      onSuccess: ({ props, values }) => {
        Toast.success(`${describeText}银行卡成功`)
        onSuccess && onSuccess(item.name)
      },
      onError: ({ error }) => {
        Toast.fail(error?.message || '绑定失败')
      }
    })
}

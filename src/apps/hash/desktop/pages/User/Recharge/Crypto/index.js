import React, { useCallback, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { QRCodeSVG } from 'qrcode.react'
import { toPng } from 'html-to-image'
import { useTranslation } from 'react-i18next'
import useService from 'hooks/useService'
import { copyTextToClipboard, downloadImage } from 'utils'
import { fetchRechargeAddress, setTransferAmount } from 'slices/recharge'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Img,
  Text,
  ColumnFlex,
  Grid,
  Button
} from 'components/El'
import MessageModel from 'components/MessageModel'
import { setVisible, setShowModal } from 'slices/ui'
import { navigate } from '@reach/router'
import withForm from 'hoc/withForm'
import { Form } from 'formik'
import FormField from 'components/FormField'
import CurrencyIcon from 'components/CurrencyIcon'
import { CURRENCY_All_UNIT } from 'enum'

const AddressBookTip = ({ hideClick }) => {
  const { t } = useTranslation()
  const { address = '' } = useSelector(state => state.recharge)
  return (
    <CenterFlex flexDirection="column" padding="20px">
      <Text color="#575e71" fontSize="14px" lineHeight="20px">
        {t('已为您复制充值地址')}：{address}，
        <Text color="active" fontSize="14px" lineHeight="20px">
          {t('将地址加入您钱包的地址簿，脱机存款更便捷')}。
        </Text>
      </Text>
      <BetweenFlex height="40px" mt="20px">
        <CenterFlex
          width="48%"
          borderRadius="6px"
          bg="#e1f1ff"
          color="active"
          fontSize="14px"
          onClick={hideClick}
        >
          {t('以后再说')}
        </CenterFlex>
        <CenterFlex
          width="48%"
          borderRadius="6px"
          bg="active"
          color="#fff"
          fontSize="14px"
          onClick={() => {
            hideClick()
            navigate('/help/add_address_book')
          }}
        >
          {t('查看添加教程')}
        </CenterFlex>
      </BetweenFlex>
    </CenterFlex>
  )
}
const AddressBookTipModel = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { visible, type } = useSelector(state => state.ui)
  return (
    <MessageModel
      mask={visible && type === 'AddressBookTip'}
      model={visible && type === 'AddressBookTip'}
      title={t('温馨提示')}
      buttonShow={false}
      Contents={AddressBookTip}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        background: '#fff'
      }}
    />
  )
}
const FormView = ({ onSubmit, style, errors, ...props }) => {
  const dispatch = useDispatch()
  const { setFieldValue, values, isActived } = props
  const { transfer_amount } = values
  const { t } = useTranslation()
  const { currency } = useSelector(state => state.wallet)
  return (
    <Form
      style={{
        width: '100%'
      }}
      onSubmit={e => {
        e.preventDefault()
        dispatch(setTransferAmount(values.transfer_amount))

        dispatch(
          setShowModal({
            type: 'Message',
            extra: {
              title: `温馨提示`,
              maxWidth: '460px',
              Custom: (
                <CenterFlex padding="5px 0">
                  <Text>{t('转账成功后,请耐心等待到账!')}</Text>
                </CenterFlex>
              ),
              onConfirm: a => {},
              confirmText: t('我知道了')
            }
          })
        )
      }}
    >
      <ColumnFlex
        style={{
          gap: '10px',
          alignItems: 'flex-start'
        }}
      >
        <Text fontSize="14px" color="#575e71" fontWeight="600">
          {t('支付金额')}
        </Text>
        <FormField
          label={t('支付金额')}
          placeholder={t('请输入金额')}
          min={1}
          max={200000}
          name="transfer_amount"
          type="number"
          errors={errors}
          style={{
            background: '#f6f9fe'
          }}
          suffix="custom"
          suffixText={
            <CenterFlex width="auto">
              <CurrencyIcon />
              <Text color="#575e71" fontSize="14px" ml="5px">
                {CURRENCY_All_UNIT[currency]}
              </Text>
            </CenterFlex>
          }
        />
        <Grid
          style={{
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: '8px'
          }}
        >
          {[
            10,
            20,
            50,
            100,
            200,
            500,
            1000,
            2000,
            5000,
            10000,
            20000,
            50000
          ].map((item, index) => {
            const active = Number(transfer_amount) === item
            return (
              <CenterFlex
                bg={active ? 'active' : '#e7ebf9'}
                style={{
                  cursor: 'pointer'
                }}
                padding="10px 5px"
                borderRadius="8px"
                onClick={() => {
                  setFieldValue('transfer_amount', item)
                }}
              >
                <Text
                  color={active ? '#fff' : '#575e71'}
                  fontSize="12px"
                  fontWeight="600"
                >
                  {item}
                </Text>
              </CenterFlex>
            )
          })}
        </Grid>
        <Button
          disabled={!isActived}
          type="submit"
          bg={isActived ? 'active' : '#c5cee0'}
          width="100%"
          style={{
            minHeight: '40px'
          }}
        >
          <Text color="#fff" fontSize="14px" fontWeight="600">
            {t('确定')}
          </Text>
        </Button>
      </ColumnFlex>
    </Form>
  )
}
const Com = withForm({
  initialValues: {
    transfer_amount: ''
  }
})(FormView)
export default () => {
  const { t } = useTranslation()
  const ref = useRef()
  const { address = '', transferAmount = 0 } = useSelector(
    state => state.recharge
  )
  const { handleOpenServiceModel } = useService()
  const dispatch = useDispatch()
  const f = useCallback(() => {
    dispatch(fetchRechargeAddress()).catch(error => {
      error && Toast.fail(error.message, 2)
    })
  }, [dispatch])
  useEffect(f, [])

  // 拼接充值地址和金额
  const addressValue = `${address}?amount=${transferAmount || ''}`

  return (
    <ColumnFlex alignItems="around">
      <Grid
        height="100%"
        style={{
          gridTemplateColumns: '2fr 1fr',
          gap: '8px',
          background: '#fff',
          width: '100%',
          padding: '0 10%',
          justifyContent: 'flex-start'
        }}
      >
        <ColumnFlex
          alignItems="flex-start"
          style={{
            gap: '10px'
          }}
        >
          <StartFlex
            color="#24b3a2"
            fontSize="12px"
            lineHeight="20px"
            height="20px"
            mt="15px"
          >
            {t('您的USDT(波场TRC20)、TRX充值地址，充值完成自动到账')}
          </StartFlex>
          <StartFlex
            height="38px"
            borderRadius="8px"
            bg="#f6f9fe"
            border="1px solid #e7ebf9"
            padding="0 10px"
            mt="5px"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              copyTextToClipboard(address)
              dispatch(
                setShowModal({
                  type: 'AddressBookTip'
                })
              )
            }}
          >
            <Text fontSize="12px" color="#6476a0">
              {address}
            </Text>
            <Img
              src={require('assets/agent/copy.png')}
              width="12px"
              height="auto"
            />
          </StartFlex>
          <StartFlex
            height="36px"
            onClick={() => {
              navigate('/help/add_address_book')
            }}
          >
            <Text fontSize="12px" color="#575e71">
              {t('如何添加到钱包地址簿')}?
            </Text>
            <Text fontSize="12px" color="active">
              {t('查看教程')}
            </Text>
          </StartFlex>
          <Com />
        </ColumnFlex>

        <ColumnFlex
          bg="#f6f9fe"
          borderRadius="8px"
          padding="20px"
          width="auto"
          style={{
            gap: '10px'
          }}
          ref={ref}
        >
          <CenterFlex borderRadius="8px" padding="10px">
            {addressValue && <QRCodeSVG value={addressValue} size={240} />}
          </CenterFlex>

          <Grid
            style={{
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px'
            }}
          >
            <CenterFlex
              bg="#e1f1ff"
              borderRadius="8px"
              style={{
                minHeight: '36px'
              }}
              onClick={() => {
                navigate('/help/recharge')
              }}
            >
              <Img
                src={require('assets/icons/ckjc.png')}
                width="12px"
                height="auto"
              />
              <Text color="#6476a0" fontSize="12px" ml="5px">
                {t('充值教程')}
              </Text>
            </CenterFlex>
            <CenterFlex
              bg="#e1f1ff"
              borderRadius="8px"
              style={{
                minHeight: '36px'
              }}
              onClick={() => {
                toPng(ref.current, {
                  quality: 1,
                  pixelRatio: 1
                })
                  .then(dataUrl => {
                    downloadImage(dataUrl, '充值地址二维码.png')
                    Toast.success('保存成功', 1.5)
                  })
                  .catch(console.warn)
              }}
            >
              <Img
                src={require('assets/icons/save.png')}
                width="12px"
                height="auto"
              />
              <Text color="active" fontSize="12px" ml="5px">
                {t('保存二维码')}
              </Text>
            </CenterFlex>
          </Grid>
        </ColumnFlex>
      </Grid>
      <ColumnFlex
        padding="10px"
        style={{
          gap: '10px'
        }}
      >
        <CenterFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <Img
            src={require('assets/icons/tip.png')}
            width="14px"
            height="auto"
            mr="5px"
          />
          <Text color="#575e71" fontSize="12px" lineHeight="18px">
            {t('此地址只接受')}
            <Text color="active" fontSize="12px" lineHeight="18px">
              USDT({t('波场')}TRC-20)、TRX
            </Text>
            {t(
              '协议充值任意金额，其他货币或协议充值不能到账，会造成资金损失并不追回'
            )}
            。
          </Text>
        </CenterFlex>
        <CenterFlex
          width="auto"
          height="20px"
          onClick={() => handleOpenServiceModel()}
        >
          <Text color="#575e71" fontSize="12px">
            {t('如需帮助，请')}
          </Text>
          <Text color="active" fontSize="12px">
            {t('联系客服')}
          </Text>
        </CenterFlex>
      </ColumnFlex>
      <AddressBookTipModel />
    </ColumnFlex>
  )
}

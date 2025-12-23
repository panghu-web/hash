import React, { useMemo } from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Button, CenterFlex } from 'components/El'
import { FadingCircle } from 'styled-spinkit'
import { useFormikContext } from 'formik'
import { navigate } from '@reach/router'
import { useEnergyRentalContext } from '../contexts/EnergyRentalContext'
import { useSelector } from 'react-redux'

const Text = styled.span`
  color: ${p => (p.active ? '#4080ff' : '#aab7cf')};
  font-size: 12px;
  margin-top: 4px;
`

/**
 * @description 表单底部 提交 打开客服弹框
 * @param {Function} onSubmit 提交回调
 * @param {Boolean} loading 提交状态
 * @param {Boolean} isActived 是否激活状态
 * @returns {React.ReactNode}
 */
const FormFooter = ({
  onSubmit,
  isActived: customIsActived,
  loading: customLoading
}) => {
  const { isAuthenticated } = useSelector(state => state.user)
  const { isSubmitting, values = {} } = useFormikContext()
  const formValues = useEnergyRentalContext()
  const { type = 'balance' } = formValues
  const { currency } = values || {}
  const {
    loading: energyLoading,
    addressStatus = {},
    remain = {}
  } = useSelector(state => state.energy)
  // 当表单值存在 energy属性时 说明买的是 能量 当表单值存在 bandwidthQuantity属性时 说明买的是 带宽
  // 当前是否有余量进行购买
  const isHasRemain = useMemo(() => {
    // 能量余量够买 能量需要额外计算笔数的能量 1笔 65000
    if (
      Object.keys(values).includes('energy') && values?.buy_type === 0
        ? remain?.energy <= Math.floor(values?.pens * 65000)
        : remain?.energy <= values?.energy
    ) {
      return {
        text: '能量余量不足',
        value: false
      }
    }
    // 带宽余量够买
    if (
      Object.keys(values).includes('bandwidthQuantity') &&
      remain?.bandwidth <= values?.bandwidthQuantity
    ) {
      return {
        text: '带宽余量不足',
        value: false
      }
    }
    return {
      text: '确认',
      value: true
    }
  }, [values, remain])
  const { active_address = [], inactive_address = [], invalid_address = [] } =
    addressStatus || {}
  // 当前是否存在不支持的地址 不支持的地址包括：无效地址、未激活地址
  const isInvalidAddress = useMemo(() => {
    return {
      text:
        active_address.length > 0
          ? `确认`
          : inactive_address.length > 0
          ? `地址未激活`
          : invalid_address.length > 0
          ? `地址无效`
          : '确认',
      value:
        active_address.length > 0
          ? true
          : inactive_address.length > 0
          ? false
          : invalid_address.length > 0
          ? false
          : true
    }
  }, [active_address.length, inactive_address.length, invalid_address.length])
  const isActived =
    customIsActived &&
    ['0', '1', '3'].includes(currency) &&
    (type === 'balance' ? isInvalidAddress.value : true)
  const loading =
    (customLoading !== undefined ? customLoading : isSubmitting) ||
    energyLoading
  const { t } = useTranslation()
  return isAuthenticated ? (
    <CenterFlex
      bg="#fff"
      height="60px"
      borderRadius="8px"
      padding="10px"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        boxShadow: '0 0 12px 0 #cfdff0',
        gap: '10px'
      }}
    >
      <Button
        color="active"
        width="100%"
        height="100%"
        fontSize="14px"
        fontWeight="bold"
        type="button"
        onClick={() => navigate('/energy_rental_records')}
        bg="#E1F1FF"
      >
        <CenterFlex fontSize="14px" color="active" active={true}>
          {t('购买记录')}
        </CenterFlex>
      </Button>
      {type !== 'transfer' && (
        <Button
          color="white"
          width="100%"
          height="100%"
          fontSize="14px"
          fontWeight="bold"
          type="submit"
          onClick={onSubmit}
          disabled={!isActived || !isHasRemain.value}
          bg={!isActived ? '#C5CEE0' : 'active'}
        >
          {loading ? (
            <>
              <CenterFlex height="auto">
                <CenterFlex width="18px" height="18px">
                  <FadingCircle size={16} color={'white'} />
                </CenterFlex>
                <Text fontSize="14px" color="white" ml="5px">
                  {t('确认中')}...
                </Text>
              </CenterFlex>
            </>
          ) : (
            <CenterFlex
              style={{
                fontSize: '14px',
                color: 'white'
              }}
            >
              {isHasRemain.value
                ? type === 'balance'
                  ? t(isInvalidAddress.text)
                  : t('确认')
                : t(isHasRemain.text)}
            </CenterFlex>
          )}
        </Button>
      )}
    </CenterFlex>
  ) : null
}
/**
 * @description 表单底部 提交 打开客服弹框
 * @param {Function} onSubmit 提交回调
 * @param {Boolean} loading 提交状态
 * @returns {React.ReactNode}
 */
const FormConfirmFooter = ({ onSubmit, isActived }) => {
  const { isSubmitting } = useFormikContext()
  const loading = isSubmitting
  const { t } = useTranslation()
  const { isAuthenticated } = useSelector(state => state.user)
  return isAuthenticated ? (
    <CenterFlex
      bg="#fff"
      height="60px"
      borderRadius="8px"
      padding="10px"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        width: '100%',
        boxShadow: '0 0 12px 0 #cfdff0',
        gap: '10px'
      }}
    >
      <Button
        color="active"
        width="100%"
        height="100%"
        fontSize="14px"
        fontWeight="bold"
        type="button"
        onClick={() => navigate(-1)}
        bg="#E1F1FF"
      >
        <CenterFlex fontSize="14px" color="active" active={true}>
          {t('取消')}
        </CenterFlex>
      </Button>
      <Button
        color="white"
        width="100%"
        height="100%"
        fontSize="14px"
        fontWeight="bold"
        type="submit"
        onClick={onSubmit}
        disabled={!isActived}
        bg={!isActived ? '#C5CEE0' : 'active'}
      >
        {loading ? (
          <>
            <CenterFlex height="auto">
              <CenterFlex width="18px" height="18px">
                <FadingCircle size={16} color={'white'} />
              </CenterFlex>
              <Text fontSize="14px" color="white" ml="5px">
                {t('确认中')}...
              </Text>
            </CenterFlex>
          </>
        ) : (
          <CenterFlex
            style={{
              fontSize: '14px',
              color: 'white'
            }}
          >
            {t('确认')}
          </CenterFlex>
        )}
      </Button>
    </CenterFlex>
  ) : null
}

export { FormFooter, FormConfirmFooter }

import React from 'react'

import { CenterFlex, Button, Text, ColumnFlex } from 'components/El'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import useService from 'hooks/useService'
import { FadingCircle } from 'styled-spinkit'
/**
 * @description 表单底部 提交 打开客服弹框
 * @param {Function} onSubmit 提交回调
 * @param {Boolean} loading 提交状态
 * @returns {React.ReactNode}
 */
const FormFooter = ({ onSubmit, isActived, securityLoading }) => {
  const { loading: userLoading } = useSelector(state => state.user)
  const loading = securityLoading || userLoading
  const { t } = useTranslation()
  const { handleOpenServiceModel } = useService()
  return (
    <ColumnFlex bg="#fff" height="120px" borderRadius="8px" padding="10px">
      <Button
        color="white"
        width="100%"
        height="100%"
        fontSize="14px"
        fontWeight="bold"
        type="submit"
        onClick={() => {}}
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
      <CenterFlex height="120px">
        <CenterFlex
          width="auto"
          height="auto"
          onClick={() => handleOpenServiceModel()}
        >
          <Text color="#575e71" fontSize="12px">
            {t('如需帮助，请')}
          </Text>
          <Text
            style={{
              cursor: 'pointer'
            }}
            color="active"
            fontSize="12px"
          >
            {t('联系客服')}
          </Text>
        </CenterFlex>
      </CenterFlex>
    </ColumnFlex>
  )
}

export default FormFooter

import React from 'react'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import useService from 'hooks/useService'
import { Button, CenterFlex } from './El'
import { FadingCircle } from 'styled-spinkit'

const Text = styled.span`
  color: ${p => (p.active ? '#4080ff' : '#aab7cf')};
  font-size: 12px;
  margin-top: 4px;
`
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
    <CenterFlex
      bg="#fff"
      height="60px"
      borderRadius="8px"
      padding="10px"
      style={{
        position: 'fixed',
        bottom: 0,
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
        onClick={handleOpenServiceModel}
        bg="#E1F1FF"
      >
        <CenterFlex fontSize="14px" color="active" active={true}>
          {t('联系客服')}
        </CenterFlex>
      </Button>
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
    </CenterFlex>
  )
}

export { FormFooter }

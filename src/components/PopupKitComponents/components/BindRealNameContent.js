import React, { useCallback } from 'react'
// import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, BetweenFlex, Text } from 'components/El'
import { setRealName } from 'slices/user'

// 绑定真实姓名提醒
const BindRealNameContent = ({ hideClick, extra }) => {
  const dispatch = useDispatch()
  const { t } = useTranslation()
  const { values = {}, onComfirm } = extra

  const handleComfirm = useCallback(async() => { 
     try {
      const res = await dispatch(setRealName(values))
      if(res) {
        Toast.success('实名保存成功')
        onComfirm && onComfirm({values})
        hideClick && hideClick()

      }
    } catch (error) {
      Toast.fail(error.message || '保存失败')
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, values]) 
  return (
    <StartFlex flexDirection="column" bg="#fff" padding="10px 12px">
      <CenterFlex height="auto">
        <Text color="#575e71" fontSize="14px" lineHeight="22px">
          {t('您填写的姓名')}
          <Text color="#fe3636" fontSize="14px" lineHeight="22px">
            &nbsp;{t(values.real_name)}&nbsp;
          </Text>
          {t('将作为正式使用信息，')}
          <Text color="#fe3636" fontSize="14px" lineHeight="22px">
            {t('提交后将无法修改，请谨慎填写')}
          </Text>
          {t('，确认无误后再提交。')}
        </Text>
        
      </CenterFlex>
      <BetweenFlex height="40px" mt="15px">
        <CenterFlex
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          width="48%"
          onClick={() => hideClick && hideClick()}
        >
          {t('取消')}
        </CenterFlex>
        <CenterFlex
          color="#fff"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          width="48%"
          onClick={() => handleComfirm()}
        >
          {t('确定')}
        </CenterFlex>
      </BetweenFlex>
    </StartFlex>
  )
}

export default BindRealNameContent

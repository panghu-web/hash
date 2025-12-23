import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import { Modal, Icon } from 'antd-mobile'
import { CenterFlex, Text } from 'components/El'

const ModalLayout = styled(Modal)`
  width: 360px !important;
  .am-modal-content {
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;
  }
`
const Content = styled.div`
  width: 100%;
  max-height: 80vh;
  overflow-x: auto;
  overflow-y: auto;
`
const AntdModal = ({ visible, title = '标题', children = null, onClose }) => {
  const { t } = useTranslation()
  return (
    <ModalLayout
      transparent
      visible={visible}
      onClose={onClose}
      // animationType="slide-up"
      animationType="slide-down"
    >
      <CenterFlex
        onClick={onClose}
        flexDirection="column"
        height="40px"
        bg="#f6f9fe"
        style={{ position: 'relative' }}
      >
        <Text color="#575e71" fontSize="14px" fontWeight="600">
          {t(title)}
        </Text>
        <Icon
          type={'cross'}
          color="#324558"
          style={{ position: 'absolute', right: 15, top: 10 }}
        />
      </CenterFlex>
      <Content>{children}</Content>
    </ModalLayout>
  )
}

export default AntdModal

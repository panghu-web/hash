import React from 'react'
import styled from 'styled-components'
import { Toast } from 'antd-mobile'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Button, Text, Img } from 'components/El'
import { copyTextToClipboard } from 'utils'
import AntdModal from '../../../../components/model/Modal'
import IconFont from 'components/IconFont'

const failImg = require('assets/icons/fail.png')

const Ellipsis = styled(Text)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`

const BackupModal = ({ visible, onClose, onNext }) => {
  const { t } = useTranslation()
  const { qrData } = useSelector(state => state.security)
  return (
    <AntdModal title="保存备份密钥" visible={visible} onClose={onClose}>
      <CenterFlex flexDirection="column" height="auto">
        <Img src={failImg} width="64px" height="64px" mt="10px" />
        <Text
          color="#575e71"
          fontSize="14px"
          lineHeight="22px"
          mx="16px"
          my="10px"
        >
          {t(
            '如果您不幸丢失手机，您可以通过此密钥充值您谷歌验证器应用。请妥善保存密钥，并不要分享给其他人。'
          )}
        </Text>
        <CenterFlex
          flexDirection="column"
          height="auto"
          padding="0 16px"
          my="12px"
        >
          <CenterFlex
            height="auto"
            padding="13px 10px"
            bg="#f6f9fe"
            borderRadius="8px"
            overflow="hidden"
          >
            <Ellipsis fontSize="14px" maxWidth="85%">
              {qrData.secret_key}
            </Ellipsis>
            <IconFont
              className={'icon-copy1'}
              color="#324558"
              style={{ fontSize: '12px', marginLeft: '8px' }}
              onClick={() => {
                copyTextToClipboard(qrData.secret_key)
                Toast.success(t('复制成功'), 5)
              }}
            />
          </CenterFlex>
        </CenterFlex>
        <CenterFlex height="auto" px="16px" mb="10px">
          <Button
            type="button"
            height="40px"
            color="white"
            fontSize="14px"
            fontWeight="bold"
            borderRadius="8px"
            bg="active"
            onClick={onNext}
          >
            {t('下一步')}
          </Button>
        </CenterFlex>
      </CenterFlex>
    </AntdModal>
  )
}

export default BackupModal

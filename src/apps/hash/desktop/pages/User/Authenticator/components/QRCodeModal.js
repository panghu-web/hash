import React from 'react'
import { Toast } from 'antd-mobile'
import { QRCodeSVG } from 'qrcode.react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { CenterFlex, Text } from 'components/El'
import { copyTextToClipboard } from 'utils'
import AntdModal from '../../../../components/model/Modal'
import IconFont from 'components/IconFont'

const QRCodeModal = ({ visible, onClose }) => {
  const { t } = useTranslation()
  const { qrData } = useSelector(state => state.security)
  return (
    <AntdModal title="谷歌密钥二维码" visible={visible} onClose={onClose}>
      <CenterFlex flexDirection="column" height="auto">
        <Text color="#ff3636" fontSize="12px" my="10px">
          请勿泄露此谷歌密钥，以免增加账号安全风险。
        </Text>
        <CenterFlex height="182px" width="182px" bg="white">
          <QRCodeSVG value={qrData.otpauth_url} size={182} />
        </CenterFlex>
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
            <Text fontSize="14px">{qrData.secret_key || ''}</Text>
            <IconFont
              className={'icon-copy1'}
              color="#324558"
              style={{ fontSize: '12px', marginLeft: 8 }}
              onClick={() => {
                copyTextToClipboard(qrData.secret_key)
                Toast.success(t('复制成功'), 5)
              }}
            />
          </CenterFlex>
        </CenterFlex>
      </CenterFlex>
    </AntdModal>
  )
}

export default QRCodeModal

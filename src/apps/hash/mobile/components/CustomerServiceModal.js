import React from 'react'
import styled from 'styled-components'
import { useTranslation } from 'react-i18next'
import FillImg from './Img'
import { CommonSpan } from './Text.js'
import CenterFlex from './Flex'
import MessageModel from './model/MessageModel'
import withServer from 'hoc/withServer'
import { useSelector } from 'react-redux'

const Img = {
  tg: require('../assets/img/home/about/tg.png'),
  kf: require('../assets/img/home/about/kf.jpg')
}

const ServiceModalButtonInner = styled(CenterFlex)`
  justify-content: center;
  margin: 10px 10px;
`

const ServiceModalButtonInnerButton = styled(CenterFlex)`
  background-color: #ebf1fb;
  width: 80px;
  padding: 10px 0px;
  border-radius: 10%;
  margin: 0px 10px;
`

const ServiceModalButtonInnerButtonWithServer = withServer(
  ServiceModalButtonInnerButton
)

const TgServer = withServer(ServiceModalButtonInnerButton)

const CustomerServiceModal = ({ open, setOpen }) => {
  const { t } = useTranslation()
  const { telegram_kf } = useSelector(state => state.hash.kf)
  const Contents = () => {
    return (
      <ServiceModalButtonInner>
        <TgServer flexDirection="column" k="telegram_kf">
          <FillImg
            src={Img.tg}
            style={{ width: '50px', height: '50px', borderRadius: '50%' }}
          />
          <CommonSpan color="#333" fontSize="12px" mt="5px">
            {t('纸飞机客服')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" mt="5px">
            {telegram_kf.replace('https://t.me/', '@')}
          </CommonSpan>
        </TgServer>
        <ServiceModalButtonInnerButtonWithServer flexDirection="column">
          <FillImg
            src={Img.kf}
            style={{ width: '50px', height: '50px', borderRadius: '50%' }}
          />
          <CommonSpan color="#333" fontSize="12px" mt="5px">
            {t('7x24小时')}
          </CommonSpan>
          <CommonSpan color="active" fontSize="12px" mt="5px">
            {t('在线客服')}
          </CommonSpan>
        </ServiceModalButtonInnerButtonWithServer>
      </ServiceModalButtonInner>
    )
  }
  return (
    <MessageModel
      ConfirmModel={() => setOpen(false)}
      mask={open}
      title="客服联系方式"
      Contents={Contents}
      buttonShow={false}
      hideMaskClick={() => setOpen(false)}
      hideClick={() => setOpen(false)}
      style={{
        width: '80%',
        height: 'auto',
        background: '#fff',
        paddingBottom: '20px'
      }}
    />
  )
}

export default CustomerServiceModal

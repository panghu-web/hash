import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import withServer from 'hoc/withServer'
import { setVisible, setShowModal } from 'slices/ui'
import { checkJob, joinCollectCommissionJob, setBetAddress } from 'slices/discount'
import MessageModel, {
  MessageModelBottom
} from '../../components/model/MessageModel'
import { CommonSpan } from '../../components/Text'
import CenterFlex, { BetweenFlex, StartFlex } from '../../components/Flex'
import FillImg from '../../components/Img'
import { BetAddress } from './index'
import { genGetImageByKeyAndLang } from 'utils'
import useStartBehavior from 'hooks/useStartBehavior'

const ZH_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity15-content.jpg')
}

const EN_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity15-content.jpg')
}

const IMAGES = {
  zh: ZH_IMAGES,
  hk: ZH_IMAGES,
  en: EN_IMAGES
}

const getImageByKeyAndLang = genGetImageByKeyAndLang(IMAGES, ZH_IMAGES)

const Server = withServer(CenterFlex)

//领取手续费活动参与方式选择
const JoinCollectCommissionJob = ({ hideClick, current }) => {
  const { t } = useTranslation()
  const { id } = current
  const dispatch = useDispatch()
  const { loading, check_state, betAddress } = useSelector(state => state.discount)
  const { isAuthenticated } = useSelector(state => state.user)
  const handleSubmit = (id, apply_type, betAddress) => {
    dispatch(joinCollectCommissionJob(id, apply_type, betAddress))
      .then(res => {
        Toast.success(t('申请优惠提交成功'), 2)
      })
      .catch(error => {
        dispatch(setShowModal({ type: 'ErrorTips', extra: { errorText: error.message || '提交失败'} }))
      })
  }
  return (
    <CenterFlex flexDirection="column" padding="0 10px">
      <StartFlex
        padding="5px 0"
        mt="10px"
        flexDirection="column"
        style={{ alignItems: 'flex-start' }}
      >
        {check_state.ENERGY && check_state.ENERGY?.stake_times > 0 && (
          <>
            <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
              当前USDT投注次数{check_state.u_times}次，符合领取：
            </CommonSpan>
            <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
              72小时内每24小时活动赠送的{check_state.ENERGY?.stake_times}
              次USDT投注手续费{' '}
            </CommonSpan>
          </>
        )}
        {check_state.BANDWIDTH && check_state.BANDWIDTH?.stake_times > 0 && (
          <>
            <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
              当前TRX投注次数{check_state.t_times}次，符合领取：
            </CommonSpan>
            <CommonSpan color="#333" fontSize="12px" lineHeight="20px">
              72小时内每24小时活动赠送的{check_state.BANDWIDTH?.stake_times}
              次TRX投注手续费{' '}
            </CommonSpan>
          </>
        )}
      </StartFlex>

      {check_state.ENERGY?.stake_times > 0 && (
        <CenterFlex
          height="40px"
          bg="active"
          borderRadius="8px"
          fontSize="14px"
          color="white"
          onClick={() => {
            handleSubmit(id, 'ENERGY', isAuthenticated ? undefined : betAddress)
          }}
        >
          {loading ? t('请求中...') : t('领取U手续费')}
        </CenterFlex>
      )}
      {check_state.BANDWIDTH?.stake_times > 0 && (
        <CenterFlex
          height="40px"
          bg="active"
          borderRadius="8px"
          fontSize="14px"
          color="white"
          mt="10px"
          onClick={() => {
            handleSubmit(
              id,
              'BANDWIDTH',
              isAuthenticated ? undefined : betAddress
            )
          }}
        >
          {loading ? t('请求中...') : t('领取T手续费')}
        </CenterFlex>
      )}
      <CenterFlex height="40px" mb="10px">
        <CommonSpan
          fontSize="12px"
          color="#AAA"
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          {t('取消')}
        </CommonSpan>
      </CenterFlex>
    </CenterFlex>
  )
}

const Address = styled.input`
  width: 100%;
  border: 1px solid rgba(242, 242, 242, 1);
  height: 40px;
  border-radius: 8px;
  padding: 0 10px;
  box-sizing: border-box;
  font-size: 12px;
  color: #333;
  ::placeholder {
    color: #999;
    font-size: 12px;
  }
`
const AddressQueryActivity = ({ hideClick, current }) => {
  const { id } = current
  const { loading, betAddress } = useSelector(state => state.discount)
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { startLogin } = useStartBehavior()

  const handleClick = (id, betAddress) => {
    dispatch(checkJob(id, betAddress))
      .then(res => {
        console.log(res)
        const check_state = res.data
        if (
          check_state.ENERGY?.stake_times > 0 ||
          check_state.BANDWIDTH?.stake_times > 0
        ) {
          dispatch(
            setShowModal({
              type: 'JoinCollectCommissionJob'
            })
          )
        } else {
          dispatch(setShowModal({ type: 'ErrorTips', extra: { errorText:`未满足申请条件，您当前U投注次数${check_state.u_times}次，您当前T投注次数${check_state.t_times}次。`} }))
        }
      })
      .catch(error => {
        dispatch(setShowModal({ type: 'ErrorTips', extra: { errorText: error.message || '获取数据失败'} }))
      })
  }
  return (
    <CenterFlex flexDirection="column" padding="0 10px">
      <Address
        placeholder={t('请填写您的钱包地址参与领取或者登录后再参与领取')}
        value={betAddress}
        onChange={e => {
          dispatch(setBetAddress(e.target.value))
        }}
      />
      <BetweenFlex
        height="40px"
        mt="10px"
        style={{ borderTop: '1px solid rgba(234, 241, 255, 1)' }}
      >
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={() => {
            if (!loading) {
              if (betAddress) {
                handleClick(id, betAddress)
              } else {
                Toast.fail('钱包地址不能为空！', 1.5)
              }
            }
          }}
        >
          <CommonSpan fontSize="12px" color="active">
            {t('确定')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={() => {
            hideClick && hideClick()
            startLogin()
          }}
        >
          <CommonSpan fontSize="12px" color="active">
            {t('前往登录')}
          </CommonSpan>
        </CenterFlex>
        <Server style={{ flex: '1' }}>
          <CommonSpan fontSize="12px" color="active">
            {t('联系客服')}
          </CommonSpan>
        </Server>
      </BetweenFlex>
    </CenterFlex>
  )
}

export default ({ current }) => {
  const { id } = current
  const dispatch = useDispatch()
  const { check_state } = useSelector(state => state.discount)
  const { isAuthenticated, lang } = useSelector(state => state.user)
  const [checkError, setCheckError] = useState('')
  const { visible, type } = useSelector(state => state.ui)
  useEffect(() => {
    isAuthenticated &&
      dispatch(checkJob(id))
        .then(res => {
          setCheckError('')
        })
        .catch(error => {
          setCheckError(error.message)
        })
  }, [dispatch, id, isAuthenticated])
  return (
    <StartFlex
      flexDirection="column"
      padding="10px"
      style={{ alignItems: 'flex-start' }}
    >
      <FillImg src={getImageByKeyAndLang('content', lang)} />
      <BetAddress
        {...current}
        submit={() => {
          if (isAuthenticated) {
            if (checkError) {
              dispatch(setShowModal({ type: 'ErrorTips', extra: { errorText: checkError} }))
            } else if (
              check_state.ENERGY?.stake_times > 0 ||
              check_state.BANDWIDTH?.stake_times > 0
            ) {
              dispatch(
                setShowModal({
                  type: 'JoinCollectCommissionJob'
                })
              )
            } else {
              dispatch(setShowModal({ type: 'ErrorTips', extra: { errorText: `未满足申请条件，您当前U投注次数${check_state.u_times}次，您当前T投注次数${check_state.t_times}次。`} }))
            }
          } else {
            dispatch(
              setShowModal({
                type: 'AddressQueryActivity'
              })
            )
          }
        }}
      />
      {visible && type === 'JoinCollectCommissionJob' && (
        <MessageModelBottom
          mask={visible && type === 'JoinCollectCommissionJob'}
          model={visible && type === 'JoinCollectCommissionJob'}
          headStyle={{ display: 'none' }}
          title={' '}
          buttonShow={false}
          Contents={JoinCollectCommissionJob}
          current={current}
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
      )}
      {visible && type === 'AddressQueryActivity' && (
        <MessageModel
          mask={visible && type === 'AddressQueryActivity'}
          model={visible && type === 'AddressQueryActivity'}
          title={'填写您的钱包地址申请活动奖金'}
          buttonShow={false}
          Contents={AddressQueryActivity}
          hideMaskClick={() => {
            dispatch(setVisible(false))
          }}
          hideClick={() => {
            dispatch(setVisible(false))
          }}
          current={{
            ...current,
            checkError,
            setCheckError
          }}
          style={{
            backdropFilter: 'unset',
            height: 'auto',
            wdith: '94%',
            background: '#fff'
          }}
        />
      )}
    </StartFlex>
  )
}

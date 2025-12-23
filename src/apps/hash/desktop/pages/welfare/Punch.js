import React, { useEffect, useState } from 'react'
import { Toast } from 'antd-mobile'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import withServer from 'hoc/withServer'
import { setShowModal, setVisible } from 'slices/ui'
import { joinJob, checkJob } from 'slices/discount'
import CenterFlex, { BetweenFlex, StartFlex } from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import MessageModel from '../../components/model/MessageModel'
import { BetAddress } from './index'
import useStartBehavior from 'hooks/useStartBehavior'

const Server = withServer(CenterFlex)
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
  const {
    id,
    onError,
    setBetAddress,
    betAddress,
    setIsPunchCheckModalVisible
  } = current
  const { loading } = useSelector(state => state.discount)
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { startLogin } = useStartBehavior()

  const handleClick = (id, betAddress) => {
    dispatch(checkJob(id, betAddress))
      .then(res => {
        const check_state = res.data
        if (check_state.status === 1) {
          setIsPunchCheckModalVisible(true)
          hideClick()
        } else if (check_state.status === 0) {
          onError('未满足活动条件')
        } else if (check_state.status === 2) {
          onError('今日已参与')
        } else {
          console.log(res)
        }
        console.log(res)
      })
      .catch(error => {
        onError(error.message)
      })
  }
  return (
    <CenterFlex flexDirection="column">
      <Address
        placeholder={t('请填写您的钱包地址参与领取或者登录后再参与领取')}
        value={betAddress}
        onChange={e => {
          setBetAddress(e.target.value)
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

//打卡签到满勤奖励, 资料确认弹窗
const PunchCheck = ({ hideClick, checkState, handleConfirm }) => {
  const { t } = useTranslation()
  return (
    <CenterFlex flexDirection="column" padding="0 10px">
      <CommonSpan fontSize="12px" color="#555" lineHeight="20px">
        {t('您今日投注')}: {checkState.bet_times}
        {t('笔')}
      </CommonSpan>
      <CommonSpan fontSize="12px" color="#555" lineHeight="20px">
        {t('今日流水')}: {checkState.u_flow} USDT / {checkState.trx_flow} TRX
      </CommonSpan>
      <CommonSpan fontSize="12px" color="#555" lineHeight="20px">
        {t('符合领取')}: {checkState.payout_amount} USDT
      </CommonSpan>
      <BetweenFlex
        height="40px"
        mt="10px"
        style={{ borderTop: '1px solid rgba(234, 241, 255, 1)' }}
      >
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={handleConfirm}
        >
          <CommonSpan fontSize="12px" color="active">
            {t('是')}
          </CommonSpan>
        </CenterFlex>
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          <CommonSpan fontSize="12px" color="#aaa">
            {t('否')}
          </CommonSpan>
        </CenterFlex>
      </BetweenFlex>
    </CenterFlex>
  )
}

export default ({ current }) => {
  const { img, onError, id, betAddress } = current
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { check_state } = useSelector(state => state.discount)
  const { isAuthenticated } = useSelector(state => state.user)
  const [checkDone, setCheckDone] = useState(false)
  const [checkError, setCheckError] = useState('')
  const [isPunchCheckModalVisible, setIsPunchCheckModalVisible] = useState(
    false
  )
  const { visible, type } = useSelector(state => state.ui)
  const handleConfirm = (id, betAddress) => {
    dispatch(joinJob(id, betAddress))
      .then(res => {
        Toast.success(t('申请优惠提交成功'), 2)
      })
      .catch(error => {
        error && Toast.fail(error.message, 2)
      })
      .finally(() => {
        setIsPunchCheckModalVisible(false)
      })
  }
  useEffect(() => {
    isAuthenticated &&
      dispatch(checkJob(id))
        .then(res => {
          setCheckError('')
        })
        .catch(error => {
          setCheckError(error.message)
        })
        .finally(() => {
          setCheckDone(true)
        })
  }, [dispatch, id, isAuthenticated])

  return (
    <>
      <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
        <FillImg style={{ width: 'auto', height: 'auto' }} src={img} />
        <div style={{ padding: '20px', width: '100%' }}>
          <StartFlex height="28px">
            <CommonSpan color="active" fontSize="12px" fontWeight="bold">
              {t('活动说明：')}
            </CommonSpan>
          </StartFlex>

          <StartFlex
            height="28px"
            borderBottom="1px solid rgba(242, 242, 242, 1)"
          >
            <CommonSpan color="#333" fontSize="12px">
              {t('当日投注次数')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('20')}
              </CommonSpan>
              {t('次，奖励')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('8.88')}
              </CommonSpan>
              {t('U，流水要求')}3000U / 50000T
            </CommonSpan>
          </StartFlex>
          <StartFlex
            height="28px"
            borderBottom="1px solid rgba(242, 242, 242, 1)"
          >
            <CommonSpan color="#333" fontSize="12px">
              {t('当日投注次数')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('50')}
              </CommonSpan>
              {t('次，奖励')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('18.88')}
              </CommonSpan>
              {t('U，流水要求')}6000U / 100000T
            </CommonSpan>
          </StartFlex>
          <StartFlex
            height="28px"
            borderBottom="1px solid rgba(242, 242, 242, 1)"
          >
            <CommonSpan color="#333" fontSize="12px">
              {t('当日投注次数')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('50')}
              </CommonSpan>
              {t('次，奖励')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('38.88')}
              </CommonSpan>
              {t('U，流水要求')}15000U / 200000T
            </CommonSpan>
          </StartFlex>
          <StartFlex
            height="28px"
            borderBottom="1px solid rgba(242, 242, 242, 1)"
          >
            <CommonSpan color="#333" fontSize="12px">
              {t('当日投注次数')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('50')}
              </CommonSpan>
              {t('次，奖励')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('88')}
              </CommonSpan>
              {t('U，流水要求')}30000U / 380000T
            </CommonSpan>
          </StartFlex>
          <StartFlex
            height="28px"
            borderBottom="1px solid rgba(242, 242, 242, 1)"
          >
            <CommonSpan color="#333" fontSize="12px">
              {t('满勤打卡七天，额外赠送')}
              <CommonSpan color="active" fontSize="12px" fontWeight="bold">
                {t('68.88')}
              </CommonSpan>
              {t('U')}
            </CommonSpan>
          </StartFlex>
          <StartFlex padding="5px 0 " height={'auto'}>
            <CommonSpan color="#333" fontSize="12px">
              {t(
                '注：当日申领，即时派发，每日 0:00 重置投注次数，满勤打卡每七天重置，满勤打卡中途中断重置，投注次数奖励每日只能申领一次，如当日未申领，次日作废并且满勤打卡中断，满勤打卡额外赠送金额与第七天投注次数奖励合算派发'
              )}
            </CommonSpan>
          </StartFlex>
          <BetAddress
            {...current}
            submit={() => {
              if (isAuthenticated) {
                if (!checkDone) {
                  console.log(
                    checkDone,
                    checkError,
                    check_state.status,
                    onError
                  )
                } else if (checkError) {
                  onError(checkError)
                } else if (check_state.status === 0) {
                  onError('未满足活动条件')
                } else if (check_state.status === 2) {
                  onError('今日已参与')
                } else if (
                  checkDone &&
                  !checkError &&
                  check_state.status === 1
                ) {
                  setIsPunchCheckModalVisible(true)
                } else {
                  console.log(
                    checkDone,
                    checkError,
                    check_state.status,
                    onError
                  )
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
        </div>
      </StartFlex>
      <MessageModel
        mask={isPunchCheckModalVisible}
        model={isPunchCheckModalVisible}
        title={t('是否领取活动金')}
        buttonShow={false}
        Contents={PunchCheck}
        checkState={check_state}
        handleConfirm={() => {
          handleConfirm(id, isAuthenticated ? undefined : betAddress)
        }}
        hideMaskClick={() => {
          setIsPunchCheckModalVisible(false)
        }}
        hideClick={() => {
          setIsPunchCheckModalVisible(false)
        }}
        style={{
          height: 'auto',
          background: '#fff'
        }}
      />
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
            setCheckError,
            setIsPunchCheckModalVisible
          }}
          style={{
            height: 'auto',
            wdith: '94%',
            background: '#fff'
          }}
        />
      )}
    </>
  )
}

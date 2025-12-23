import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { Toast } from 'antd-mobile'
import { useTranslation } from 'react-i18next'
import withServer from 'hoc/withServer'
import { setVisible, setShowModal } from 'slices/ui'
import { checkJob, joinCollectCommissionJob } from 'slices/discount'
import MessageModel, {
  MessageModelBottom
} from '../../components/model/MessageModel'
import { CommonSpan } from '../../components/Text'
import CenterFlex, { BetweenFlex, StartFlex } from '../../components/Flex'
import FillImg from '../../components/Img'
import { BetAddress } from './index'
import { genGetImageByKeyAndLang } from 'utils'
import CONFIG from 'config'
import useStartBehavior from 'hooks/useStartBehavior'

const ZH_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity15.jpg')
}

const EN_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity15.jpg')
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
  const { id, onError, betAddress } = current
  const dispatch = useDispatch()
  const { loading, check_state } = useSelector(state => state.discount)
  const { isAuthenticated } = useSelector(state => state.user)
  const handleSubmit = (id, apply_type, betAddress) => {
    dispatch(joinCollectCommissionJob(id, apply_type, betAddress))
      .then(res => {
        Toast.success(t('申请优惠提交成功'), 2)
      })
      .catch(error => {
        onError && onError(error.message)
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
  const { startLogin } = useStartBehavior()

  const { id, onError, setBetAddress, betAddress } = current
  const { loading } = useSelector(state => state.discount)
  const { t } = useTranslation()
  const dispatch = useDispatch()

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
          onError &&
            onError(
              `未满足申请条件，您当前U投注次数${check_state.u_times}次，您当前T投注次数${check_state.t_times}次。`
            )
        }
      })
      .catch(error => {
        onError(error.message)
      })
  }
  return (
    <CenterFlex flexDirection="column" padding="0 10px">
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

const TableStyle = styled.table`
  border: 1px solid #e7ebf9;
  width: 100%;
  margin: 10px 0;
  th,
  tr,
  td {
    border: 1px solid #e7ebf9;
    text-align: center;
    padding: 4px 0;
    color: #333;
  }
  .head {
    background: #e7ebf9;
  }
`

export default ({ current }) => {
  const { id, onError } = current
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
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg src={getImageByKeyAndLang('content', lang)} />
      <div style={{ padding: '20px', width: '100%' }}>
        <TableStyle border={'1'}>
          <thead />
          <tbody>
            <tr>
              <td>
                投注 <CommonSpan color={'#5180f6'}>1</CommonSpan> 笔
              </td>
              <td>
                投注后每天领取 <CommonSpan color={'#5180f6'}>1</CommonSpan> 笔
              </td>
              <td rowSpan={5}>连续送3天</td>
            </tr>
            <tr>
              <td>
                投注 <CommonSpan color={'#5180f6'}>10</CommonSpan> 笔
              </td>
              <td>
                投注后每天领取 <CommonSpan color={'#5180f6'}>10</CommonSpan> 笔
              </td>
            </tr>
            <tr>
              <td>
                投注 <CommonSpan color={'#5180f6'}>30</CommonSpan> 笔
              </td>
              <td>
                投注后每天领取 <CommonSpan color={'#5180f6'}>30</CommonSpan> 笔
              </td>
            </tr>
            <tr>
              <td>
                投注 <CommonSpan color={'#5180f6'}>50</CommonSpan> 笔
              </td>
              <td>
                投注后每天领取 <CommonSpan color={'#5180f6'}>50</CommonSpan> 笔
              </td>
            </tr>
            <tr>
              <td>
                投注 <CommonSpan color={'#5180f6'}>100</CommonSpan> 笔
              </td>
              <td>
                投注后每天领取 <CommonSpan color={'#5180f6'}>100</CommonSpan> 笔
              </td>
            </tr>
          </tbody>
        </TableStyle>
        <StartFlex height="28px">
          {' '}
          <CommonSpan color={'#333'}>
            1、每个用户活动间隔72小时(3天)+24小时冷却期(1天)，申请活动96小时(4天)后才能在此申请；
          </CommonSpan>
        </StartFlex>
        <StartFlex height="28px">
          <CommonSpan color={'#333'}>
            2、申请一次活动连送72小时(3天)，每24小时(1天)赠送同样投注笔数手续费
          </CommonSpan>
        </StartFlex>
        <StartFlex height="28px">
          {' '}
          <CommonSpan color={'#333'}>
            3、满足申请条件，可选择USDT或者TRX币种，只能选择一个币种
          </CommonSpan>
        </StartFlex>
        <StartFlex height="48px">
          {' '}
          <CommonSpan color={'#5180f6'} fontSize={'20px'}>
            申请成功后，可领取奖励如下
          </CommonSpan>
        </StartFlex>
        <TableStyle border={1} style={{ padding: '0' }}>
          <thead className={'head'}>
            <tr>
              <th>投注笔数</th>
              <th>投注币种</th>
              <th>可申领能量</th>
              <th>可申领带宽</th>
              <th>备注</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td rowSpan={2}>
                投注 <CommonSpan color={'#5180f6'}>1</CommonSpan> 笔
              </td>
              <td>USDT</td>
              <td>
                约<CommonSpan color={'#5180f6'}>14650</CommonSpan>
              </td>
              <td>
                约<CommonSpan color={'#5180f6'}>345</CommonSpan>
              </td>
              <td rowSpan={2}>
                约为 <CommonSpan color={'#5180f6'}>1</CommonSpan> 笔转账消耗
              </td>
            </tr>
            <tr>
              <td>TRX</td>
              <td>/</td>
              <td>
                约<CommonSpan color={'#5180f6'}>268</CommonSpan>
              </td>
            </tr>
            <tr style={{ background: '#f6f9fe' }}>
              <td rowSpan={2}>
                投注 <CommonSpan color={'#5180f6'}>10</CommonSpan> 笔
              </td>
              <td>USDT</td>
              <td>
                约<CommonSpan color={'#5180f6'}>146500</CommonSpan>
              </td>
              <td>
                约<CommonSpan color={'#5180f6'}>3450</CommonSpan>
              </td>
              <td rowSpan={2}>
                约为 <CommonSpan color={'#5180f6'}>10</CommonSpan> 笔转账消耗
              </td>
            </tr>
            <tr style={{ background: '#f6f9fe' }}>
              <td>TRX</td>
              <td>/</td>
              <td>
                约<CommonSpan color={'#5180f6'}>2680</CommonSpan>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                投注 <CommonSpan color={'#5180f6'}>30</CommonSpan> 笔
              </td>
              <td>USDT</td>
              <td>
                约 <CommonSpan color={'#5180f6'}>439500</CommonSpan>
              </td>
              <td>
                约 <CommonSpan color={'#5180f6'}>10350</CommonSpan>
              </td>
              <td rowSpan={2}>
                约为 <CommonSpan color={'#5180f6'}>30</CommonSpan> 笔转账消耗
              </td>
            </tr>
            <tr>
              <td>TRX</td>
              <td>/</td>
              <td>
                约 <CommonSpan color={'#5180f6'}>8404</CommonSpan>
              </td>
            </tr>
            <tr style={{ background: '#f6f9fe' }}>
              <td rowSpan={2}>
                投注 <CommonSpan color={'#5180f6'}>50</CommonSpan> 笔
              </td>
              <td>USDT</td>
              <td>
                约 <CommonSpan color={'#5180f6'}>732500</CommonSpan>
              </td>
              <td>
                约 <CommonSpan color={'#5180f6'}>17250</CommonSpan>
              </td>
              <td rowSpan={2}>
                约为 <CommonSpan color={'#5180f6'}>50</CommonSpan> 笔转账消耗
              </td>
            </tr>
            <tr style={{ background: '#f6f9fe' }}>
              <td>TRX</td>
              <td>/</td>
              <td>
                约 <CommonSpan color={'#5180f6'}>13400</CommonSpan>
              </td>
            </tr>
            <tr>
              <td rowSpan={2}>
                投注 <CommonSpan color={'#5180f6'}>100</CommonSpan> 笔
              </td>
              <td>USDT</td>
              <td>
                约 <CommonSpan color={'#5180f6'}>1465000</CommonSpan>
              </td>
              <td>
                约 <CommonSpan color={'#5180f6'}>34500</CommonSpan>
              </td>
              <td rowSpan={2}>
                约为 <CommonSpan color={'#5180f6'}>100</CommonSpan> 笔转账消耗
              </td>
            </tr>
            <tr>
              <td>TRX</td>
              <td>/</td>
              <td>约 26800</td>
            </tr>
          </tbody>
        </TableStyle>
        <StartFlex height="28px">
          {' '}
          <CommonSpan color={'#333'}>注：</CommonSpan>
        </StartFlex>
        <StartFlex height="28px">
          {' '}
          <CommonSpan color={'#333'}>
            1、每个用户第一次参与活动，可以同时申请1把和另外4个活动中的任意一个
          </CommonSpan>
        </StartFlex>
        <StartFlex height="28px">
          {' '}
          <CommonSpan color={'#333'}>
            2、当日达到申请投注笔数，如当日未申请，隔日无效
          </CommonSpan>
        </StartFlex>
        <StartFlex height="28px">
          <CommonSpan color={'#333'}>
            3、活动最终解释权归{CONFIG.site_name}哈希（{CONFIG.site_name}
            哈希）所有
          </CommonSpan>
        </StartFlex>

        <BetAddress
          {...current}
          submit={() => {
            if (isAuthenticated) {
              if (checkError) {
                onError && onError(checkError)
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
                onError &&
                  onError(
                    `未满足申请条件，您当前U投注次数${check_state.u_times}次，您当前T投注次数${check_state.t_times}次。`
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

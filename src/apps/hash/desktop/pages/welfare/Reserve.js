import React, { useState } from 'react'
import styled from 'styled-components'
import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Toast } from 'antd-mobile'
import { navigate } from '@reach/router'
import { joinYzJob } from 'slices/discount'
import { setVisible, setShowModal } from 'slices/ui'
import withServer from 'hoc/withServer'
import CONFIG from 'config'
import CenterFlex, {
  AroundFlex,
  BetweenFlex,
  StartFlex
} from '../../components/Flex'
import { CommonSpan } from '../../components/Text'
import FillImg from '../../components/Img'
import MessageModel from '../../components/model/MessageModel'
import Icon from '../../components/IconFont'
import { BetAddress } from './index'
import useStartBehavior from 'hooks/useStartBehavior'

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

const Server = withServer(CenterFlex)

//公链选择弹窗
const PublicChainSelection = ({ data, hideClick }) => {
  const { t } = useTranslation()
  const { tokenciewUrl, tronscanUrl } = data
  return (
    <CenterFlex flexDirection="column">
      <CenterFlex height="40px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan
          fontSize="12px"
          color="#333"
          onClick={() => {
            window._open(tokenciewUrl, '_blank')
          }}
        >
          {t('在')}&nbsp;
          <CommonSpan fontSize="12px" color="active">
            tokenciew.com
          </CommonSpan>
          &nbsp;{t('查看')}
        </CommonSpan>
      </CenterFlex>
      <CenterFlex height="40px" borderBottom="1px solid rgba(242, 242, 242, 1)">
        <CommonSpan
          fontSize="12px"
          color="#333"
          onClick={() => {
            window._open(tronscanUrl, '_blank')
          }}
        >
          {t('在')}&nbsp;
          <CommonSpan fontSize="12px" color="active">
            tronscan.io
          </CommonSpan>
          &nbsp;{t('查看')}
        </CommonSpan>
      </CenterFlex>
      <CenterFlex height="40px">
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
//钱包选择选择弹窗
const WalletSelection = ({ hideClick, betAddress, onError, setSuccessMsg }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { loading } = useSelector(state => state.discount)
  const handleJoin = (pay_address, wallet_name) => {
    if (!loading) {
      dispatch(
        joinYzJob({
          pay_address,
          address: betAddress
        })
      )
        .then(res => {
          setSuccessMsg &&
            setSuccessMsg({
              pay_address,
              wallet_name
            })
          dispatch(
            setShowModal({
              type: 'YzSuccess'
            })
          )
        })
        .catch(error => {
          onError && onError(error.message)
        })
    }
  }
  return (
    <CenterFlex flexDirection="column" padding="0 10px">
      <CenterFlex height="40px" fontSize="14px" color="#333">
        {t('您可以选择以下任意地址向您的钱包进行派送')}
      </CenterFlex>
      <CenterFlex
        height="40px"
        bg="active"
        width={'300px'}
        borderRadius="8px"
        fontSize="14px"
        color="white"
        onClick={() => {
          handleJoin('TNjZYR1NKSAs3vQATagfDZE9MzERhV5nxc', t('奖金池地址'))
        }}
      >
        {loading ? t('请求中...') : t('奖金池地址')}
      </CenterFlex>
      <CenterFlex
        height="40px"
        bg="active"
        borderRadius="8px"
        fontSize="14px"
        color="white"
        width={'300px'}
        mt="10px"
        onClick={() => {
          handleJoin('T9ztUBaHDhjp5yATK6U5qRchcMHVSqwJGa', t('备付金地址'))
        }}
      >
        {loading ? t('请求中...') : t('备付金地址')}
      </CenterFlex>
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
//认证方式选择弹窗
const CertificationSelection = ({ hideClick }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { startLogin } = useStartBehavior()
  return (
    <CenterFlex flexDirection="column">
      <CenterFlex
        height="40px"
        fontSize="12px"
        color="active"
        borderBottom="1px solid rgba(242, 242, 242, 1)"
        onClick={() => {
          hideClick && hideClick()
          startLogin()
        }}
      >
        {t('前往登录')}
      </CenterFlex>
      <CenterFlex
        height="40px"
        fontSize="12px"
        color="active"
        borderBottom="1px solid rgba(242, 242, 242, 1)"
        onClick={() => {
          dispatch(
            setShowModal({
              type: 'BettingAddress'
            })
          )
        }}
      >
        {t('填写您的投注地址')}
      </CenterFlex>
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
//填写投注地址弹窗
const BettingAddress = ({ handleChange, betAddress }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  return (
    <CenterFlex padding="10px" flexDirection="column">
      <Address
        placeholder={t('请填写您的投注地址')}
        value={betAddress}
        onChange={e => {
          handleChange(e.target.value)
        }}
      />
      <CenterFlex
        height="40px"
        borderRadius="8px"
        bg="active"
        color="white"
        fontSize="12px"
        mt="10px"
        mb="10px"
        onClick={() => {
          if (betAddress) {
            dispatch(
              setShowModal({
                type: 'WalletSelection'
              })
            )
          } else {
            Toast.fail('投注地址不能为空', 1)
          }
        }}
      >
        {t('确定')}
      </CenterFlex>
    </CenterFlex>
  )
}
//验资活动申请成功弹窗
const YzSuccess = ({ hideClick, data }) => {
  const { t } = useTranslation()
  const { betAddress, pay_address, wallet_name } = data
  return (
    <CenterFlex flexDirection="column">
      <StartFlex flexDirection="column" padding="10px">
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" width="100%">
          {t('平台将会在次日使用')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            【{t(wallet_name)}】
          </CommonSpan>
          {t('地址：')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {t(pay_address)}
          </CommonSpan>
        </CommonSpan>
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" width="100%">
          {t('往您的钱包地址：')}
          <CommonSpan fontSize="12px" color="active" lineHeight="20px">
            {t(betAddress)}
          </CommonSpan>
        </CommonSpan>
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" width="100%">
          {t('打款0.1USDT，请注意查收')}
        </CommonSpan>
        <CommonSpan fontSize="12px" color="#333" lineHeight="20px" width="100%">
          {t(`感谢您对${CONFIG.site_name}哈希平台的信赖与支持，祝您游戏愉快！`)}
        </CommonSpan>
      </StartFlex>
      <BetweenFlex
        height="40px"
        mt="10px"
        style={{ borderTop: '1px solid rgba(234, 241, 255, 1)' }}
      >
        <CenterFlex
          flex="1"
          style={{ borderRight: '1px solid rgba(234, 241, 255, 1)' }}
          onClick={() => {
            hideClick && hideClick()
          }}
        >
          <CommonSpan fontSize="12px" color="#aaa">
            {t('我知道了')}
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
//为什么要验资？
const WhyCapitalCerification = () => {
  const { t } = useTranslation()
  return (
    <StartFlex
      padding="10px"
      flexDirection="column"
      style={{ alignItems: 'flex-start' }}
    >
      <CommonSpan fontSize="12px" color="#333">
        {t(
          `目前市面上有打着各大集团品牌旗号，实施欺诈行为的情况，故此${CONFIG.site_name}哈希平台方，及时亮出平台奖池、备付金等余额，以此证明本公司品牌资金实力雄厚，并且资金余额确为本公司独家操作。`
        )}
      </CommonSpan>
      <CommonSpan fontSize="12px" color="#333" mt="10px" mb="20px">
        {t('敬请各大爱好者认准本平台官网、官方机器人，谨防上当受骗！')}
      </CommonSpan>
    </StartFlex>
  )
}
export default ({ current }) => {
  const { t } = useTranslation()
  const { img, onError, betAddress, setBetAddress } = current
  const links = [
    {
      title: t(`认准${CONFIG.site_name}哈希官方唯一指定奖金池地址：`),
      address: CONFIG.prize_pool_address,
      tokenciewUrl: `https://trx.tokenview.com/cn/tokentxns/${CONFIG.prize_pool_address}`,
      tronscanUrl: `https://tronscan.io/#/address/${CONFIG.prize_pool_address}`
    },
    {
      title: t(`认准${CONFIG.site_name}哈希官方唯一指定备付金地址：`),
      address: CONFIG.reserve_address,
      tokenciewUrl: `https://trx.tokenview.com/cn/tokentxns/${CONFIG.reserve_address}`,
      tronscanUrl: `https://tronscan.io/#/address/${CONFIG.reserve_address}`
    },
    {
      title: t(`认准${CONFIG.site_name}哈希官方唯一指定返奖地址：`),
      address: CONFIG.payout_address,
      tokenciewUrl: `https://trx.tokenview.com/cn/tokentxns/${CONFIG.payout_address}`,
      tronscanUrl: `https://tronscan.io/#/address/${CONFIG.payout_address}`
    }
  ]
  const [publicChainSelectionData, setPublicChainSelectionData] = useState({})
  const [successMsg, setSuccessMsg] = useState({
    pay_address: '',
    wallet_name: ''
  })
  const dispatch = useDispatch()
  const { isAuthenticated } = useSelector(state => state.user)
  const { visible, type } = useSelector(state => state.ui)
  return (
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg src={img} />
      <div style={{ padding: '20px' }}>
        <StartFlex height="28px">
          <CommonSpan color="active" fontSize="12px" fontWeight="bold">
            {t('活动说明：')}
          </CommonSpan>
        </StartFlex>
        <StartFlex mt="1">
          <CommonSpan color="#333" fontSize="12px">
            {t(
              '会员投注后即可申领，申领后次日平台会使用平台【奖金池】或【备付金】地址往会员的钱包地址打0.1USDT以此确认本奖池或备付金余额确为本平台操作，如奖池余额无法打款均为山寨黑平台。'
            )}
          </CommonSpan>
        </StartFlex>
        {links.map((s, i) => (
          <StartFlex
            key={i}
            flexDirection="column"
            padding="5px 0"
            borderBottom="1px solid rgba(242, 242, 242, 1)"
            style={{ alignItems: 'flex-start' }}
          >
            <CommonSpan fontSize="12px" color="#333" fontWeight="bold">
              {s.title}
            </CommonSpan>
            <BetweenFlex>
              <CommonSpan fontSize="12px" color="active" fontWeight="bold">
                {s.address}
              </CommonSpan>
              <CenterFlex
                height="30px"
                color="active"
                fontSize="12px"
                bg="#ecf3ff"
                borderRadius="6px"
                width="78px"
                onClick={() => {
                  setPublicChainSelectionData && setPublicChainSelectionData(s)
                  window._open(s.tronscanUrl, '_blank')
                  // dispatch(
                  //   setShowModal({
                  //     type: 'PublicChainSelection'
                  //   })
                  // )
                }}
              >
                {t('前往公链查询')}
              </CenterFlex>
            </BetweenFlex>
          </StartFlex>
        ))}
        <AroundFlex mt="1" height="28px">
          <CenterFlex
            onClick={() => {
              navigate('/verify_balance')
            }}
          >
            <Icon
              className={'icon-tanhao'}
              style={{ fontSize: '12px', color: '#EC808D' }}
            />
            <CommonSpan
              color="active"
              fontSize="12px"
              ml="1"
              style={{ textDecoration: 'underline' }}
            >
              {t('如何验证余额？')}
            </CommonSpan>
          </CenterFlex>
          <CenterFlex
            onClick={() => {
              dispatch(
                setShowModal({
                  type: 'WhyCapitalCerification'
                })
              )
            }}
          >
            <Icon
              className={'icon-tanhao'}
              style={{ fontSize: '12px', color: '#EC808D' }}
            />
            <CommonSpan
              color="active"
              fontSize="12px"
              ml="1"
              style={{ textDecoration: 'underline' }}
            >
              {t('为什么要验资？')}
            </CommonSpan>
          </CenterFlex>
        </AroundFlex>
        <StartFlex mt="1">
          <CommonSpan color="#333" fontSize="12px">
            {t(
              '注：可以任意选择平台【奖金池地址】或【备付金地址】向您的钱包地址进行派送，每个会员钱包地址只可申领一次'
            )}
          </CommonSpan>
        </StartFlex>
        <BetAddress
          {...current}
          submit={() => {
            if (isAuthenticated) {
              dispatch(
                setShowModal({
                  type: 'WalletSelection'
                })
              )
            } else {
              dispatch(
                setShowModal({
                  type: 'CertificationSelection'
                })
              )
            }
          }}
        />
      </div>

      <MessageModel
        mask={visible && type === 'WhyCapitalCerification'}
        model={visible && type === 'WhyCapitalCerification'}
        title={t('为什么要验证余额？')}
        buttonShow={false}
        Contents={WhyCapitalCerification}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          height: 'auto',
          background: '#fff',
          width: '500px'
        }}
      />
      <MessageModel
        mask={visible && type === 'PublicChainSelection'}
        model={visible && type === 'PublicChainSelection'}
        headStyle={{ display: 'none' }}
        title={' '}
        buttonShow={false}
        Contents={PublicChainSelection}
        data={publicChainSelectionData}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          height: 'auto',
          background: '#fff',
          width: '500px'
        }}
      />
      <MessageModel
        mask={visible && type === 'WalletSelection'}
        model={visible && type === 'WalletSelection'}
        headStyle={{ display: 'none' }}
        title={' '}
        buttonShow={false}
        Contents={WalletSelection}
        betAddress={betAddress}
        onError={onError}
        setSuccessMsg={setSuccessMsg}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          height: 'auto',
          background: '#fff',
          width: '500px'
        }}
      />
      <MessageModel
        mask={visible && type === 'CertificationSelection'}
        model={visible && type === 'CertificationSelection'}
        headStyle={{ display: 'none' }}
        title={' '}
        buttonShow={false}
        Contents={CertificationSelection}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          height: 'auto',
          background: '#fff',
          width: '500px'
        }}
      />
      <MessageModel
        mask={visible && type === 'BettingAddress'}
        model={visible && type === 'BettingAddress'}
        title={t('投注地址')}
        buttonShow={false}
        Contents={BettingAddress}
        betAddress={betAddress}
        handleChange={e => {
          setBetAddress(e)
        }}
        hideMaskClick={() => {
          dispatch(setVisible(false))
        }}
        hideClick={() => {
          dispatch(setVisible(false))
        }}
        style={{
          height: 'auto',
          background: '#fff',
          width: '500px'
        }}
      />
      <MessageModel
        mask={visible && type === 'YzSuccess'}
        model={visible && type === 'YzSuccess'}
        title={t('提示')}
        buttonShow={false}
        Contents={YzSuccess}
        data={{
          ...successMsg,
          betAddress
        }}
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
    </StartFlex>
  )
}

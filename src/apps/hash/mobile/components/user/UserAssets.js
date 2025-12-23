/**
 * 用户个人资金展示组件
 */

import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import styled from 'styled-components'
import { useSelector } from 'react-redux'
import { Link, navigate } from '@reach/router'
import Flex from 'components/Flex'
import { CommonSpan } from '../Text'
import { flashBackAll } from 'slices/gameTransfer'
import { Switch } from 'antd-mobile'
import Toast from '../Toast'
import { updateBanWallet } from 'slices/user'
const IMAGES = {
  vip: require('../../assets/img/user/vip.png')
}
const avatarList = [
  { imgUrl: require('assets/vip/vip0.png') },
  { imgUrl: require('assets/vip/vip1.png') },
  { imgUrl: require('assets/vip/vip2.png') },
  { imgUrl: require('assets/vip/vip3.png') },
  { imgUrl: require('assets/vip/vip4.png') },
  { imgUrl: require('assets/vip/vip5.png') },
  { imgUrl: require('assets/vip/vip6.png') },
  { imgUrl: require('assets/vip/vip7.png') },
  { imgUrl: require('assets/vip/vip8.png') },
  { imgUrl: require('assets/vip/vip9.png') },
  { imgUrl: require('assets/vip/vip10.png') },
  { imgUrl: require('assets/vip/vip11.png') },
  { imgUrl: require('assets/vip/vip12.png') },
  { imgUrl: require('assets/vip/vip13.png') },
  { imgUrl: require('assets/vip/vip14.png') },
  { imgUrl: require('assets/vip/vip15.png') },
  { imgUrl: require('assets/vip/vip16.png') },
  { imgUrl: require('assets/vip/vip17.png') },
  { imgUrl: require('assets/vip/vip18.png') },
  { imgUrl: require('assets/vip/vip19.png') },
  { imgUrl: require('assets/vip/vip20.png') },
  { imgUrl: require('assets/vip/vip21.png') },
  { imgUrl: require('assets/vip/vip22.png') },
  { imgUrl: require('assets/vip/vip23.png') },
  { imgUrl: require('assets/vip/vip24.png') },
  { imgUrl: require('assets/vip/vip25.png') },
  { imgUrl: require('assets/vip/vip26.png') },
  { imgUrl: require('assets/vip/vip27.png') },
  { imgUrl: require('assets/vip/vip28.png') },
  { imgUrl: require('assets/vip/vip29.png') },
  { imgUrl: require('assets/vip/vip30.png') }
]

const UserInfoLayout = styled.div`
  width: 100%;
  margin: 60px 0 10px;
  position: relative;
  box-sizing: border-box;
`

const LevelImg = styled.img`
  width: 52px;
  height: 52px;
`

const SwitchStyle = styled.div`
  .am-switch .checkbox {
    width: 36px;
    height: 20px;
    border-radius: 10px;
    background: ${p => p.theme.colors['light-silver']};
    :before {
      background: ${p => p.theme.colors.navy};
      width: 18px;
      height: 18px;
      top: 1px;
    }
    :after {
      background: ${p => p.theme.colors.navy};
      width: 18px;
      height: 18px;
      top: 1px;
    }
  }
  .am-switch input[type='checkbox']:checked + .checkbox:after {
    transform: translateX(14px);
  }
`
const AssetsLayout = styled(Flex)`
  background-color: rgb(200, 169, 138);
  border-radius: 12px;
`
const AssetsContentLayout = styled(Flex)`
  background-color: ${p => p.theme.colors.navy};
  border-radius: 12px;
  padding: 10px;
`
const AssetsHorizontalLine = styled(Flex)`
  height: 1px;
  width: 100%;
  background: ${p => p.theme.colors.border};
`
const AssetsVerticalLine = styled(Flex)`
  height: 25px;
  width: 1px;
  background: ${p => p.theme.colors.borderDark};
`
const VipLogo = styled.img`
  width: 28px;
  height: 28px;
`
const Assets = ({ wallet }) => {
  const dispatch = useDispatch()
  const [loading, setLoading] = useState(false)
  const transferAll = () => {
    //一键归中11
    setLoading(true)
    dispatch(flashBackAll())
      .then(() => {
        setLoading(false)
        Toast.success('转入成功')
      })
      .catch(error => {
        setLoading(false)
        Toast.offline(String(error))
      })
  }
  const { banWallet } = useSelector(state => state.user)
  return (
    <AssetsLayout flexDirection="column" mt="12px">
      <Link to="/user/vip">
        <Flex
          style={{ padding: '5px 10px' }}
          alignItems="center"
          justifyContent="space-between"
          // onClick={() => navigate('/user/vip')}
        >
          <Flex alignItems="center">
            <VipLogo src={IMAGES.vip} />
            <CommonSpan color="#fff" fontWeight="700" ml="5px">
              晋升会员等级
            </CommonSpan>
          </Flex>
          <CommonSpan color="#fff" fontSize="12px">
            了解VIP特权&gt;
          </CommonSpan>
        </Flex>
      </Link>
      <AssetsContentLayout flexDirection="column">
        <Flex justifyContent="space-between" alignItems="center">
          <Link to="/user/transfer" style={{ width: '33%' }}>
            <Flex flexDirection="column" flex="1">
              <Flex justifyContent="space-between" alignItems="center">
                <CommonSpan color="#aaa" fontSize="12px">
                  总资产(￥)
                </CommonSpan>
                <CommonSpan fontSize="12px">&gt;</CommonSpan>
              </Flex>
              <CommonSpan active fontSize="12px" fontWeight="700" mt="2">
                {wallet.allBalance}
              </CommonSpan>
            </Flex>
          </Link>
          <AssetsVerticalLine />
          <Flex flexDirection="column" style={{ width: '33%' }}>
            <CommonSpan color="#aaa" fontSize="12px">
              中心钱包(￥)
            </CommonSpan>
            <CommonSpan active fontSize="12px" fontWeight="700" mt="2">
              {wallet.balance}
            </CommonSpan>
          </Flex>
          <AssetsVerticalLine />
          <Flex
            justifyContent="center"
            alignItems="center"
            style={{ width: '20%' }}
          >
            <CommonSpan
              fontSize="12px"
              color="#7f7f7f"
              onClick={() => {
                !loading && transferAll()
              }}
            >
              {loading ? '转入中...' : '一键闪回'}
            </CommonSpan>
          </Flex>
        </Flex>
        <AssetsHorizontalLine mt="10px" />
        <Flex mt="10px" justifyContent="space-between" alignItems="center">
          <CommonSpan fontSize="12px">
            随身钱包
            <CommonSpan color="aaa" fontSize="12px" ml="10px">
              开启后余额自动转入游戏场馆
            </CommonSpan>
          </CommonSpan>
          <SwitchStyle>
            <Switch
              color="#9d7e47"
              checked={banWallet}
              onChange={value => {
                dispatch(updateBanWallet(!banWallet))
                  .then(() => {
                    if (!value) {
                      Toast.success('随身钱包已关闭！')
                    } else {
                      Toast.success('随身钱包已启用！')
                    }
                  })
                  .catch(error => {
                    Toast.offline(error.message)
                  })
              }}
            />
          </SwitchStyle>
        </Flex>
      </AssetsContentLayout>
    </AssetsLayout>
  )
}

const Level = styled(CommonSpan)`
  height: 16px;
  line-height: 16px;
  background: ${p => p.theme.colors.active};
  font-size: 10px;
  font-weight: bold;
  color: ${p => p.theme.colors.primaryText};
  text-align: center;
  border-radius: 8px;
  padding: 0 10px;
`

const Progress = styled(Flex)`
  height: 6px;
  border-radius: 3px;
  background: ${p => p.theme.colors.secondBg};
  position: relative;
  :before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: ${p => p.progress}%;
    border-radius: 3px;
    background-color: ${p => p.theme.colors.active};
  }
`
export const VIPProgressC = ({ level }) => {
  const { progress } = useSelector(state => state.vip)

  return (
    <Flex flexDirection="column" mt="10px">
      <Flex justifyContent="space-between" alignItems="center">
        <CommonSpan fontSize="12px" active>
          VIP{level}
        </CommonSpan>
        <Flex alignItems="center">
          <CommonSpan color="7f7f7f" fontSize="12px">
            还需存款：
            <CommonSpan active>
              {(Number(progress.nextlevel_deposit) / 10000).toFixed(2) || 0.0}万
            </CommonSpan>
            还需投注：
            <CommonSpan active>
              {(Number(progress.nextlevel_validamount) / 10000).toFixed(2) ||
                0.0}
              万
            </CommonSpan>
          </CommonSpan>
        </Flex>
        <CommonSpan color="#aaa" fontSize="12px">
          VIP{level + 1}
        </CommonSpan>
      </Flex>
      <Progress mt="5px" progress={Number(progress.progress) * 100} />
    </Flex>
  )
}
const UserAssets = () => {
  const { level, username } = useSelector(state => state.user)
  const wallet = useSelector(state => state.wallet)
  return (
    <UserInfoLayout>
      <Flex alignItems="center">
        <LevelImg
          src={avatarList[level].imgUrl}
          onClick={() => navigate('/user/vip')}
        />
        <Flex flexDirection="column" ml="15px">
          <Flex alignItems="center">
            <CommonSpan color="#333" fontWeight="800">
              {username}
            </CommonSpan>
            <Level ml="5px">V{level}</Level>
          </Flex>
          <CommonSpan color="#aaa" fontSize="12px" mt="6px">
            账户安全等级：<CommonSpan color="#EC808D">低</CommonSpan>
          </CommonSpan>
        </Flex>
      </Flex>
      <VIPProgressC level={level} />
      <Assets wallet={wallet} />
    </UserInfoLayout>
  )
}

export default UserAssets

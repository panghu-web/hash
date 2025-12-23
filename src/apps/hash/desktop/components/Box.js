/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React from 'react'
import styled from 'styled-components'
import { space, width, fontSize, color, layout } from 'styled-system'
import CenterFlex, { ColumnFlex, BetweenFlex, AroundFlex } from './Flex'
import { CommonSpan } from './Text'
import FillImg from './Img'
import { ClassifyCover } from './PlatformBadge'
import { cancel } from 'slices/recharge'
import { useDispatch } from 'react-redux'
import Toast from './Toast'
import Flex from 'components/Flex'
import { formatDateTime } from 'utils/timezone'
import { copyTextToClipboard } from 'utils/utils'

const IMAGES = {
  pending: require('../assets/img/user/pending.png'),
  succeeded: require('../assets/img/user/succeeded.png'),
  reversed: require('../assets/img/user/reversed.png'),
  expired: require('../assets/img/user/failure.png'),
  canceled: require('../assets/img/user/canceled.png'),
  denied: require('../assets/img/user/denied.png'),
  failed: require('../assets/img/user/failure.png'),
  waiting: require('../assets/img/user/waiting.png'),
  copy: require('../assets/img/copy.png')
}

const Box = styled.div`
  ${space};
  ${width};
  ${fontSize};
  ${color};
  ${layout};
`
const StartLayout = styled.div`
  width: 52px;
  height: 18px;
  font-size: 12px;
  color: #3e1401;
  line-height: 18px;
  font-weight: 400;
  background: linear-gradient(
    90deg,
    rgba(255, 220, 103, 1) 0%,
    rgba(255, 220, 103, 1) 0%,
    rgba(190, 158, 88, 1) 100%,
    rgba(190, 158, 88, 1) 100%
  );
  border: none;
  border-radius: 5px;
  text-align: center;
`
const NoStartLayout = styled(StartLayout)`
  background: linear-gradient(
    90deg,
    rgba(215, 215, 215, 1) 0%,
    rgba(215, 215, 215, 1) 0%,
    rgba(174, 174, 174, 1) 100%,
    rgba(174, 174, 174, 1) 100%
  );
`
const ScoreNum = styled.span`
  width: 17px;
  height: 24px;
  text-align: center;
  line-height: 24px;
  background-color: ${props => props.theme.colors.active};
  border: none;
  border-radius: 3px;
  font-weight: 700;
  font-size: 14px;
  color: #ffffff;
`
const Detail = styled.div``
const BetContenLayout = styled(CenterFlex)`
  height: 50px;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f8f8f8;
`

//实时更新轮播图 分子组件：热门大厅
export const FeatureTitle = ({ font1, font2, ...props }) => (
  <ColumnFlex {...props}>
    <CommonSpan active fontSize={window.screen.width > 320 ? '14px' : '12px'}>
      {font1}
    </CommonSpan>
    <CommonSpan active fontSize={window.screen.width > 320 ? '14px' : '12px'}>
      {font2}
    </CommonSpan>
  </ColumnFlex>
)

//电竞实时更新轮播组件 分子组件：进行中
export const MatchState = ({ stateFlag = true, ...props }) => {
  return (
    <div>
      {stateFlag && <StartLayout {...props}>进行中</StartLayout>}
      {!stateFlag && <NoStartLayout {...props}>未开始</NoStartLayout>}
    </div>
  )
}

//电竞实时更新轮播组件 分子组件：队伍logo+队伍名称
export const Team = ({ teamImg, teamName, ...props }) => (
  <BetweenFlex width="40px" height="45px" flexDirection="column" {...props}>
    <img src={teamImg} style={{ width: '30px', height: '30px' }} alt="" />
    <CommonSpan fontSize="0">{teamName}</CommonSpan>
  </BetweenFlex>
)
//电竞实时更新轮播组件 分子组件：比分 0：0
export const Score = ({ ScoreNum1, ScoreNum2, ...props }) => (
  <AroundFlex width="45px" height="24px" {...props}>
    <ScoreNum>{ScoreNum1}</ScoreNum>
    <CommonSpan active fontWeight="700">
      :
    </CommonSpan>
    <ScoreNum>{ScoreNum2}</ScoreNum>
  </AroundFlex>
)

//分类页-进入游戏BOX
export const GoGameItemBox = ({
  img,
  tryImgFlag,
  platformName,
  peopleNum,
  leftBottomStyle
}) => (
  <CenterFlex height="150px" mt="2" position="relative">
    <FillImg src={img} />
    <ClassifyCover
      tryImgFlag={tryImgFlag}
      platformName={platformName}
      peopleNum={peopleNum}
      leftBottomStyle={leftBottomStyle}
    />
  </CenterFlex>
)

//抖动效果盒子
export const ActiveBox = styled(Box)`
  width: 100%;
  height: 100%;
  position: relative;
  :active {
    width: 97%;
    height: 97%;
    top: 3px;
  }
`

//资金明细-投注记录标题
const LogTitleBox = styled(CenterFlex)`
  height: 30px;
  line-height: 30px;
  font-size: 12px;
  border-bottom: 1px solid ${p => p.theme.colors.borderDark};
`
const statusMaps = {
  pending: {
    text: '处理中',
    img: IMAGES.pending,
    color: '#81D3F8'
  },
  succeeded: {
    text: '成功',
    img: IMAGES.succeeded,
    color: '#95F204'
  },
  scheduled: {
    text: '成功',
    img: IMAGES.succeeded,
    color: '#95F204'
  },
  settled: {
    text: '成功',
    img: IMAGES.succeeded,
    color: '#95F204'
  },
  reversed: {
    text: '退回',
    img: IMAGES.reversed,
    color: '#FFFF00'
  },
  expired: {
    text: '超时',
    img: IMAGES.expired,
    color: '#EC808D'
  },
  canceled: {
    text: '已取消',
    img: IMAGES.canceled,
    color: '#AAAAAA'
  },
  denied: {
    text: '审核拒绝',
    img: IMAGES.denied,
    color: '#C280FF'
  },
  failed: {
    text: '失败',
    img: IMAGES.failed,
    color: '#EC808D'
  },
  waiting: {
    text: '等待到账',
    img: IMAGES.waiting,
    color: '#F59A23'
  }
}
const typeMaps = {
  deposit: '充值',
  withdrawal: '提现',
  game_transfer: '转账',
  job: '赠金'
}

const ClickBox = styled(CenterFlex)`
  height: 30px;
`
const AccountLogIcon = styled.img`
  width: 48px;
  height: 48px;
  margin-right: 10px;
`
const Copy = styled.img`
  width: 100%;
  max-width: 13px;
  margin-left: 7px;
  margin-right: 2px;
`
//资金明细内容Box
export const AccountContentBox = ({
  id,
  subject,
  amount,
  order_no,
  status = 'succeeded',
  created,
  original,
  failure_msg,
  setDetailClick,
  filters,
  ...props
}) => {
  const dispatch = useDispatch()
  return (
    <Detail>
      <LogTitleBox>
        <BetweenFlex height="30px">
          <CommonSpan color="#aaa" fontSize="12px">
            {order_no || id}

            <CommonSpan
              onClick={() => {
                copyTextToClipboard(order_no || id)
                Toast.success('复制成功')
              }}
            >
              <Copy src={IMAGES.copy} />
              复制
            </CommonSpan>
          </CommonSpan>

          {statusMaps[status] && (
            <CommonSpan color={statusMaps[status]?.color} fontSize="12px">
              {statusMaps[status]?.text || status}
            </CommonSpan>
          )}
        </BetweenFlex>
      </LogTitleBox>
      <BetweenFlex mt="2">
        <Flex alignItems="center">
          {statusMaps[status] && (
            <AccountLogIcon src={statusMaps[status]?.img} />
          )}
          <Flex flexDirection="column">
            <CommonSpan
              color="#aaa"
              style={{
                width: '150px',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis'
              }}
            >
              {/* {subject} */}
              {typeMaps[filters.type]}
              {amount}元
            </CommonSpan>
            <CommonSpan color="#aaa" fontSize="12px" mt="5px">
              {formatDateTime(created)}
            </CommonSpan>
          </Flex>
        </Flex>
        <CommonSpan color="active" fontWeight="700" fontSize="16px">
          ￥{amount}
        </CommonSpan>
      </BetweenFlex>
      <Flex style={{ padding: '6px 0' }}>
        {'job' !== filters.type ? (
          <CommonSpan fontSize="12px">
            失败原因： {failure_msg ? failure_msg : '无'}
          </CommonSpan>
        ) : (
          <CommonSpan fontSize="12px">{subject}</CommonSpan>
        )}
      </Flex>
      {(status === 'pending' || status === 'waiting') &&
        props.object === 'recharge' && (
          <BetweenFlex height="40px" style={{ borderTop: '1px solid #1b1c20' }}>
            <ClickBox
              onClick={() => {
                dispatch(cancel(original.id))
                  .then(() => {
                    Toast.success('取消成功!')
                  })
                  .catch(error => {
                    error && Toast.fail(error.message || '错误')
                  })
              }}
            >
              <CommonSpan fontSize="12px">取消</CommonSpan>
            </ClickBox>
            <ClickBox
              onClick={() => {
                setDetailClick({
                  subject,
                  amount,
                  order_no,
                  status,
                  created,
                  props,
                  original
                })
              }}
            >
              <CommonSpan active fontSize="12px">
                订单详情
              </CommonSpan>
            </ClickBox>
          </BetweenFlex>
        )}
    </Detail>
  )
}

//投注记录内容Box
export const BetContentBox = ({
  bet_content,
  platform,
  valid_amount,
  ...props
}) => (
  <BetContenLayout {...props}>
    <CommonSpan color="silver" fontSize="12px">
      {platform}
    </CommonSpan>

    <Flex flexDirection="column" alignItems="flex-end">
      <CommonSpan active>￥{valid_amount}</CommonSpan>
      <CommonSpan fontSize="12px" color="silver" mt="1">
        支出
      </CommonSpan>
    </Flex>
  </BetContenLayout>
)

// CardBox
export const CardBox = styled(Flex)`
  padding: 10px;
  background-color: ${p => p.theme.colors.navy};
  border-radius: 12px;
  flex-direction: column;
  ${space};
  ${color};
  ${layout};
`

export default Box

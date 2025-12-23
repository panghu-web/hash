import React, { useState, useRef, useEffect, useMemo } from 'react';
import styled from 'styled-components';
import { navigate } from '@reach/router';
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import LotteryNumbers from './LotteryNumbers';
import EmptyBox from './EmptyBox';
import ActivityContent from './ActivityContent';
import Rules from './Rules';
import { StartFlex, CenterFlex, BetweenFlex, Button, Text } from 'components/El';
import Icon2 from 'components/IconFont2'
import FillImg from '../../../components/Img'
import useModal from 'hooks/useModal';
import useGamePublicState from 'hooks/useGamePublicState'
import { setVisible } from 'slices/ui'
import MessageModel from '../../../components/model/MessageModel'
import { TableContent } from './WinnerList';
import { LotteryLogs } from './LotteryNumbers';
import { getLocalCache, removeLocalCache } from 'utils'
import useFormatBlockData from 'hooks/useFormatBlockData'

const Container = styled.div`
  box-sizing: border-box;
  width: 100%;
  background-color: #fff;
`;

const STATIC_IMAGES = {
  'bg_h5': require('../../../assets/img/discount/zh/LuckyArrange5/bg.jpg'),
  'prize_pc': require('../../../assets/img/discount/zh/LuckyArrange5/prize_pc.png'),
  'title_left': require('../../../assets/img/discount/zh/LuckyArrange5/title_left.png'),
  'title_right': require('../../../assets/img/discount/zh/LuckyArrange5/title_right.png'),
}

const Title = styled(CenterFlex)`
  height: auto;
  &::before {
    content: '';
    display: block;
    background-image: url(${STATIC_IMAGES['title_left']});
    background-repeat: no-repeat;
    background-size: 100%;
    width: 24px;
    height: 12px;
    margin-right: 8px;
  }
  &::after {
    content: '';
    display: block;
    background-image: url(${STATIC_IMAGES['title_right']});
    background-repeat: no-repeat;
    background-size: 100%;
    width: 24px;
    height: 12px;
    margin-left: 8px;
  }
`;

const Refresh = styled(Icon2)`
  ${props => props.refresh && `animation: rot_test 1s linear infinite;`}
  @keyframes rot_test {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }
`

export const TitleCustom = ({title = ''}) => {
  const { t } = useTranslation();
  return (
    <Title>
      <Text fontSize="16px" fontWeight="600" color="active">
        {t(title)}
      </Text>
    </Title>
  )
}

const FooterButtons = ({ publicState, data = [] }) => {
  const { handleOpenModal } = useModal();
  const { nextPeriods } = useFormatBlockData({ publicState })
  const list = useMemo(() => {
    const current = [{ id: nextPeriods, periods: nextPeriods, last_pl35_num: '' }]
    return [...current, ...data]
  }, [data, nextPeriods])
  return (
    <CenterFlex height="auto" padding="10px 12px 0 12px" style={{ gap: '15px' }}>
      <Button
          height="40px"
          width="30%"
          color="active"
          fontSize="14px"
          bg="#e1f1ff"
          borderRadius="8px"
          onClick={() => handleOpenModal('WinningLog', { title: '您的奖票记录', data: list })}
        >奖票记录</Button>
        <Button
          height="40px"
          width="30%"
          color="#fff"
          fontSize="14px"
          bg="active"
          borderRadius="8px"
          onClick={() => navigate('/user/recharge')}
        >立即充值获取奖票</Button>
    </CenterFlex>
  )
}

const componentMap = {
  WinnersList: TableContent,
  LotteryLogs: LotteryLogs
}

const LuckyArrange5 = ({ current = {} }) => {
  const dispatch = useDispatch()
  const { t } = useTranslation();
  const { handleOpenModal } = useModal()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { lotteryGamesMap } = useSelector(state => state.lottery)
  const data = lotteryGamesMap['排列35'] || {}
  const publicState = useGamePublicState({ data })
  const show = visible && componentMap?.hasOwnProperty(type)
  const Component = componentMap[type]
  const { title = '温馨提示', styles = {} } = extra
  const { lotteryDrawData = [] } = publicState
  const [loading, setLoading]  = useState(false)
  const boxRef  = useRef()
  const boxRef2  = useRef()
  const handleRefresh = async () => {
    try {
      setLoading(true)
      await boxRef.current?.reload()
      await boxRef2.current?.reload()
      setLoading(false)
    } catch (error) {
      setLoading(false)
    }
  }
  useEffect(() => {
    const activeDone = getLocalCache('pl35_active_done')
    if (activeDone === 'done') {
      handleOpenModal('ConfirmDialog', {
          okText: '我知道了',
          content: '本期奖票已经派发完毕，请您耐心等待开奖，预祝您中大奖！',
          closeOnAction: false,
          onConfirm: () => {
            removeLocalCache('pl35_active_done')
          }
      })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <Container>
      <StartFlex position="relative" height="auto" style={{zIndex: 1}}>
         <FillImg src={STATIC_IMAGES.bg_h5} style={{ width: '100%', height: 'auto' }}/>
         <CenterFlex
          flexDirection="column"
          position="absolute"
          right="0"
          top="20px"
          width="auto"
          height="auto"
          padding="8px 6px"
          bg="active"
          borderTopLeftRadius="8px"
          borderBottomLeftRadius="8px"
          style={{ cursor: 'pointer' }}
          onClick={() => handleRefresh()}
         >
            <Refresh
              className={'icon-shuaxin1'}
              color="#fff"
              style={{ fontSize: 12 }}
              refresh={loading}
            />
            <Text color="#fff" fontSize="12px" lineHeight="1.2">{t('刷')}</Text>
            <Text color="#fff" fontSize="12px" lineHeight="1.2">{t('新')}</Text>
         </CenterFlex>
      </StartFlex>
      <StartFlex flexDirection="column" position="relative" height="auto" padding="0 12px" style={{zIndex: 2}}>
        <CenterFlex flexDirection="column" height="auto" padding="10px" mt="10px" bg="#f6f9fe" borderRadius="8px">
          <BetweenFlex height="auto" style={{ gap: '10px'}}>
            <LotteryNumbers ref={boxRef2} publicState={publicState} />
            <EmptyBox ref={boxRef} publicState={publicState} />
          </BetweenFlex>
          <FooterButtons publicState={publicState} data={lotteryDrawData.map(i => { return {...i}})} />
          <FillImg  src={STATIC_IMAGES.prize_pc} style={{ width: '100%', height: 'auto' }}/>
        </CenterFlex>
  
        <ActivityContent />
        <Rules />
      </StartFlex>
      
      {show && (
        <MessageModel
          mask={show}
          model={show}
          title={title}
          buttonShow={false}
          Contents={Component}
          extra={extra}
          hideMaskClick={() => {
            dispatch(setVisible(false))
          }}
          hideClick={() => {
            dispatch(setVisible(false))
          }}
          style={{
            height: 'auto',
            maxWidth: '360px',
            background: '#fff',
            ...styles
          }}
        />
      )}
    </Container>
  );
};

export default LuckyArrange5;

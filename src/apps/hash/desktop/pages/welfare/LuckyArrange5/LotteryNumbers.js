import React, { useRef, forwardRef, useImperativeHandle } from 'react';
import styled from 'styled-components';
import Countdown from 'react-countdown';
import { useTranslation } from 'react-i18next'
import { StartFlex, BetweenFlex, CenterFlex, Text, Button } from 'components/El';
import Icon2 from 'components/IconFont2'
import useModal from 'hooks/useModal'
import useFormatBlockData from 'hooks/useFormatBlockData'
import PrizeSection from './PrizeSection';

const STATIC_IMAGES = {
  0: require('../../../assets/img/discount/zh/LuckyArrange5/0.png'),
  1: require('../../../assets/img/discount/zh/LuckyArrange5/1.png'),
  2: require('../../../assets/img/discount/zh/LuckyArrange5/1.png'),
  3: require('../../../assets/img/discount/zh/LuckyArrange5/3.png'),
  4: require('../../../assets/img/discount/zh/LuckyArrange5/4.png'),
  5: require('../../../assets/img/discount/zh/LuckyArrange5/5.png'),
  6: require('../../../assets/img/discount/zh/LuckyArrange5/6.png'),
  7: require('../../../assets/img/discount/zh/LuckyArrange5/7.png'),
  8: require('../../../assets/img/discount/zh/LuckyArrange5/8.png'),
  9: require('../../../assets/img/discount/zh/LuckyArrange5/9.png'),
}

const STATIC_IMAGES2 = {
  countdown_bg: require('../../../assets/img/discount/zh/LuckyArrange5/countdown_bg.png')
}

const NumbersWrapper = styled.div`
  flex-direction: column;
  width: 100%;
  border-radius: 8px;
  text-align: center;
  background-color: #fff;
  box-shadow: 0 0 12px 0 #cfdff0;
  overflow: hidden;
`;

const CountdownView = styled(BetweenFlex)`
  height: 48px;
  padding: 0 0 0 12px;
  background-image: url(${STATIC_IMAGES2['countdown_bg']});
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
`;

const Ball = styled(CenterFlex)`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-image: url(${props => STATIC_IMAGES[props.num]});
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100%;
  box-shadow: 0 3px 6px 0 rgba(0, 0, 0, 0.2);
`;

const BallText = styled(Text)`
  font-family: "D-DIN-PRO";
  font-size: 24px;
  font-weight: 600;
  color: #575e71;
`;

const BallSmall = styled(CenterFlex)`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-image: url(${props => STATIC_IMAGES[props.num]});
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100%;
  box-shadow: 0 3px 4px 0 rgba(0, 0, 0, 0.2);
  opacity: 0.3;
`;

const BallSmallText = styled(Text)`
  font-family: "D-DIN-PRO";
  font-size: 12px;
  font-weight: 600;
  color: #575e71;
`;

export const LotteryLogs = (props) => {
  const { t } = useTranslation()
  const { extra = {}} = props
  const { data = []} = extra
  return(
    <StartFlex
      flexDirection="column"
      height="auto"
      padding="6px 12px"
      bg="#f6f9fe"
      borderRadius="8px"  
    >
      {data.map((item, index) => (
        <BetweenFlex height="auto" padding="6px 0" key={index}>
          <Text fontSize="14px" color="#575e71">{t(`第${item.periods}期`)}</Text>
          {item['last_pl35_num'] && item['last_pl35_num'].split('').map((num, idx) => (
          <BallSmall num={num} key={idx}>
            <BallSmallText>{num}</BallSmallText>
          </BallSmall>
        ))}
        </BetweenFlex>
      ))}
      
    </StartFlex>
  )
}

const LotteryNumbers = forwardRef(({ publicState }, ref) => {
  const { t } = useTranslation()
  const { handleOpenModal } = useModal()
  const {
    nextPeriods,
    preIndex,
    nextDate = 0,
    preNumCodes = [],
    isTimeout
  } = useFormatBlockData({ publicState })
  const { lotteryDrawData } = publicState
  const boxRef = useRef()

  // 暴露给父组件调用
  useImperativeHandle(ref, () => ({
    reload: boxRef.current?.reload
  }))

  return (
    <NumbersWrapper>
      <CountdownView>
        <CenterFlex flex="1">
          {preIndex && <Text fontSize="14px" color="#575e71">{t(`第${preIndex?.slice?.(-10)}期`)}</Text>}
        </CenterFlex>
        <CenterFlex flexDirection="column" flex="1"> 
          {nextPeriods && <Text fontSize="12px" color="#fff">{t(`距${nextPeriods}期开奖`)}</Text>}
          <CenterFlex height="auto">
            {nextDate && (
              <Countdown
                date={nextDate}
                onComplete={() => {
                }}
                renderer={time => {
                  const { hours, minutes, seconds } = time
                  return (
                    <CenterFlex height="auto">
                      <StartFlex
                        width="auto"
                        height="auto"
                        padding="0 4px"
                        bg="#fff"
                        color="active"
                        fontSize="12px"
                        borderRadius="4px"
                      >{hours < 10 ? `0${hours}` : hours}</StartFlex>
                      <Text color="#fff" fontSize="14px">&nbsp;时&nbsp;</Text>
                      <StartFlex
                        width="auto"
                        height="auto"
                        padding="0 4px"
                        bg="#fff"
                        color="active"
                        fontSize="12px"
                        borderRadius="4px"
                      >{minutes < 10 ? `0${minutes}` : minutes}</StartFlex>
                      <Text color="#fff" fontSize="14px">&nbsp;分&nbsp;</Text>
                      <StartFlex
                        width="auto"
                        height="auto"
                        padding="0 4px"
                        bg="#fff"
                        color="active"
                        fontSize="12px"
                        borderRadius="4px"
                      >{seconds < 10 ? `0${seconds}` : seconds}</StartFlex>
                      <Text color="#fff" fontSize="14px">&nbsp;秒&nbsp;</Text>
                    </CenterFlex>
                  )
                }}
              />
            )}
          </CenterFlex>
        </CenterFlex>
      </CountdownView>
      <BetweenFlex height="auto" padding="10px 12px" style={{ justifyContent: 'space-around' }}>
        {(isTimeout || preNumCodes.length === 0) && ( 
          <CenterFlex
            height="auto"
            minHeight="64px"
            color="#6476a0"
            fontSize="20px"
            padding="5px 0"
          >
            正在开奖中...
          </CenterFlex>
        )}
        {!isTimeout && preNumCodes.length > 0 && preNumCodes.map((item, idx) => (
          <Ball num={item.value} key={idx}>
            <BallText>{item.value}</BallText>
          </Ball> 
        ))}
         {lotteryDrawData?.length > 0 && (
          <Button
            width="20px"
            height="44px"
            bg="transparent"
            onClick={() => handleOpenModal('LotteryLogs', { title: '近7期开奖结果', data: lotteryDrawData.map(i => { return {...i}}) })}
          >
            <Icon2 className={'icon-xl'} color={'#909fbb'} style={{ fontSize: 14 }}/>
          </Button>
         )}
        
      </BetweenFlex>
      <CenterFlex height="auto" padding="3px 12px 10px 12px">
        <PrizeSection ref={boxRef} prePeriods={preIndex}/>
      </CenterFlex>
    </NumbersWrapper>
  );
})

export default LotteryNumbers;

import React, { useEffect, useState, useMemo, forwardRef, useImperativeHandle } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next'
import { StartFlex, CenterFlex, Text } from 'components/El';
import { TitleCustom } from './index';
import WinnerList from './WinnerList';
import useLuckyArrange from 'hooks/useLuckyArrange'

const Section = styled(StartFlex)`
  flex-direction: column;
  padding: 10px 0 0 0;
  border-radius: 8px;
  background-color: #f6f9fe;
`;

const Title = styled(CenterFlex)`
  color: #fff;
  font-size: 14px;
  padding: 3px 0;
  margin-top: 6px;
  background-image: linear-gradient(to right, rgba(246, 81, 81, 0), #f65151 50%, rgba(246, 81, 81, 0));
`;
const Price = styled(Text)`
  font-family: "D-DIN-PRO";
  color: #f65151;
  font-size: 64px;
  font-weight: 600;
  line-height: 1.1;
`;

const levelMap = {
    '0': '未中奖',
    '1': '一等奖',
    '2': '二等奖',
    '3': '三等奖',
    '4': '四等奖',
    '5': '五等奖'
}

const PrizeSection = forwardRef(({ prePeriods }, ref) => {
  const { t } = useTranslation();
  const { getPlActivityLogs } = useLuckyArrange()
  const [data, setData] = useState([])
  const getLogs = async() => {
      const list = await getPlActivityLogs({ filters: { status: 'settled', periods: prePeriods, level_in: [1,2,3,4,5] }})
      const filterList = list.filter(item => item.username)
      setData(filterList)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }
    // 暴露给父组件调用
    useImperativeHandle(ref, () => ({
      reload: getLogs
    }))
    useEffect(() => {
      if (prePeriods) { getLogs() }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [prePeriods])
  const winners = useMemo(() => {
    const sortData = data.sort((a, b) => a.level - b.level)
    return sortData.length > 0 ? sortData[0] : {}
  }, [data])
  return (
    <Section>
      <TitleCustom title="中奖名单" />
      <Title>{t(levelMap[winners?.level])}</Title>
      <Price>{winners?.amount || '0.00'}<Text fontSize="14px" color="#575e71">{t('元')}</Text></Price>
      <Text fontSize="14px" color="#575e71">{t('中奖用户')}：<Text fontSize="14px" color="active">{winners?.username || ''}</Text></Text>
      <WinnerList data={data} />
    </Section>
  );
})

export default PrizeSection;

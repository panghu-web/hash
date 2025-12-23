import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next'
import { StartFlex, BetweenFlex, Text } from 'components/El';
import { TitleCustom } from './index';

const Content = styled.div`
  flex-direction: column;
  width: 100%;
  margin-top: 10px;
  padding: 12px;
  border-radius: 8px;
  text-align: center;
  background-color: #fff;
  box-shadow: 0 0 12px 0 #cfdff0;
  overflow: hidden;

  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 8px;

    th, td {
      border: 1px solid #eee;
      padding: 6px;
      font-size: 12px;
      text-align: center;
    }
  }
`;
const TableView = styled(StartFlex)`
  flex-direction: column;
  height: auto;
  margin-top: 10px;
  border: 1px solid ${(p) => p.theme.colors.active};
  border-radius: 8px;
  overflow: hidden;
`
const Row = styled(BetweenFlex)`
`;

const Cell = styled(Text)`
  padding: 10px 0;
  text-align: center;
  font-size: 16px;
  color: #ffffff;
`;
const Cell2 = styled(Text)`
  height: 34px;
  padding: 6px 0;
  text-align: center;
  font-size: 14px;
  color: #575e71;
  border-bottom: 1px solid #e7ebf9;
  &:last-child {
    border-bottom: none;
    border-left: 1px solid #e7ebf9;
  }
`;

const RuleItem = styled(StartFlex)`
  flex-direction: column;
  align-items: flex-start;
  margin-top: 10px;
  text-align: left;
`;

const rows = [
  { amount: '', tickets: '', level: '一等奖', bonus: '10000', flow: '' },
  { amount: '', tickets: '每充值200 CNY(U和T自动换算)可获得一张奖票', level: '二等奖', bonus: '500', flow: '' },
  { amount: '', tickets: '', level: '三等奖', bonus: '100', flow: '1倍' },
  { amount: '', tickets: '', level: '四等奖', bonus: '20', flow: '' },
  { amount: '', tickets: '', level: '五等奖', bonus: '5', flow: '' },
];
const ActivityContent = () => {
  const { t } = useTranslation()
  return (
    <Content>
      <TitleCustom title="活动内容"></TitleCustom>
      <TableView>
        <Row bg="active">
          {/* <Cell width="25%">{t('当期单笔')}<br/>{t('充值金额')}</Cell> */}
          {/* <Cell width="40%">{t('奖票')}<br/>{t('数量')}</Cell> */}
          <Cell width="50%">{t('奖励等级')}<br/>{t('及奖金')}</Cell>
          <Cell width="50%">{t('提现')}<br/>{t('流水')}</Cell>
        </Row>

        {rows.map((item, index) => (
          <Row key={index}>
            {/* <Cell2 width="25%">{item.amount}</Cell2> */}
            {/* <Cell2 width="40%">{item.tickets}</Cell2> */}
            <Cell2 width="50%">{t(item.level)} {item.bonus}</Cell2>
            <Cell2 width="50%">{item.flow}</Cell2>
          </Row>
        ))}
      </TableView>
      <RuleItem>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('1、每充值200 CNY(U和T自动换算)可获得一张奖票')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('2、关于汇率：USDT、TRX以平台实时汇率为准，如有波动，请以最终支付金额为准。')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('3、案例：')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('例1：单笔充值200，可获得1张奖票')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('例2：单笔充值2100，可获得10张奖票')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('例3：单笔充值20000，可获得100张奖票')}</Text>
      </RuleItem>
    </Content>
  );
}

export default ActivityContent;

import React from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next'
import { StartFlex, Text } from 'components/El';
import { TitleCustom } from './index';

const Wrapper = styled.div`
  flex-direction: column;
  width: 100%;
  margin: 12px 0;
  padding: 12px;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0 0 12px 0 #cfdff0;
  overflow: hidden;
`;

const RuleItem = styled(StartFlex)`
  flex-direction: column;
  align-items: flex-start;
  margin-top: 4px;
  text-align: left;
`;

const Rules = () => {
  const { t } = useTranslation();
  return (
    <Wrapper>
      <TitleCustom title="活动规则"></TitleCustom>
      {[
        '1、充值成功即送幸运排列五奖票，每期总计10万张票，先到先得。',
        '2、单笔充值200元即可获得奖票，充值金额越多，奖票数量越多，中奖几率越大。',
        '3、当日所排序的“排列五”奖票，未开奖前为当期奖期号，开奖后将视为下期的奖期号。',
        '4、排列五活动开奖时间为每日北京时间21：10开奖。',
        '5、彩金将在每日开奖后，发放到中心钱包，彩金仅需“一倍流水”即可出款。',
        '6、当期单笔充值成功获得的奖票，次期清零。',
        '7、任何用户或团体以不正常的方式进行套取优惠彩金，平台方保留在不通知的情况下冻结或关闭相关账户的权力，并不退还款项，且用户会被列入黑名单。',
        '8、为避免文字理解差异，最终解释权归本站所有',
      ].map((rule, idx) => (
        <RuleItem key={idx} >
          <Text fontSize="14px" color="#575e71" lineHeight="22px">{t(rule)}</Text>
        </RuleItem>
      ))}
      <RuleItem>
        <Text fontSize="14px" color="active" lineHeight="22px">{t('一等奖：所有奖票与开奖号码按顺序5个号码全中')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('（例如：开奖号码为：93827，则排列的中奖号码为：93827）')}</Text>
      </RuleItem>
      <RuleItem>
        <Text fontSize="14px" color="active" lineHeight="22px">{t('二等奖：所有奖票与开奖号码后4个号码相同且顺序一致')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('（例如：开奖号码为：93827，则排列的最后4位中奖号码为：3827）')}</Text>
      </RuleItem>
      <RuleItem>
        <Text fontSize="14px" color="active" lineHeight="22px">{t('三等奖：所有奖票与开奖号码后3个号码相同且顺序一致')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('（例如：开奖号码为：93827，则排列的最后3位中奖号码为：827）')}</Text>
      </RuleItem>
      <RuleItem>
        <Text fontSize="14px" color="active" lineHeight="22px">{t('四等奖：所有奖票与开奖号码后2个号码相同且顺序一致')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('（例如：开奖号码为：93827，则排列的最后2位中奖号码为：27）')}</Text>
      </RuleItem>
      <RuleItem>
        <Text fontSize="14px" color="active" lineHeight="22px">{t('五等奖：所有奖票与开奖号码后1个号码相同')}</Text>
        <Text fontSize="14px" color="#575e71" lineHeight="22px">{t('（例如：开奖号码为：93827，则排列的最后1位中奖号码为：7）')}</Text>
      </RuleItem>
    </Wrapper>
  );
}

export default Rules;

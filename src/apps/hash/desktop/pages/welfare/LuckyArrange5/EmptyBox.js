import React, { useEffect, useState, useMemo, forwardRef, useImperativeHandle } from 'react';
import styled from 'styled-components';
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next';
import { StartFlex, CenterFlex, BetweenFlex, Text, Button } from 'components/El';
import Icon2 from 'components/IconFont2'
import FillImg from '../../../components/Img'
import useModal from 'hooks/useModal';
import useFormatBlockData from 'hooks/useFormatBlockData'
import useLuckyArrange from 'hooks/useLuckyArrange'


const STATIC_IMAGES = {
  'title_left': require('../../../assets/img/discount/zh/LuckyArrange5/title_left.png'),
  'title_right': require('../../../assets/img/discount/zh/LuckyArrange5/title_right.png'),
  'empty': require('../../../assets/img/discount/zh/LuckyArrange5/empty.png'),
}

const Box = styled.div`
  flex-direction: column;
  width: 100%;
  height: 328px;
  padding: 12px;
  border-radius: 8px;
  text-align: center;
  background-color: #fff;
  box-shadow: 0 0 12px 0 #cfdff0;
  overflow: hidden;
`;

const EmptyTitle = styled(CenterFlex)`
  height: auto;
  &::before {
    content: '';
    display: block;
    background-image: url(${STATIC_IMAGES['title_left']});
    background-position: center;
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
    background-position: center;
    background-repeat: no-repeat;
    background-size: 100%;
    width: 24px;
    height: 12px;
    margin-left: 8px;
  }
`;

const TableView = styled(StartFlex)`
  flex-direction: column;
  height: auto;
  margin-top: 10px;
  border: 1px solid #cfdff0;
  border-radius: 8px;
  overflow: hidden;
`
const Row = styled(BetweenFlex)`
  padding: 9px 0;
`;

const Cell = styled(Text)`
  flex: 1;
  text-align: center;
  font-size: 12px;
  color: ${(p) => p.color || '#909fbb'};
`;
const EmptyBox = forwardRef(({ publicState }, ref) => {
  const { t } = useTranslation();
  const { id } = useSelector(state => state.user)
  const { handleOpenModal } = useModal();
  const { statusMap, getPlActivityLogs2, getPlActivityRechargesCount } = useLuckyArrange()
  const [data, setData] = useState([])
  const [total, setTotal] = useState(0)
  const [count, setCount] = useState([])

 const { preIndex, nextPeriods } = useFormatBlockData({ publicState })
  const getLogs = async () => {
    const res = await getPlActivityLogs2({ filters: { user_id: id, periods: nextPeriods }})
     setData(res?.data || [])
    setTotal(res?.count || 0)
    const total = await getPlActivityRechargesCount()
    setCount(total)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }
  // 暴露给父组件调用
  useImperativeHandle(ref, () => ({
    reload: getLogs
  }))
  
  useEffect(() => {
    if  (preIndex) {
      getLogs()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preIndex])
  const list = useMemo(() => {
    if (data.length <= 5) return data
    return data.slice(0, 5)
  }, [data])
  return ( 
    <Box>
      <EmptyTitle>
        <Text fontSize="16px" color="#575e71">
          {t('您有')} <Text fontSize="16px" color="active">{total}</Text> {t('张未开奖奖票')}
        </Text>
      </EmptyTitle>
      <CenterFlex height="auto">
        <Text fontSize="12px" color="#909fbb">
          {t('当期充值金额')} <Text fontSize="12px" color="active">{count}</Text> {t('元')}
        </Text>
      </CenterFlex>
      {data.length > 0 && (
        <TableView>
          <Row bg="#e7ebf9">
            <Cell color="#575e71">{t('序号')}</Cell>
            <Cell color="#575e71">{t('奖票号码')}</Cell>
            <Cell color="#575e71">{t('状态')}</Cell>
          </Row>
          {list.map((item, index) => (
            <Row key={index}>
              <Cell>{index+1}</Cell>
              <Cell color="#575e71">{item.bet_content || ''}</Cell>
              <Cell>{t(statusMap[item.status])}</Cell>
            </Row>
          ))}
          <Button
            width="100%"
            height="32px"
            bg="#e7ebf9"
            color="active"
            fontSize="12px"
            borderRadius="0px"
            onClick={() => handleOpenModal('PrizeDrawLog', { title: '我的奖票', nextPeriods })}
          >{t('更多奖票')}<Icon2 className="icon-jiantou_you" color={'#909fbb'} style={{ fontSize: 8, marginLeft: 10 }}/></Button>
        </TableView>
      )}
      {data.length === 0 && (<FillImg  src={STATIC_IMAGES.empty} style={{ width: '170px', height: 'auto' }}/>)}
      
    </Box>
  );
})

export default EmptyBox;

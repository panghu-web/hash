import React, { useState, useMemo, useEffect } from 'react';
import styled from 'styled-components';
import { navigate } from '@reach/router';
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Pagination } from 'antd-mobile';
import { StartFlex, CenterFlex, BetweenFlex, Button, Text } from 'components/El';
import Icon2 from 'components/IconFont2'
import Select from 'components/Select'
import NoData from 'components/NoData';
import TableSkeleton from 'components/TableSkeleton'
import useLuckyArrange from 'hooks/useLuckyArrange'

const STATIC_IMAGES = {
  0: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/0.png'),
  1: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/1.png'),
  2: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/1.png'),
  3: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/3.png'),
  4: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/4.png'),
  5: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/5.png'),
  6: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/6.png'),
  7: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/7.png'),
  8: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/8.png'),
  9: require('apps/hash/mobile/assets/img/discount/zh/LuckyArrange5/9.png'),
}

const Box = styled(StartFlex)`
  position: relative;
  flex-direction: column;
  height: 60vh;
  padding: 12px 12px 60px 12px;
`;

const BallSmall = styled(CenterFlex)`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-image: url(${props => STATIC_IMAGES[props.num]});
  background-position: center;
  background-repeat: no-repeat;
  background-size: 100%;
  box-shadow: 0 3px 4px 0 rgba(0, 0, 0, 0.2);
`;

const BallSmallText = styled(Text)`
  font-family: "D-DIN-PRO";
  font-size: 12px;
  font-weight: 600;
  color: #575e71;
`;

const TableView = styled(StartFlex)`
  flex-direction: column;
  height: auto;
  border: 1px solid #cfdff0;
  border-radius: 8px;
  overflow: hidden;
`
const ScrollView  = styled.div`
  width: 100%;
  height: 100%;
  min-height: 100px;
  max-height: 300px;
  overflow-y: auto;
  overflow-x: hidden;
`;
const Row = styled(BetweenFlex)`
  height: auto;
  padding: 7px 0;
`;

const Cell = styled(Text)`
  flex: 1;
  text-align: center;
  font-size: 12px;
  color: ${(p) => p.color || '#909fbb'};
`;

const PaginationBox = styled(Pagination)`
  padding: 0 20px;
  .am-pagination-wrap {
    font-size: 14px;
  }
  .am-button {
    height: 34px;
    line-height: 34px;
    &::before {
      content: '';
      display: none;
    }
  }
`

const levelOptions = [
  { id: '', label: '全部状态', value: ''},
  { id: 'noprize', label: '未中奖', value: 'noprize'},
  { id: 'prize', label: '已中奖', value: 'prize'},
];

const levelMap = {
    '0': '未中奖',
    '1': '一等奖',
    '2': '二等奖',
    '3': '三等奖',
    '4': '四等奖',
    '5': '五等奖'
}

export default ({ extra = {}, hideClick }) => {
  const { t } = useTranslation()
  const { id } = useSelector(state => state.user)
  const { loading } = useSelector(state => state.discount)
  const { getPlActivityLogs2 } = useLuckyArrange()
  const { data = [] } = extra
  const [period, setPeriod] = useState(data[0]?.periods ||'');
  const [status, setStatus] = useState('');
  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const getLogs = async() => {
      const params = {  user_id: id }
      if (period) {
        params.periods = period
      }
      if (status === 'prize') {
        params.level_in = [1,2,3,4,5]
        params.status = 'settled'
      }
      if (status === 'noprize') {
        params.level = 0
        params.status = 'settled'
      }
      const res = await getPlActivityLogs2({ filters: { ...params }, page})
      setRows(res?.data || [])
      setTotal(res?.count || 0)
      // const res = await getPlActivityLogs2({ filters: {level_in: [1,2,3,4,5], status: 'settled', user_id: id, periods: period }})
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }
    useEffect(() => {
      getLogs()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [period, status, page])
  const options = useMemo(() => {
    return data.map(item => ({
      ...item,
      label: `${item.periods}期`,
      value: item.periods
    }))
  }, [data])
  const preNumCodes = useMemo(() => {
    const current = data.find(item => item.periods === period)
    return current?.last_pl35_num?.split('') || []
  }, [data, period])
  return (
      <Box>
          <BetweenFlex height="auto" padding="6px 30px">
              {period && <Text fontSize="12px" color="#575e71">{t(`第${period}期`)}</Text>}
              {preNumCodes.length > 0 && preNumCodes.map((item, idx) => (
                <BallSmall num={item} key={idx}>
                  <BallSmallText>{item}</BallSmallText>
                </BallSmall>
              ))}
              {preNumCodes.length === 0 && <StartFlex width="70%" height="auto" fontSize="12px" color="active">{t('正在开奖中...')}</StartFlex>}
          </BetweenFlex>
          <BetweenFlex height="auto" padding="6px 0">
              <StartFlex width="50%" height="auto">
                  <Select
                      options={options}
                      value={period}
                      placeholder="期号筛选"
                      style={{ width: '100%' }}
                      triggerStyle={{
                          height: '30px',
                          borderRadius: '6px',
                          backgroundColor: '#f2f7ff'
                      }}
                      dropdownStyle={{
                          top: '32px'
                      }}
                      placeholderStyle={{ fontSize: '12px' }}
                      renderItem={(item) => (
                          <Text fontSize="12px" color={period === item.value ? 'active' : '#aab7cf'}>{item.label}</Text>
                      )}
                      suffixIcon={() => <Icon2 className="icon-xl" color="#aab7cf" style={{ fontSize: 6, marginTop: 3}} />}
                      onChange={(val) => {
                          setPeriod(val)
                      }}
                      >
                  </Select>
              </StartFlex>
              <StartFlex width="48%" height="auto">
                  <Select
                      options={levelOptions}
                      value={status}
                      placeholder="全部状态"
                      style={{ width: '100%' }}
                      triggerStyle={{
                          height: '30px',
                          borderRadius: '6px',
                          backgroundColor: '#f2f7ff'
                      }}
                      dropdownStyle={{
                          top: '32px'
                      }}
                      placeholderStyle={{ fontSize: '12px' }}
                      renderItem={(item) => (
                          <Text fontSize="12px" color={status === item.value ? 'active' : '#aab7cf'}>{item.label}</Text>
                      )}
                      suffixIcon={() => <Icon2 className="icon-xl" color="#aab7cf" style={{ fontSize: 6, marginTop: 3}} />}
                      onChange={(val) => {
                          setStatus(val)
                      }}
                      >
                  </Select>
              </StartFlex>
          </BetweenFlex>
          {rows.length > 0 && (
              <TableView>
                <Row bg="#e7ebf9">
                    <Cell color="#575e71">{t('奖票号码')}</Cell>
                    <Cell color="#575e71">{t('状态')}</Cell>
                    <Cell color="#575e71">{t('中奖金额')}</Cell>
                </Row>
                <ScrollView> 
                    {!loading && rows.map((item, index) => (
                        <Row key={index}>
                            <Cell>{item.bet_content || ''}</Cell>
                            <Cell>{(item.status === 'pending' && item.level === 0) ? '未开奖' : levelMap[item.level]}</Cell>
                            <Cell color="active">{item.amount || '0.00'}</Cell>
                        </Row>
                    ))}
                    {loading && (<TableSkeleton lineCount={5} showHeaderSkeleton={false} />)}
                    {total > 0 && total / 100 > 1 && ( 
                    <PaginationBox
                      total={total ? Math.ceil(total / 100) : total}
                      current={page}
                      locale={{
                        prevText: (<Text color="#575e71" fontSize="12px">上一页</Text>),
                        nextText: (<Text color="#575e71" fontSize="12px">下一页</Text>),
                      }}
                      onChange={(p) => {
                        setPage(p)
                      }}
                    />     
                  )}
                </ScrollView>
                      
            </TableView>
          )}
          
               
          {rows.length === 0 && ( <NoData text="暂无记录" /> )}
          <CenterFlex
            flexDirection="column"
            height="60px"
            bg="#ffffff"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
            }}
          >
            <Button
              height="40px"
              width="48%"
              color="#fff"
              fontSize="14px"
              bg="active"
              borderRadius="8px"
              onClick={() => {
                  hideClick && hideClick()
                  navigate('/user/recharge')
              }}
              >{t('立即充值获取奖票')}</Button>
          </CenterFlex>
      </Box>
      
  )
}

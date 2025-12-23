import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import { Pagination } from 'antd-mobile';
import { StartFlex, BetweenFlex, Text } from 'components/El';
import useLuckyArrange from 'hooks/useLuckyArrange'
import TableSkeleton from 'components/TableSkeleton'

const TableView = styled(StartFlex)`
  position: relative;
  flex-direction: column;
  height: auto;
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

export default (props) => {
    const { t } = useTranslation()
    const { extra = {} } = props
    const { id } = useSelector(state => state.user)
    const { loading } = useSelector(state => state.discount)
    const { statusMap, getPlActivityLogs2 } = useLuckyArrange()
    const { nextPeriods } = extra
    const [data, setData] = useState([])
    const [total, setTotal] = useState(0)
    const [page, setPage] = useState(1)
    const getLogs = async () => {
      const res = await getPlActivityLogs2({ filters: { status: 'pending', user_id: id, periods: nextPeriods }, page})
      setData(res?.data || [])
      setTotal(res?.count || 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }
    useEffect(() => {
      getLogs()
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page])
    return (
        <TableView>
            <Row borderBottom="1px solid #e7ebf9">
                <Cell color="#575e71">{t('序号')}</Cell>
                <Cell color="#575e71">{t('奖票号码')}</Cell>
                <Cell color="#575e71">{t('状态')}</Cell>
            </Row>
            <ScrollView> 
                {!loading && data.map((item, index) => (
                    <Row key={index}>
                        <Cell>{(page - 1) * 100 + (index + 1)}</Cell>
                        <Cell color="#575e71">{item.bet_content || ''}</Cell>
                        <Cell>{t(statusMap[item.status])}</Cell>
                    </Row>
                ))}
                {loading && (<TableSkeleton lineCount={7} showHeaderSkeleton={false} />)}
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
    )
}

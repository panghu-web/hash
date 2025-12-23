import React, { useState, useMemo } from 'react';
import styled from 'styled-components';
import { useSelector } from 'react-redux'
import { StartFlex, BetweenFlex, CenterFlex, Text } from 'components/El';
import Icon2 from 'components/IconFont2'

// 容器
const Container = styled.div`
  width: 100%;
  margin-top: 10px;
  max-height: 330px;
  overflow: hidden;
  border: 1px solid #e7ebf9;
  border-radius: 8px;
`;

// 表头
const Header = styled(BetweenFlex)`
  flex-shrink: 0;
  position: sticky;
  top: 0;
  padding: 7px 10px;
  z-index: 2;
  background-color: #e7ebf9;
`;

// 当前用户
const CurrentUser = styled(BetweenFlex)`
  flex-shrink: 0;
  padding: 7px 10px;
  position: sticky;
  top: 32px; /* 表头高度 */
  z-index: 1;
  background-color: #f6f9fe;
`;

// 列表容器
const List = styled.div`
  overflow: hidden;
  width: 100%;
  height: 220px; /* 减去表头+当前用户行高度 */
  position: relative;
`;

// 列表内容
const ListContent = styled.div`
  display: flex;
  flex-direction: column;
  animation: scroll 20s linear infinite;

  @keyframes scroll {
    0% {
      transform: translateY(0);
    }
    100% {
      transform: translateY(-50%);
    }
  }
`;

// 单行
const Row = styled(BetweenFlex)`
  padding: 7px 10px;
  background-color: #fff;
`;

const levelMap = {
    '0': '未中奖',
    '1': '一等奖',
    '2': '二等奖',
    '3': '三等奖',
    '4': '四等奖',
    '5': '五等奖'
}

const TableContent = ({ data = [] }) => {
  const { id, username } = useSelector(state => state.user)
  // 当前用户
  const currentUser = useMemo(() => {
    const filterData = data.filter((i) => i.user_id === id)
    if (filterData.length > 1) {
      const sortData = filterData.sort((a, b) => a.level - b.level)
      return sortData[0]
    } else if (filterData.length === 1) {
      return filterData[0]
    } else {
      return { username: username, level: null, amount: null}
    }
  }, [data, id, username])
  return (
    <StartFlex flexDirection="column" height="auto">
      <Header>
        <Text color="#575e71" fontSize="12px" style={{ flex: 1 }}>会员账号</Text>
        <Text color="#575e71" fontSize="12px" style={{ flex: 1 }}>类型</Text>
        <Text color="#575e71" fontSize="12px" style={{ flex: 1 }}>中奖金额(元)</Text>
      </Header>
      <CurrentUser>
        <Text color="#f65151" fontSize="12px" style={{ flex: 1 }}>{currentUser.username}</Text>
        <Text color="#f65151" fontSize="12px" style={{ flex: 1 }}>{currentUser.level ? levelMap[currentUser.level] : '-' }</Text>
        <Text color="#f65151" style={{ flex: 1 }}>{currentUser.amount || '-'}</Text>
      </CurrentUser>
      <List>
        <ListContent>
          {[...data, ...data].map((item, index) => (
            <Row key={index}>
              <Text  style={{ flex: 1 }}>{item.username || '-'}</Text>
              <Text  style={{ flex: 1 }}>{levelMap[item.level]}</Text>
              <Text color="#e53935" style={{ flex: 1 }}>{item.amount || '0.00'}</Text>
            </Row>
          ))}
        </ListContent>
      </List>
    </StartFlex>
  );
}

export default function WinnerList({ data }) {
  
  const [visible, setVisible] = useState(false);

  return (
    <Container>
      {visible && <TableContent data={data}/>}
      {data.length > 0 && (
        <CenterFlex
          height="auto"
          padding="7px 12px"
          bg="#e7ebf9"
          style={{ cursor: 'pointer' }}
          onClick={() => setVisible(!visible)}
        >
          <Text color="#909fbb" fontSize="12px" mr="10px">{visible ? '收起' : '展开查看'}中奖名单</Text>
          <Icon2 className={visible ? 'icon-sl' : 'icon-xl'} color={'#909fbb'} style={{ fontSize: 8 }}/>
        </CenterFlex>
      )}
      
    </Container>
  );
}

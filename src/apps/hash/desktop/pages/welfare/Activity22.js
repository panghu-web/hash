import React, { useMemo, useState } from 'react'
import styled from 'styled-components'
import { navigate } from '@reach/router'
import FillImg from '../../components/Img'
import { genGetImageByKeyAndLang, formatDate } from 'utils'
import { Flex, StartFlex, CenterFlex, Button, ColumnFlex, Text } from 'components/El'
import LoadingButton from 'components/LoadingButton'
import { variant } from 'styled-system'
import { useTranslation } from 'react-i18next'
import { useSelector } from 'react-redux'
import useWelfareReceive from 'hooks/useWelfareReceive'
import useModal from 'hooks/useModal'
import TableSkeleton from 'components/TableSkeleton'


const ZH_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity22.jpg'),
}

const EN_IMAGES = {
  content: require('../../assets/img/discount/zh/Activity22.jpg')
}

const IMAGES = {
  zh: ZH_IMAGES,
  hk: ZH_IMAGES,
  en: EN_IMAGES
}

const getImageByKeyAndLang = genGetImageByKeyAndLang(IMAGES, ZH_IMAGES)

const Prismatic = styled.div`
  transform: rotate(-315deg);
  ${variant({
    prop: 'size',
    variants: {
      md: {
        width: '11px',
        height: '11px',
        background: `${props => props.theme.colors.active}`
      },
      small: {
        width: '5px',
        height: '5px',
        background: '#b1c3f1'
      }
    }
  })}
`
const TableWrapper = styled.div`
  border-bottom: 1px solid${props => props.theme.colors.active};
  border-left: 1px solid${props => props.theme.colors.active};
  border-right: 1px solid${props => props.theme.colors.active};
  border-radius: 8px;
  width: 100%;
  overflow: hidden;
  padding: -5px;
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`

const Th = styled.th`
  background-color: ${props => props.theme.colors.active};
  color: ${props => props.theme.colors.white};
  padding: 10px 12px;
  //border: 1px solid #d6e0ff;
  text-align: center;
`

const Td = styled.td`
  padding: 10px 12px;
  //border: 1px solid #eee;
  text-align: center;
`
const TdOne = styled(Td)`
  border-bottom: 1px solid #eee;
  border-right: none;
  border-left: none;
`
const TdTwo = styled(Td)`
  border-bottom: 1px solid #eee;
  border-left: none;
`
const TdThree = styled(Td)`
  border-bottom: 1px solid #eee;
  /* border-right: 1px solid #eee; */
  border-left: none;
`

const Buttons = styled(LoadingButton)`
  position: relative;
  width: auto;
  height: 30px;
  padding: 0 10px;
  margin: 0 auto;
  border-radius: 4px;
  font-size: 14px;
  color: ${({active, theme}) => active ? theme.colors.white : theme.colors.text};
  background-color: ${({active, theme}) => active ? theme.colors.active : theme.colors.default};
  &.active {
    ::before {
        content: "";
        position: absolute;
        right: -3px;
        top: -3px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background-color: ${({theme}) => theme.colors.info};
    }
  }
  
`


const statusMap = {
    0: '待完成',
    1: '可领取',
    2: '已领取'
}
const Title = ({ text }) => {
    const { t } = useTranslation()
    return (
      <CenterFlex
        style={{
        gap: '10px'
        }}
    >
        <Prismatic size="small" />
        <Prismatic size="md" />
        <Text margin="0" color="active" fontSize="20px">
            {t(text)}
        </Text>
        <Prismatic size="md" />
        <Prismatic size="small" />
    </CenterFlex>
    )
}

// 表格1
function RewardTable({ loading, data = [], onReceive }) {
  const [current, setCurrent] = useState(0)
  return (
    <TableWrapper>
      <Table>
        <thead>
          <tr>
            <Th>今日累充</Th>
            <Th>赠送彩金</Th>
            <Th>领取按钮</Th>
          </tr>
        </thead>
        <tbody>
           {data.map((item, index) => (
            <tr key={index}>
                <TdOne>{item.flow || '0'}</TdOne>
                <TdTwo>{item.amount || '0'}</TdTwo>
                <TdThree>
                    <Buttons
                      type="button"
                      loadingText="..."
                      loading={loading && current === index}
                      active={item.status === 1}
                      className={item.status === 1 ? "active" : ""}
                      onClick={() => {
                        setCurrent(index)
                        if (item.status === 1) {
                          onReceive && onReceive(item.flow)
                        }
                      }}
                  >{statusMap[item.status]}</Buttons>
                </TdThree>
            </tr>
         ))}
        </tbody>
      </Table>
    </TableWrapper>
  )
}

export default ({ current = {} }) => {
  const { t } = useTranslation()
  const { lang } = useSelector(state => state.user)
  const { handleOpenModalPromise } = useModal()
  const { loading, data = [], handleReceiveSubmit } = useWelfareReceive(current)
  const { mult_flow = 3, start_at } = current
  const isLoaded = useMemo(() => {
    return data.length === 0
  }, [data])
  return (
    <StartFlex flexDirection="column" style={{ alignItems: 'flex-start' }}>
      <FillImg src={getImageByKeyAndLang('content', lang)} />

      <ColumnFlex style={{ padding: '10px 12px 12px' }}>
        {/* <Flex height="auto">
          <Text color="text" fontSize="14px">
            {t('活动对象：')}
          </Text>
          <Text color="text" fontSize="14px">
            {t('全体哈希会员')}
          </Text>
        </Flex> */}
        <Flex height="auto">
          <Text minWidth="72px" color="text" fontSize="14px">
            {t('活动时间：')}
          </Text>
          <Text color="text" fontSize="14px">
            {formatDate(start_at)}起
          </Text>
        </Flex>
        <StartFlex position="relative" height="auto" padding="10px 0">
          {data.length  > 0 && (
             <RewardTable
              data={data}
              loading={loading}
              mult_flow={mult_flow}
              onReceive={(flow) => {
                handleOpenModalPromise({
                  type: 'ComfirmText',
                  extra: {
                    content: `领取赠送彩金金额需要${mult_flow}倍流水`
                  }
                }).then(() => {
                  handleReceiveSubmit(flow)
                })
              }}
            />
          )}
         {isLoaded && <TableSkeleton showHeaderSkeleton={true} />}
        </StartFlex>
        <ColumnFlex height="auto" padding="10px 0">
          <CenterFlex height="auto" style={{ gap: '10px' }}>
            <Button
              width="100%"
              color="#fff"
              height="40px"
              bg="active"
              fontSize="14px"
              borderRadius="8px"
              onClick={() => {
                navigate('/user/recharge')
              }}
            >{t('立即充值')}</Button>
          </CenterFlex>
        </ColumnFlex>
        <ColumnFlex height="auto">
          <Title text="优惠规则与条款" />

          <ColumnFlex height="auto" mt="8px">
            <Flex flexDirection="column" height="auto">
              <Text color="text" fontSize="14px">{t(`1.领取本活动彩金后，需完成所领取彩金的${mult_flow}倍流水要求即可出款。`)}</Text>
              {/* <Text color="text" fontSize="14px">{t('2.本活动为每日活动，但不能与首存优惠同时享有。')}</Text> */}
              <Text color="text" fontSize="14px">{t('2.平台严禁任何形式的对刷、套利等违规行为，我们将通过设备、IP、地址等信息进行核查，一经发现，将立即取消活动资格并封禁账号。')}</Text>
              <Text color="text" fontSize="14px">{t('3.哈希保留对本活动的最终解释权，以及在不另行通知的情况下进行调整的权利。')}</Text>
            </Flex>
          </ColumnFlex>
        </ColumnFlex>
      </ColumnFlex>
    </StartFlex>
  )
}

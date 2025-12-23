import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { StartFlex, Flex, BetweenFlex, CenterFlex, Text } from 'components/El'
import { setVisible } from 'slices/ui'
import { fetchWithdrawalsFlowByGame } from 'slices/withdrawal'
import MessageModel from 'components/MessageModel'
import CurrencyIcon from 'components/CurrencyIcon'
import useFetchList from 'hooks/useFetchList'
import { formatTime } from 'utils'
import { ListLoading } from 'components/Loading'
import { NoData } from 'components/Filter'
import { Pagination } from 'antd'

const columns = [
  {
    label: '类型',
    width: '30%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px">
          {item?.game_name}
        </Text>
      )
    }
  },
  {
    label: '打码量',
    width: '30%',
    renderTitle: ({ item }) => {
      return (
        <CenterFlex>
          <Text color="#575e71" fontSize="12px" mr="6px">
            打码量
          </Text>
          <CurrencyIcon />
        </CenterFlex>
      )
    },
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px">
          {item?.valid_flow}
        </Text>
      )
    }
  },
  {
    label: '时间',
    width: '40%',
    render: ({ item }) => {
      return (
        <Text color="#575e71" fontSize="12px">
          {formatTime(item?.created, 'YYYY-MM-DD HH:mm:s')}
        </Text>
      )
    }
  }
]

const ResultItem = ({ item, index }) => {
  return (
    <BetweenFlex height="30px">
      {columns.map((s, i) => {
        const { width, field, render } = s
        return (
          <CenterFlex key={i} width={width}>
            {render ? (
              render({
                item,
                index,
                option: s
              })
            ) : (
              <Text
                color="#6476a0"
                fontSize="13px"
                lineHeight="20px"
                textAlign="center"
                style={{ wordBreak: 'break-all' }}
              >
                {item[field]}
              </Text>
            )}
          </CenterFlex>
        )
      })}
    </BetweenFlex>
  )
}

const Result = ({ res }) => {
  const { data = [] } = res
  return (
    <>
      {data.map((s, i) => (
        <ResultItem key={i} item={s} index={i} />
      ))}
    </>
  )
}

const Contents = ({ extra }) => {
  const { currency } = useSelector(state => state.wallet)
  const state = useFetchList({
    action: fetchWithdrawalsFlowByGame,
    initialFilters: {
      currency,
      page: 1,
      limit: 10
    }
  })
  const { list, loading, total, filters, setFilterValue } = state
  function onShowSizeChange(current, pageSize) {
    setFilterValue('limit', pageSize)
  }
  function onChange(page, pageSize) {
    setFilterValue('page', page)
  }

  return (
    <StartFlex flexDirection="column">
      <Flex
        flexDirection="column"
        border="1px solid #e7ebf9"
        minHeight="330px"
        mb="10px"
        style={{
          background:
            'repeating-linear-gradient(0deg,#fff 0, #fff 30px, #f6f9fe 30px, #f6f9fe 60px)'
        }}
      >
        <BetweenFlex height="30px" bg="#e7ebf9">
          {columns.map((s, i) => {
            const { renderTitle, ...item } = s
            return (
              <CenterFlex key={i} width={s.width}>
                {renderTitle ? (
                  renderTitle({
                    item
                  })
                ) : (
                  <Text color="#6476a0" lineHeight="30px">
                    {s.label}
                  </Text>
                )}
              </CenterFlex>
            )
          })}
        </BetweenFlex>
        <Result res={{ data: list }} />
        {list.length === 0 && !loading && <NoData />}
        {loading && <ListLoading relativeParent="absolute" />}
      </Flex>

      {total > filters.limit && (
        <Pagination
          // showSizeChanger
          onShowSizeChange={onShowSizeChange}
          onChange={onChange}
          current={filters.page}
          total={total}
          pageSize={filters.limit}
        />
      )}
    </StartFlex>
  )
}

export default () => {
  const { t } = useTranslation()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const dispatch = useDispatch()
  const show = visible && type === 'CodingvolumeModal'
  return show ? (
    <MessageModel
      mask={show}
      model={show}
      title={t('我的打码量')}
      buttonShow={false}
      extra={extra}
      Contents={Contents}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
    />
  ) : null
}

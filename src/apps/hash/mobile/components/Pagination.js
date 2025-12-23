import React from 'react'
import styled from 'styled-components'
import { CenterFlex } from 'components/El'
import Pagination from 'rc-pagination'

const PaginationView = styled(CenterFlex)`
  height: auto;
  .rc-pagination,
  .rc-pagination.rc-pagination-disabled {
    .rc-pagination-item-link {
      display: none !important;
    }
    .rc-pagination-item-link,
    .rc-pagination-prev,
    .rc-pagination-jump-prev,
    .rc-pagination-next,
    .rc-pagination-jump-next,
    .rc-pagination-item {
      border: none;
      width: 28px;

      height: 28px;
      line-height: 28px;
      border-radius: 6px;
      font-size: 12px;
      text-align: center;
      margin-right: 4px;
      background: none;
      a {
        color: #909fbb;
        padding: 0;
      }
    }
    .rc-pagination-prev,
    .rc-pagination-next,
    .rc-pagination-jump-prev,
    .rc-pagination-jump-next {
      color: #909fbb;
    }
    .rc-pagination-jump-prev:hover:after,
    .rc-pagination-jump-next:hover:after {
      width: 28px;
      height: 28px;
      line-height: 28px;
      border-radius: 6px;
      text-align: center;
      color: #909fbb;
    }
    .rc-pagination-item-active {
      border: 1px solid ${p => p.theme.colors.active};
      a {
        color: ${p => p.theme.colors.active};
      }
    }
  }
`

export default ({
  current = 1,
  pageSize = 10,
  total = 0,
  onChange = () => {},
  showQuick = false,
  disabled = false,
  ...props
}) => {
  return (
    <PaginationView>
      {showQuick && (
        <CenterFlex
          width="auto"
          color="#909fbb"
          fontSize="12px"
          onClick={() => {
            !disabled && onChange(1, pageSize)
          }}
        >
          首页
        </CenterFlex>
      )}
      <Pagination
        current={current}
        pageSize={pageSize}
        disabled={disabled}
        total={total}
        prevIcon={() => '<'}
        nextIcon={() => '>'}
        onChange={onChange}
        {...props}
      />
      {showQuick && (
        <CenterFlex
          width="auto"
          color="#909fbb"
          fontSize="12px"
          onClick={() => {
            !disabled && onChange(Math.ceil(total / pageSize), pageSize)
          }}
        >
          尾页
        </CenterFlex>
      )}
    </PaginationView>
  )
}

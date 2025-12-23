/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */

import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Flex from 'components/Flex'
import Button from 'components/Button'
import { range } from 'utils'
import { TextInput } from 'components/Form'

const PageItem = ({
  children,
  page,
  current = false,
  onPageChange,
  ...props
}) => (
  <Button
    onClick={() => {
      onPageChange(page)
    }}
    size={'small'}
    variant={current ? 'primary' : 'outline'}
    {...props}
  >
    {children}
  </Button>
)

const PageInfo = ({ page, total }) => (
  <div>
    第{page}页 / {total}页
  </div>
)

const GoToPage = ({ value: initialValue, handleChange }) => {
  const [value, setValue] = useState(initialValue)
  return (
    <TextInput
      value={value}
      onChange={e => setValue(e.target.value)}
      onBlur={e => handleChange(e.target.value)}
    />
  )
}

const PerPageSelect = ({
  value,
  onPerPageChange,
  data = [10, 20, 30, 50, 100]
}) => (
  <select value={value} onChange={e => onPerPageChange(e.target.value)}>
    {data.map(i => (
      <option key={i} value={i}>
        {i}
      </option>
    ))}
  </select>
)

const Pagination = ({
  page,
  pages,
  per_page,
  total,
  onPageChange,
  onPerPageChange,
  ...props
}) => {
  return (
    <Flex alignItems={'center'}>
      <PageItem onClick={() => onPageChange(1)} disabled={page <= 1}>
        {'首页'}
      </PageItem>
      <PageItem onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        {'上一页'}
      </PageItem>
      {range(1, pages).map(i => (
        <PageItem
          current={page === i}
          page={i}
          key={i}
          onPageChange={onPageChange}
        >
          {i}
        </PageItem>
      ))}
      <PageItem
        onClick={() => onPageChange(page + 1)}
        disabled={page === pages - 1}
      >
        {'下一页'}
      </PageItem>
      <PageItem
        onClick={() => onPageChange(pages - 1)}
        disabled={page >= pages - 1}
      >
        {'尾页'}
      </PageItem>
      <PageInfo page={page} total={total} /> |
      <GoToPage value={page} handleChange={onPageChange} />
      <PerPageSelect value={per_page} onPerPageChange={onPerPageChange} />
    </Flex>
  )
}

Pagination.propTypes = {
  page: PropTypes.number.isRequired,
  pages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
  onPerPageChange: PropTypes.func.isRequired
}

export default Pagination

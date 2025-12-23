/*
 * Copyright (c) 2019.
 * Author: xy
 * Team: front engineer
 * License: private
 *
 */
import { Inline, Stack } from 'components/Form/Layout'
import PropTypes from 'prop-types'
// import Image from 'components/Image'
import Text from 'components/Text'
import { components } from 'react-select'
import React from 'react'
import { Label } from 'components/Form/Label'
import Box from 'components/Box'
import Select from 'components/Form/Select'
import Currency from 'components/Currency'
import Flex from 'components/Flex'
import { ErrorMessage } from 'formik'
import { ErrorText } from 'components/Form/ErrorText'
import styled from 'styled-components'
import withWallet from 'hoc/withWallet'
import { layout, space } from 'styled-system'

const ImageBar = styled.img`
  max-width: 100%;
  height: auto;
  vertical-align: middle;
  margin-right: 5px;
  ${layout}
  ${space}
`

const Image = ({ src, ...props }) => <ImageBar src={src} {...props} />

/**
 * 无选项时的消息提示
 * @returns {*}
 * @constructor
 */
const NoOptionsMessage = () => (
  <Flex justifyContent={'center'}>
    <Text color={'gray'}>无可用钱包</Text>
  </Flex>
)

/**
 * 占位符
 * @returns {*}
 * @constructor
 */
const Placeholder = () => (
  <Flex justifyContent={'center'}>
    <Text color={'gray'}>请选择钱包进行转账</Text>
  </Flex>
)

/**
 * 我的钱包组件
 * @returns {*}
 * @constructor
 */
export const MyWalletSelectOption = ({ label = '我的钱包', balance }) => {
  return (
    <Flex alignItems={'center'}>
      <Inline ml={2}>
        <Text mr={1}>{label}</Text>
        <Currency amount={balance} />
      </Inline>
    </Flex>
  )
}

/**
 * 平台钱包选项
 * @param value
 * @param label
 * @returns {*}
 * @constructor
 */
export const PlatformSelectOption = ({ value, label, balance }) => (
  <Flex alignItems={'center'}>
    <Image size={30} src={require(`../../assets/platforms/${value}.png`)} />
    <Inline ml={2}>
      <Text mr={1}>{`${label}`}</Text>
      <Currency amount={balance} />
    </Inline>
  </Flex>
)

const Hover = styled.div`
  padding: 2px 4px;
  :hover {
    background: #eee;
  }
`

/**
 * 选项UI组件
 * @param value
 * @param label
 * @returns {*}
 * @constructor
 */
export const WalletSelectOption = ({ ...props }) => (
  <Hover>
    {props.label.includes('钱包') ? (
      <MyWalletSelectOption {...props} />
    ) : (
      <PlatformSelectOption {...props} />
    )}
  </Hover>
)

/**
 * 钱包选项
 * @param innerProps
 * @param isDisabled
 * @param data
 * @returns {null}
 * @constructor
 */
const WalletOption = ({ innerProps, isDisabled, data }) => {
  return !isDisabled ? (
    <Box {...innerProps}>
      <WalletSelectOption {...data} />
    </Box>
  ) : null
}

/**
 * 单选的UI显示组件
 * @param children
 * @param props
 * @returns {*}
 * @constructor
 */
const SingleValue = ({ children, ...props }) => {
  return (
    <components.SingleValue {...props}>
      <WalletSelectOption {...props.data} />
    </components.SingleValue>
  )
}

/**
 * 钱包选择组件
 * @param options
 * @param label
 * @param labelProps
 * @param value
 * @param handleChange
 * @param props
 * @returns {*}
 * @constructor
 */
export const WalletSelect = ({
  options,
  label = '转出:',
  labelProps = { width: 40 },
  value,
  handleChange,
  ...props
}) => (
  <Stack>
    <Inline>
      <Label {...labelProps}>{label}</Label>
      <Box width={'100%'}>
        <Select
          value={value}
          options={options}
          onChange={({ value }) => handleChange && handleChange(value)}
          components={{
            SingleValue,
            Option: WalletOption,
            NoOptionsMessage,
            Placeholder
          }}
          NoOptionsMessage={'无可用的钱包'}
          {...props}
        />
      </Box>
    </Inline>
    <Inline>
      <Label {...labelProps} />
      <ErrorMessage name={props.name} component={ErrorText} />
    </Inline>
  </Stack>
)

WalletSelect.propTypes = {
  options: PropTypes.array.isRequired,
  handleChange: PropTypes.func.isRequired,
  labelProps: PropTypes.object
}

export default withWallet(WalletSelect)

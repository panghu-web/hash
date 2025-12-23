/**
 *
 * 参加活动
 */

import React, { useState } from 'react'
import { fetchAvailableJobs } from 'slices/jobs'
import { StartFlex } from '../Flex'
import { CheckboxField } from '../form/DepositForm'
import Text from '../Text'
import useData from 'hooks/useData'

const JobCheckbox = ({
  title,
  checked,
  setChecked,
  handleCheck,
  active,
  setActive
}) => {
  return (
    <StartFlex height="30px" width="80%">
      <CheckboxField
        checked={checked}
        active={active}
        onClick={() => {
          handleCheck()
          setChecked(!checked)
          setActive(!active)
        }}
      />
      <Text
        active
        ml="2"
        onClick={() => {
          handleCheck()
          setChecked(!checked)
          setActive(!active)
        }}
      >
        {title}
      </Text>
    </StartFlex>
  )
}

export const JobField = ({
  id,
  value,
  handleChange,
  bonus_ratio,
  bonus_max,
  checked,
  setChecked,
  ...props
}) => {
  const [active, setActive] = useState(false)
  return (
    <div>
      <StartFlex height="40px">
        <Text color="main" mr="2" style={{ whiteSpace: 'nowrap' }}>
          参加活动
        </Text>
        <JobCheckbox
          {...props}
          checked={checked}
          setChecked={setChecked}
          active={active}
          setActive={setActive}
          handleCheck={() => {
            handleChange({
              value: id,
              checked: !checked,
              bonus_ratio,
              bonus_max
            })
          }}
        />
      </StartFlex>
      <Text color="main" style={{ display: checked ? 'block' : 'none' }}>
        参加优惠后,您需要的打码量达到本金加赠金的16倍才能满足提款需求，本优惠仅限真人娱乐使用
      </Text>
    </div>
  )
}

export const JobList = ({ value, amount, ...props }) => {
  const [{ data }, loading] = useData({ action: fetchAvailableJobs })
  const id = data && data.length > 0 && data[0] && data[0].id
  const [checked, setChecked] = useState(value === id)
  const t = !loading && data && data.length > 0 && data[0] && amount >= 100
  if (t) {
    return (
      <JobField
        value={value}
        checked={checked}
        setChecked={setChecked}
        {...data[0]}
        {...props}
      />
    )
  } else if (checked) {
    setChecked(false)
    props.setFlag(false)
    return null
  } else {
    return null
  }
}

export default JobList

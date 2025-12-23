/**
 * 存款活动
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import { fetchAvailableJobs } from 'slices/jobs'
import useData from 'hooks/useData'
import { CommonSpan } from '../Text'
import { BetweenFlex, ColumnFlex } from '../Flex'
import FillImg from '../Img'
import { MessageModelBottom } from '../model/MessageModel'

const IMAGES = {
  arrow: require('../../assets/img/deposit/arrow.svg'),
  unselected: require('../../assets/img/deposit/unselected.svg'),
  selected: require('../../assets/img/deposit/selected.svg')
}

const JobFieldLayout = styled.div``
const Box = styled(BetweenFlex)`
  border: 1px solid ${props => props.theme.colors.borderDark};
  border-radius: 6px;
  width: 100%;
  height: 40px;
  padding: 10px;
`
const ChooseOfferItem = styled(BetweenFlex)`
  padding: 10px;
`
const JobField = ({
  id,
  title,
  value,
  handleChange,
  bonus_ratio,
  bonus_max,
  checked,
  setChecked,
  ...props
}) => {
  const options = [
    { value: 0, label: '不申请优惠' },
    { value: id, label: title }
  ]
  const [active, setActive] = useState(false)
  const [checkeItem, setCheckeItem] = useState(options[0])

  const ChooseOffer = () => {
    return (
      <ColumnFlex style={{ paddigBottom: '30px' }}>
        {options.map((s, i) => (
          <ChooseOfferItem
            key={i}
            onClick={() => {
              setCheckeItem(s)
              handleChange({
                value: s.value,
                checked: s.value !== 0,
                bonus_ratio,
                bonus_max
              })
              setChecked(s.value !== 0)
              setActive(!active)
            }}
          >
            <CommonSpan
              color={s.value === checkeItem.value ? 'active' : 'silver'}
              fontSize="12px"
            >
              {s.label}
            </CommonSpan>
            <FillImg
              src={
                s.value === checkeItem.value
                  ? IMAGES.selected
                  : IMAGES.unselected
              }
              style={{
                width: '16px',
                height: '16px'
              }}
            />
          </ChooseOfferItem>
        ))}
      </ColumnFlex>
    )
  }
  return (
    <JobFieldLayout>
      <MessageModelBottom
        mask={active}
        model={active}
        title="选择参加优惠"
        Contents={ChooseOffer}
        buttonShow={false}
        hideMaskClick={() => setActive(false)}
        hideClick={() => setActive(false)}
      />
      <CommonSpan color="dark-gray" lineHeight="40px">
        参加优惠
      </CommonSpan>
      <Box onClick={() => setActive(true)}>
        <CommonSpan active fontSize="12px">
          {checkeItem.label}
        </CommonSpan>
        <FillImg
          src={IMAGES.arrow}
          style={{
            width: '14px',
            height: '8px'
          }}
        />
      </Box>
      <CommonSpan
        mt="1"
        color="#EC808D"
        fontSize="12px"
        lineHeight="18px"
        style={{
          display: checked ? 'block' : 'none'
        }}
      >
        参加优惠后,您需要的打码量达到本金加赠金的16倍才能满足提款需求，本优惠仅限真人娱乐使用
      </CommonSpan>
    </JobFieldLayout>
  )
}

const DepositJob = ({ value, amount, ...props }) => {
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
  } else {
    return null
  }
}

export default DepositJob

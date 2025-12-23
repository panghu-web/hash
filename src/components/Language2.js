import React, { useState } from 'react'
import styled from 'styled-components'
import { changeLanguage } from 'i18n'

const IMAGES = {
  zh: require('assets/language/zh.png'),
  en: require('assets/language/en.png')
}

const StartFlex = styled.div`
  display: flex;
  width: 70px;
  align-items: center;
  height: 24px;
  border: 1px solid rgba(215, 215, 215, 1);
  border-radius: 27px;
  padding: 0 5px;
  box-sizing: border-box;
  position: relative;
`
const FillImg = styled.img`
  width: 16px;
  height: 16px;
`
const CommonSpan = styled.span`
  margin-left: 5px;
  font-size: 12px;
  color: #fff;
`
const Select = styled.div`
  position: absolute;
  top: 24px;
  right: 0;
  background: #fff;
  border: 1px solid rgba(215, 215, 215, 1);
  box-sizing: border-box;
  border-radius: 6px;
`
const Option = styled.div`
  box-sizing: border-box;
  padding: 5px;
  font-size: 12px;
  color: #333;
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgba(215, 215, 215, 1);
`
const languages = [
  {
    img: 'zh',
    label: 'CN',
    value: 'zh'
  },
  {
    img: 'zh',
    label: '繁体',
    value: 'hk'
  }
]

const Language = ({ ...props }) => {
  const [lng, setLng] = useState(languages[0])
  const [visible, setVisible] = useState(false)
  return (
    <StartFlex
      {...props}
      onClick={() => {
        setVisible(!visible)
      }}
    >
      <FillImg src={IMAGES[lng.img]} />
      <CommonSpan>{lng.label}</CommonSpan>
      {visible && (
        <Select>
          {languages.map((s, i) => (
            <Option
              key={i}
              onClick={() => {
                setVisible(!visible)
                changeLanguage(s.value)
                setLng(s)
              }}
            >
              <FillImg src={IMAGES[s.img]} />
              <CommonSpan style={{ color: '#333' }}>{s.label}</CommonSpan>
            </Option>
          ))}
        </Select>
      )}
    </StartFlex>
  )
}

export default Language

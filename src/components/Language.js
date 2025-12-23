import React, { useState, useMemo, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styled from 'styled-components'
import { setLang } from 'slices/user'
import { useClickAway } from 'ahooks'

const IMAGES = {
  zh: require('assets/language/zh.png'),
  en: require('assets/language/en.png')
}

const StartFlex = styled.div`
  display: flex;
  width: auto;
  align-items: center;
  height: 24px;
  box-sizing: border-box;
  position: relative;
  cursor: pointer;
`
const FillImg = styled.img`
  width: 16px;
  height: 16px;
`
const CommonSpan = styled.span`
  margin-left: 5px;
  font-size: 14px;
  color: #575e71;
`
const Select = styled.div`
  position: absolute;
  top: 30px;
  right: 0;
  border-radius: 8px;
  box-shadow: 0 0 12px 0 #cfdff0;
  background-color: #fff;
  box-sizing: border-box;
  padding: 0 10px;
  border-radius: 6px;
  width: 140px;
  z-index: 10;
`
const Option = styled.div`
  box-sizing: border-box;
  padding: 10px 0;
  font-size: 12px;
  color: #575e71;
  display: flex;
  align-items: center;
  justify-content: space-between;
  ${p =>
    p.isLast
      ? 'border-bottom: 1px solid #fff;'
      : 'border-bottom: 1px solid #e7ebf9;'}
`
const languages = [
  {
    img: 'zh',
    label: '简体中文',
    value: 'zh'
  },
  {
    img: 'zh',
    label: '繁体中文',
    value: 'hk'
  }
  // {
  //   img: 'en',
  //   label: 'English',
  //   value: 'en'
  // }
]

const getLngByLang = (languages, lang) => {
  return languages.find(({ value }) => value === lang)
}

const Language = ({ excludes = [], ...props }) => {
  const dispatch = useDispatch()
  const { lang } = useSelector(state => state.user)
  const [visible, setVisible] = useState(false)
  const filteredLanguages = useMemo(() => {
    return languages.filter(({ value }) => !excludes.includes(value))
  }, [excludes])
  const lng =
    useMemo(() => {
      return getLngByLang(languages, lang)
    }, [lang]) || languages[0]
  useEffect(() => {
    if (lang && !languages.find(({ value }) => value === lang)) {
      dispatch(setLang(languages[0].value))
    }
  }, [lang, dispatch])
  const refDropdown = useRef(null)
  useClickAway(() => {
    setVisible(false)
  }, [refDropdown])
  return (
    <StartFlex
      {...props}
      ref={refDropdown}
      onClick={() => {
        setVisible(!visible)
      }}
    >
      <img
        src={IMAGES[lng?.img]}
        style={{ width: '24px', height: '24px' }}
        alt=""
      />
      {visible && (
        <Select>
          {filteredLanguages.map((s, i) => (
            <Option
              key={i}
              onClick={() => {
                setVisible(!visible)
                dispatch(setLang(s.value))
              }}
              isLast={i === filteredLanguages.length - 1}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <FillImg src={IMAGES[s.img]} />
                <CommonSpan>{s.label}</CommonSpan>
              </div>
              {lng?.value === s.value && (
                <img
                  src={require('assets/icons/ok.png')}
                  style={{ width: '18px', height: '18px' }}
                  alt=""
                />
              )}
            </Option>
          ))}
        </Select>
      )}
    </StartFlex>
  )
}

export default Language

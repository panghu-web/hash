import React, { useState, useMemo } from 'react'
import styled from 'styled-components'
import {
  CenterFlex,
  BetweenFlex,
  StartFlex,
  Text,
} from 'components/El'
import Icon2 from 'components/IconFont2'
import useDebounce from 'hooks/useDebounce'
import NoData from 'components/NoData'

const Container = styled(StartFlex)`
  flex-direction: column;
  height: auto;
  background-color: #fff;
`
const ScrollContent = styled.div`
  box-sizing: border-box;
  flex-direction: column;
  flex-wrap: wrap;
  width: 100%;
  max-height: 60vh;
  padding: 0 10px;
  overflow-y: auto;
  overflow-x: hidden;
`
const ScrollView = styled.div`
  box-sizing: border-box;
  flex-direction: column;
  flex-wrap: wrap;
  width: 100%;
  height: 60vh;
  padding: 0 10px;
  overflow-y: auto;
  overflow-x: hidden;
`
const SearchContent = styled(BetweenFlex)`
  position: relative;
  height: 36px;
  padding: 0 12px;
  border-radius: 6px;
  background-color: #f5f8ff;
`
const SearchInput = styled.input`
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0 10px;
  border: none;
  font-size: 12px;
  background-color: transparent;
  &::placeholder {
    color: #aab7cf;
    font-size: 12px;
  }
`

export const PickerSelectorContent = (props) => {
  const { title = '选择', options = [], value = '', isClose = true, renderItem, renderButton, onSeleted, onClose } = props
  const [ text, setText ] = useState(value)
  return(
    <Container>
      <CenterFlex
        height="auto"
        padding="10px 15px"
        bg="#f5f8ff"
      >
        <Text color="#262c36" fontSize="14px">{title}</Text>
      </CenterFlex>
      <StartFlex
        flexDirection="column"  
        height="auto"
        mb="10px"
      >
        <ScrollContent>
          {options.map((item, index) => (
            <BetweenFlex
              height="40px"
              borderBottom="1px solid #ebf0f6"  
              key={index.toString()}
              onClick={() => {
                setText(item.label)
                onSeleted(item)
                if (isClose) {
                  onClose && onClose()
                }
              }}
            >
              {renderItem ? renderItem(item) : (<Text color="#5e5f6f" fontSize="14px">{item.label}</Text>)}
              {text === item.value && (<Icon2 className="icon-xz1" color="#5180f6" style={{ fontSize: 18}} />)}         
            </BetweenFlex>
          ))}
        </ScrollContent>
        {renderButton && renderButton({ onClose })}
      </StartFlex>
    </Container>
    
  )

}

export const PickerSelectorSearchContent = (props) => {
  const {
    title = '选择',
    options = [],
    value = '',
    placeholder = '请输入搜索内容',
    isClose = true,
    renderItem,
    renderButton,
    onSeleted,
    onClose
  } = props

  const [text, setText] = useState(value)
  const [keyword, setKeyword] = useState('')
  const debouncedKeyword = useDebounce(keyword, 300)

  const filteredOptions = useMemo(() => {
    if (!debouncedKeyword) return options
    return options.filter(item =>
      item.label.toLowerCase().includes(debouncedKeyword.toLowerCase())
    )
  }, [debouncedKeyword, options])

  return (
    <Container>
      <CenterFlex height="auto" padding="10px 15px" bg="#f5f8ff">
        <Text color="#262c36" fontSize="14px">{title}</Text>
      </CenterFlex>

      <StartFlex flexDirection="column" height="auto" mb="10px">
        <CenterFlex height="auto" padding="10px 12px">
          <SearchContent>
            <Icon2 className="icon-sousuo" color="#666666" style={{ fontSize: 14 }} />
            <SearchInput
              placeholder={placeholder}
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </SearchContent>
        </CenterFlex>

        <ScrollView>
          {filteredOptions.map((item, index) => (
            <BetweenFlex
              height="40px"
              borderBottom="1px solid #ebf0f6"
              key={index.toString()}
              onClick={() => {
                setText(item.label)
                onSeleted(item)
                if (isClose) {
                  onClose && onClose()
                }
              }}
            >
              {renderItem ? renderItem(item) : (
                <Text color="#5e5f6f" fontSize="14px">{item.label}</Text>
              )}
              {text === item.value && (
                <Icon2 className="icon-xz1" color="#5180f6" style={{ fontSize: 18 }} />
              )}
            </BetweenFlex>
          ))}
          {filteredOptions.length === 0 && (<NoData />)}
        </ScrollView>

        {renderButton && renderButton({ onClose })}
      </StartFlex>
    </Container>
  )
}



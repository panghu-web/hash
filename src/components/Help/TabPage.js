import React from 'react'
import styled from 'styled-components'
import { Tabs } from 'antd-mobile'
import { useTranslation } from 'react-i18next'

const Wrap = styled.div`
  box-sizing: border-box;
  .am-tabs {
    padding-top: 36px;
  }
  .am-tabs-tab-bar-wrap {
    width: 100%;
    position: fixed;
    max-width: 500px;
    overflow: hidden;
    top: 44px;
    z-index: 1;
  }
  .am-tabs-default-bar-tab {
    height: 36px;
    line-height: 36px;
    font-size: 14px;
    color: #575e71;
    font-weight: normal;
  }
  .am-tabs-default-bar-tab-active {
    color: ${p => p.theme.colors.active};
    font-weight: 600;
  }
  .am-tabs-default-bar-prevpage,
  .am-tabs-default-bar-nextpage {
    background: transparent !important;
  }
  .am-tabs-default-bar-tab::after {
    background-color: transparent !important;
  }
`

export default ({
  data = [],
  initialPage = 0,
  tabBarFiled = 'title',
  page = 5,
  onChange,
  renderContent
}) => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <Tabs
        tabs={data}
        initialPage={initialPage}
        tabBarUnderlineStyle={{
          height: '3px',
          background: '#4080ff',
          borderColor: '#4080ff'
        }}
        renderTabBar={props => (
          <Tabs.DefaultTabBar
            {...props}
            page={page}
            renderTab={s => <span>{t(s[tabBarFiled])}</span>}
          />
        )}
        onChange={onChange}
      >
        {renderContent}
      </Tabs>
    </Wrap>
  )
}

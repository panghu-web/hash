import React from 'react'
import styled from 'styled-components'
import { StartFlex, Text as _Text, Img, CenterFlex } from 'components/El'
import { useTranslation } from 'react-i18next'
import {
  renderNumberHighlight,
  renderAlphanumericHighlight,
  renderLastNumberHighlight,
  hasMobile
} from 'utils'

const Text = styled(_Text)`
  font-size: 12px;
  color: ${p => p.theme.colors[p.color] || p.color || '#575e71'};
  line-height: 24px;
  font-weight: normal;
`
const Title = ({ name }) => {
  return (
    <StartFlex
      height="14px"
      borderLeft="3px solid #4080ff"
      pl="6px"
      fontSize="14px"
      fontWeight="600"
      mt="12px"
      mb="12px"
    >
      {name}
    </StartFlex>
  )
}
const Wrap = styled(StartFlex)`
  flex-direction: column;
  padding: 0 10px;
  align-items: flex-start;
  height: auto;
  margin-bottom: 20px;
`
const ColWrap = styled(StartFlex)`
  flex-direction: column;
  padding: 10px;
  align-items: flex-start;
  height: auto;
  border-radius: 8px;
  box-shadow: 0 0 12px 0 #cfdff0;
  background-color: #fff;
`

const AmountLimit = ({
  scopeUSDT,
  scopeTRX,
  scopeCNY,
  transferScopeUSDT,
  transferScopeTRX,
  type
}) => {
  const { t } = useTranslation()
  const isNiuNiu = ['niuniu', 'wznn'].includes(type)
  return (
    <>
      <Title name={t('投注限额')} />
      <ColWrap>
        <Text>
          {t('转账投注')}：{t('最低')}
          {transferScopeUSDT} / {transferScopeTRX}
        </Text>
        <Text>
          {t('网页投注')}：{t('最低')}
          {scopeUSDT} / {scopeTRX} / {scopeCNY}
        </Text>
      </ColWrap>
      <Title name={t('派彩上限')} />
      <ColWrap>
        {isNiuNiu ? (
          <>
            <Text>
              {t('转账投注最高派彩')}：6{t('万')} USDT / 28{t('万')}TRX
            </Text>
            <Text>
              {t('网页投注最高派彩')}：6{t('万')} USDT / 30{t('万')}TRX / 40
              {t('万')}CNY
            </Text>
          </>
        ) : (
          <>
            <Text>
              {t('转账投注最高派彩')}：4{t('万')} USDT / 20{t('万')}TRX
            </Text>
            <Text>
              {t('网页投注最高派彩')}：4.5{t('万')} USDT / 22{t('万')}TRX / 40
              {t('万')}CNY
            </Text>
          </>
        )}
        <Text>{t('例子')}：</Text>
        {isNiuNiu ? (
          <>
            <Text>
              · {t('例')}：{t('转账投注')}20{t('万')}TRX
              {t('中奖，触发派彩封顶，实赔')}28{t('万')}TRX
            </Text>
            <Text>
              · {t('例')}：{t('网页')}22{t('万')}TRX
              {t('中奖，触发派彩封顶，实赔')}30{t('万')}TRX
            </Text>
          </>
        ) : (
          <>
            <Text>
              · {t('例')}：{t('转账投注')}15{t('万')}TRX
              {t('中奖，触发派彩封顶，实赔')}20{t('万')}TRX
            </Text>
            <Text>
              · {t('例')}：{t('网页')}20{t('万')}TRX
              {t('中奖，触发派彩封顶，实赔')}22{t('万')}TRX
            </Text>
          </>
        )}
      </ColWrap>
    </>
  )
}

// 幸运单双
const Xyds = props => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('投注规则')} />
      <ColWrap>
        <Text>
          {t('根据转账金额')}
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('决定押注单双(忽略小数点)，如')}：
        </Text>
        <Text>
          • {t('转账金额')}100
          <Text color="#ff3636">1，{t('个位数')}</Text>
          {t('为')}1，{t('押注为单')}；
        </Text>
        <Text>
          • {t('转账金额')}100
          <Text color="#ff3636">0，{t('个位数')}</Text>
          {t('为')}0，{t('押注为双')}；
        </Text>
        <Text>
          • {t('转账金额')}233<Text color="#ff3636">1</Text>.98，{t('将自动')}
          <Text color="#ff3636">{t('忽略小数点')}</Text>
          {t('后数值')}， <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}1，{t('押注为单')}；
        </Text>
      </ColWrap>
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text>
          {t('获取您转账的')}
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          <Text color="#ff3636">{t('忽略字母')}</Text>
          {t('取最后')}
          <Text color="#ff3636">3</Text>
          {t('位数字之和，作为开奖结果如')}：
        </Text>
        <Text>
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('为')} 000...
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                'a3B45',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          3+4+5=12 【<Text color="#ff3636">12</Text>】{t('为开奖')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('开奖结果个位数为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '1/3/5/7/9',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('识别为单')}
        </Text>
        <Text>
          {t('开奖结果个位数为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '0/2/4/6/8',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('识别为双')}
        </Text>
        <Text>
          {t('中奖后系统自动返还转账金额')}
          {props.odds}
          {t('倍的同类数字币')}
        </Text>
      </ColWrap>
      <Title name={t('中奖示例')} />
      <ColWrap>
        <Text>{t('您的转账金额为')}：1001</Text>
        <Text>
          {t('押注：【')}
          <Text color="#ff3636">{t('单')}</Text>
          {t('】')}
        </Text>
        <Text>
          {t('该该笔转账的开奖区块哈希为')}： 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '79ef7a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>{t('区块哈希值忽略字母最后3位数字之和')}</Text>
        <Text>
          {t('取值：')}
          <Text color="#ff3636">7＋9＋7=23</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：1001*{props.odds}=
          {(props.odds * 1001).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为：')}2022</Text>
        <Text>
          {t('押注：【')}
          <Text color="#ff3636">{t('双')}</Text>
          {t('】')}
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')} 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight('39ef6a', '#ff3636', '#575e71')
            }}
          />
        </Text>
        <Text>{t('区块哈希值忽略字母最后3位数字之和')}</Text>
        <Text>
          {t('取值：')}
          <Text color="#ff3636">3＋9＋6=18</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('则视为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：2022*{props.odds}=
          {(props.odds * 2022).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为：')}1999</Text>
        <Text>
          {t('押注：【')}
          <Text color="#ff3636">{t('单')}</Text>
          {t('】')}
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')} 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight('59ef4a', '#ff3636', '#575e71')
            }}
          />
        </Text>
        <Text>{t('区块哈希值忽略字母最后3位数字之和')}</Text>
        <Text>
          {t('取值')}：<Text color="#ff3636">5＋9＋4=18</Text>，
          {t('开奖结果为')}【<Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>
          {t('系统不返还数字币')}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为：')}1996.1</Text>
        <Text>
          {t('押注：【')}
          <Text color="#ff3636">{t('双')}</Text>
          {t('】')}
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')} 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight('39ef1a', '#ff3636', '#575e71')
            }}
          />
        </Text>
        <Text>{t('区块哈希值忽略字母最后3位数字之和')}</Text>
        <Text>
          {t('取值')}：<Text color="#ff3636">3＋9＋1=13</Text>，
          {t('开奖结果为')}【<Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>
          {t('系统不返还数字币')}
        </Text>
      </ColWrap>
    </Wrap>
  )
}
// 尾数单双
const Wsds = props => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('投注规则')} />
      <ColWrap>
        <Text>
          {t('根据转账金额')}
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('决定押注单双(忽略小数点)，如')}：
        </Text>
        <Text>
          • {t('转账金额')}100
          <Text color="#ff3636">1，{t('个位数')}</Text>
          {t('为')}1，{t('押注为单')}；
        </Text>
        <Text>
          • {t('转账金额')}100
          <Text color="#ff3636">0，{t('个位数')}</Text>
          {t('为')}0，{t('押注为双')}；
        </Text>
        <Text>
          • {t('转账金额')}233<Text color="#ff3636">1</Text>.98，{t('将自动')}
          <Text color="#ff3636">{t('忽略小数点')}</Text>
          {t('后数值')}， <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}1，{t('押注为单')}；
        </Text>
      </ColWrap>
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text>
          {t('获取您转账的')}
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('忽略字母取最后')}
          <Text color="#ff3636">1</Text>
          {t('位数字，作为开奖结果如')}：
        </Text>
        <Text>
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('为')}
          000...
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                'a3B45',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          【<Text color="#ff3636">5</Text>】{t('为开奖')}【
          <Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          【<Text color="#ff3636">4</Text>】{t('为开奖')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '1/3/5/7/9',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('为押单中奖')}
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '0/2/4/6/8',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('为押双中奖')}
        </Text>
        <Text>
          {t('中奖后系统自动返还转账金额')}
          {props.odds}
          {t('倍的同类数字币')}
        </Text>
      </ColWrap>
      <Title name={t('中奖实例')} />
      <ColWrap>
        <Text>{t('您的转账金额为')}：1001</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('该笔转账的开奖区块哈希为')}： 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '79ef7a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}： <Text color="#ff3636">7</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：1001*{props.odds}=
          {(props.odds * 1001).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：2022</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('该笔转账的开奖区块哈希为')}： 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '39ef6a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}：<Text color="#ff3636">6</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：2022*{props.odds}=
          {(props.odds * 2022).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：1999</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('该笔转账的开奖区块哈希为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '59ef4a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}： <Text color="#ff3636">4</Text>， {t('开奖结果为')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>
          {t('系统不返还数字币')}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：1996.1</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('该笔转账的开奖区块哈希为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '39ef1a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}：<Text color="#ff3636">1</Text>
          {t('开奖结果为')}【<Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>
          {t('系统不返还数字币')}
        </Text>
      </ColWrap>
    </Wrap>
  )
}

// 尾数大小
const Wsdx = props => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('投注规则')} />
      <ColWrap>
        <Text>
          {t('根据转账金额')}
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('决定押注大小，如')}：
        </Text>
        <Text>
          • {t('转账金额')}100
          <Text color="#ff3636">0</Text>、100
          <Text color="#ff3636">1</Text>、100
          <Text color="#ff3636">2</Text>、100
          <Text color="#ff3636">3</Text>、100
          <Text color="#ff3636">4</Text>，
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}0/1/2/3/4，{t('押注为小')}；
        </Text>
        <Text>
          • {t('转账金额')}100
          <Text color="#ff3636">5</Text>、100
          <Text color="#ff3636">6</Text>、100
          <Text color="#ff3636">7</Text>、100
          <Text color="#ff3636">8</Text>、100
          <Text color="#ff3636">9</Text>，
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}5/6/7/8/9，{t('押注为大')}；
        </Text>
        <Text>
          • {t('转账金额')}233<Text color="#ff3636">1</Text>.98，{t('将自动')}
          <Text color="#ff3636">{t('忽略小数点')}</Text>
          {t('后数值')}， <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}1，{t('押注为小')}；
        </Text>
      </ColWrap>
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text>
          {t('获取您转账的')}
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('忽略字母取最后')}
          <Text color="#ff3636">1</Text>
          {t('位数字，作为开奖结果如')}：
        </Text>
        <Text>
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('为')}
          000...
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                'a3B45',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          【<Text color="#ff3636">5</Text>】{t('为开奖')}【
          <Text color="#ff3636">{t('大')}</Text>】
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '0/1/2/3/4',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('为押小中奖')}
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '5/6/7/8/9',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('为押大中奖')}
        </Text>
        <Text>
          {' '}
          {t('中奖后系统自动返还转账金额')}
          {props.odds}
          {t('倍的同类数字币')}
        </Text>
      </ColWrap>
      <Title name={t('中奖实例')} />
      <ColWrap>
        <Text>{t('您的转账金额为')}：1005</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('大')}</Text>】
        </Text>
        <Text>
          {t('该笔转账的开奖区块哈希为')}： 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '79ef7a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}： <Text color="#ff3636">7</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('大')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：1005*{props.odds}=
          {(props.odds * 1005).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：2022</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('小')}</Text>】
        </Text>
        <Text>
          {t('该笔转账的开奖区块哈希为')}： 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '39ef4a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}：<Text color="#ff3636">4</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('小')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：2022*{props.odds}=
          {(props.odds * 2022).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：1999</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('大')}</Text>】
        </Text>
        <Text>
          {t('该笔转账的开奖区块哈希为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '59ef4a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}： <Text color="#ff3636">4</Text>， {t('开奖结果为')}【
          <Text color="#ff3636">{t('小')}</Text>】
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>
          {t('系统不返还数字币')}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：1990.1</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('小')}</Text>】
        </Text>
        <Text>
          {t('该笔转账的开奖区块哈希为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '39ef9a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}：<Text color="#ff3636">9</Text>
          {t('开奖结果为')}【<Text color="#ff3636">{t('大')}</Text>】
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>
          {t('系统不返还数字币')}
        </Text>
      </ColWrap>
    </Wrap>
  )
}

// 尾数大小单双 n秒哈希
const Wshx = props => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('投注规则')} />
      <ColWrap>
        <Text>
          {t('根据转账金额')}
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('决定押注单双大小，如')}：
        </Text>
        <Text>
          • {t('转账金额')}100<Text color="#ff3636">0</Text>，
          <Text color="#ff3636">{t('个位数为')}</Text>0，{t('押注为双')}；
        </Text>
        <Text>
          • {t('转账金额')}100<Text color="#ff3636">1</Text>，
          <Text color="#ff3636">{t('个位数为')}</Text>1，{t('押注为单')}；
        </Text>
        <Text>
          • {t('转账金额')}100<Text color="#ff3636">4</Text>，
          <Text color="#ff3636">{t('个位数为')}</Text>4，{t('押注为小')}；
        </Text>
        <Text>
          • {t('转账金额')}100<Text color="#ff3636">9</Text>，
          <Text color="#ff3636">{t('个位数为')}</Text>9，{t('押注为大')}；
        </Text>
      </ColWrap>
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text>
          {t('获取您转账的')}
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          <Text color="#ff3636">{t('忽略字母')}</Text>
          {t('取最后')}
          <Text color="#ff3636">1</Text>
          {t('位数字，作为开奖结果如')}：
        </Text>
        <Text>
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('为')} 000...a3b4
          <Text color="#ff3636">5</Text>，
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '1/3/5/7/9',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('识别为单')}
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '0/2/4/6/8',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('识别为双')}
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '5/6/7/8/9',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('识别为大')}
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '0/1/2/3/4',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('识别为小')}
        </Text>
        <Text>
          {t('中奖后系统自动返还转账金额')}
          {props.odds}
          {t('倍的同类数字币')}
        </Text>
      </ColWrap>
      <Title name={t('中奖示例')} />
      <ColWrap>
        <Text>{t('您的转账金额为')}：1001</Text>
        <Text>
          {t('押注：【')}
          <Text color="#ff3636">{t('单')}</Text>
          {t('】')}
        </Text>
        <Text>
          {t('开奖区块哈希为')}：000*****79ef7<Text color="#ff3636">a</Text>
        </Text>
        <Text>
          {t('取值：')} <Text color="#ff3636">7</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：1001*{props.odds}=
          {(props.odds * 1001).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为：')}2020</Text>
        <Text>
          {t('押注：【')}
          <Text color="#ff3636">{t('双')}</Text>
          {t('】')}
        </Text>
        <Text>
          {t('开奖区块哈希为：')} 000*****79ef2<Text color="#ff3636">a</Text>
        </Text>
        <Text>
          {t('取值：')} <Text color="#ff3636">2</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：2020*{props.odds}=
          {(props.odds * 2020).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为：')}1999</Text>
        <Text>
          {t('押注：【')}
          <Text color="#ff3636">{t('大')}</Text>
          {t('】')}
        </Text>
        <Text>
          {t('开奖区块哈希为：')} 000*****79ef7<Text color="#ff3636">a</Text>
        </Text>
        <Text>
          {t('取值：')} <Text color="#ff3636">7</Text>， {t('开奖结果为')}【
          <Text color="#ff3636">{t('大')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：1999*{props.odds}=
          {(props.odds * 1999).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为：')}1994.1</Text>
        <Text>
          {t('押注：【')}
          <Text color="#ff3636">{t('小')}</Text>
          {t('】')}
        </Text>
        <Text>
          {t('开奖区块哈希为：')} 000*****79ef1<Text color="#ff3636">a</Text>
        </Text>
        <Text>
          {t('取值：')}
          <Text color="#ff3636">1</Text>
          {t('开奖结果为')}【<Text color="#ff3636">{t('小')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：1994*{props.odds}=
          {(props.odds * 1994).toFixed(2)}
        </Text>
      </ColWrap>
    </Wrap>
  )
}
// 1、3、5分彩尾数单双
const Cpcwsds = props => {
  const { t } = useTranslation()
  const { blockSpace } = props
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('投注规则')} />
      <ColWrap>
        <Text>
          {t('根据转账金额')}
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('决定押注单双(忽略小数点)，如')}：
        </Text>
        <Text>
          • {t('转账金额')}100
          <Text color="#ff3636">1，{t('个位数')}</Text>
          {t('为')}1，{t('押注为单')}；
        </Text>
        <Text>
          • {t('转账金额')}100
          <Text color="#ff3636">0，{t('个位数')}</Text>
          {t('为')}0，{t('押注为双')}；
        </Text>
        <Text>
          • {t('转账金额')}233<Text color="#ff3636">1</Text>.98，{t('将自动')}
          <Text color="#ff3636">{t('忽略小数点')}</Text>
          {t('后数值')}， <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}1，{t('押注为单')}；
        </Text>
      </ColWrap>
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text>
          {t('每隔')}
          {blockSpace}
          {t('个区块从Tron波场公网采集一次结果，预定尾数为')}
          00、{blockSpace * 1}、{blockSpace * 2}、{blockSpace * 3}、
          {blockSpace * 4}
          {t('的开奖区块的')}
          <Text color="active">{t('区块哈希值（Block Hash）')}</Text>
          {t('作为开奖结果')}
        </Text>
        <Text>
          {t('当投注区块为开奖区块时，以当前开奖区块为开奖结果，例')}
          00-{blockSpace * 1}-{blockSpace * 2}-{blockSpace * 3}-{blockSpace * 4}
        </Text>
        <Text>
          {t('获取您转账的')}
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('忽略字母取最后')}
          <Text color="#ff3636">1</Text>
          {t('位数字，作为开奖结果如')}：
        </Text>
        <Text>
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('为')}
          000...
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                'a3B45',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          【<Text color="#ff3636">5</Text>】{t('为开奖')}【
          <Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          【<Text color="#ff3636">4</Text>】{t('为开奖')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '1/3/5/7/9',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('为押单中奖')}
        </Text>
        <Text>
          {t('开奖结果数字为')}
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '0/2/4/6/8',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
          {t('为押双中奖')}
        </Text>
        <Text>
          {' '}
          {t('中奖后系统自动返还转账金额')}
          {props.odds}
          {t('倍的同类数字币')}
        </Text>
      </ColWrap>
      <Title name={t('中奖实例')} />
      <ColWrap>
        <Text>{t('您的转账金额为')}：1001</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('开奖区块哈希值为')}： 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '79ef7a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}： <Text color="#ff3636">7</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：1001*{props.odds}=
          {(props.odds * 1001).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：2022</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('开奖区块哈希值为')}： 000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '39ef6a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}：<Text color="#ff3636">6</Text>，{t('开奖结果为')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('结果为')}
          <Text color="#ff3636">{t('中奖')}</Text>
        </Text>
        <Text>
          {t('系统回款金额为')}：2022*{props.odds}=
          {(props.odds * 2022).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：1999</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('开奖区块哈希值为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '59ef4a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}： <Text color="#ff3636">4</Text>， {t('开奖结果为')}【
          <Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>
          {t('系统不返还数字币')}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('您的转账金额为')}：1996.1</Text>
        <Text>
          {t('押注')}：【<Text color="#ff3636">{t('双')}</Text>】
        </Text>
        <Text>
          {t('开奖区块哈希值为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderLastNumberHighlight(
                '39ef1a',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取值')}：<Text color="#ff3636">1</Text>
          {t('开奖结果为')}【<Text color="#ff3636">{t('单')}</Text>】
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>
          {t('系统不返还数字币')}
        </Text>
      </ColWrap>
    </Wrap>
  )
}
//幸运哈希
const Xyhx = props => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text>
          {t('获取您转账的')}
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('最后两位分别为')}“
          <Text color="#ff3636">
            {t('数字')}+{t('字母')}
          </Text>
          ”{t('或')}“
          <Text color="#ff3636">
            {t('字母')}+{t('数字')}
          </Text>
          ”{t('为中奖')}，{t('如')}：
        </Text>
        <Text>
          <Text color="active">{t('区块哈希值(Block Hash)')}</Text>
          {t('为')}
          000******fa2ef<Text color="#ff3636">b6</Text>={t('中奖')}
        </Text>
        <Text>
          {' '}
          {t('中奖后系统自动返还转账金额')}
          {props.odds}
          {t('倍的同类数字币')}
        </Text>
      </ColWrap>
      <Title name={t('中奖实例')} />
      <ColWrap>
        <Text>{t('转账金额为')}：1001</Text>
        <Text>
          {t('该笔转账的区块哈希为')}：000*****9e<Text color="#ff3636">3a</Text>
        </Text>
        <Text>
          {t('区块哈希值最后两位')}3a{t('为')}“
          <Text color="#ff3636">
            {t('数字')}+{t('字母')}
          </Text>
          ”{t('组合')}
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('中奖')}</Text>，{t('系统返还金额为')}：
        </Text>
        <Text>
          1001*{props.odds}={(props.odds * 1001).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('转账金额为')}：2800.03</Text>
        <Text>
          {t('该笔转账的区块哈希为')}：000*****9e<Text color="#ff3636">c4</Text>
        </Text>
        <Text>
          {t('区块哈希值最后两位')}c4{t('为')}“
          <Text color="#ff3636">
            {t('字母')}+{t('数字')}
          </Text>
          ”{t('组合')}
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('中奖')}</Text>，{t('系统返还金额为')}：
        </Text>
        <Text>
          2800*{props.odds}={(props.odds * 2800).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('转账金额为')}：1051</Text>
        <Text>
          {t('该笔转账的区块哈希为')}：000*****9e<Text color="#ff3636">ad</Text>
        </Text>
        <Text>
          {t('区块哈希值最后两位')}ad{t('为')}“
          <Text color="#ff3636">
            {t('字母')}+{t('字母')}
          </Text>
          ”{t('组合')}
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>，{t('系统不返还数字币')}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('转账金额为')}：2224.31</Text>
        <Text>
          {t('该笔转账的区块哈希为')}：000*****9e<Text color="#ff3636">71</Text>
        </Text>
        <Text>
          {t('区块哈希值最后两位')}71{t('为')}“
          <Text color="#ff3636">
            {t('数字')}+{t('数字')}
          </Text>
          ”{t('组合')}
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('未中奖')}</Text>，{t('系统不返还数字币')}
        </Text>
      </ColWrap>
    </Wrap>
  )
}
//幸运庄闲
const Xyzx = props => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('投注规则')} />
      <ColWrap>
        <Text>01、{t('根据押注的个位数来判定下注类型')}：</Text>
        <Text>
          • {t('下注')}100
          <Text color="#ff3636">1</Text>
          USDT
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}1{t('识别为押')}
          <Text color="#ff3636">{t('庄')}</Text>
          {t('赢')}
        </Text>
        <Text>
          • {t('下注')}100
          <Text color="#ff3636">2</Text>
          USDT
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}2{t('识别为押')}
          <Text color="#ff3636">{t('闲')}</Text>
          {t('赢')}
        </Text>
        <Text>
          • {t('下注')}100
          <Text color="#ff3636">3</Text>
          USDT
          <Text color="#ff3636">{t('个位数')}</Text>
          {t('为')}3{t('识别为押')}
          <Text color="#ff3636">{t('和')}</Text>
          {t('赢')}
        </Text>
        <Text>
          • {t('押注庄赢，比较点数后，庄赢则赔')}
          {props.odds}
          {t('倍')}
        </Text>
        <Text>
          • {t('押注闲赢，比较点数后，闲赢则赔')} {props.odds}
          {t('倍')}
        </Text>
        <Text>
          • {t('押注和赢，比较点数后，和赢则赔')}8{t('倍')}
        </Text>
        <Text>
          02、{t('个位数为其他数字')}，{t('识别为无效押注')}，
          {t('扣除千分之一手续费后原路退回')}
        </Text>
        <Text>03、{t('押注庄或闲，开和，扣除一半本金后原路退回')}</Text>
      </ColWrap>
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text>
          {t('获取您转账的')}
          <Text color="active">{t('区块哈希值（Block Hash）')}</Text>
          <Text color="#ff3636">{t('忽略字母')}</Text>
          {t('取最后')}
          <Text color="#ff3636">5</Text>
          {t('位纯数字作为开奖结果')}，<Text color="#ff3636">{t('前3位')}</Text>
          {t('之和取个位数为')}
          <Text color="#ff3636">{t('庄点数')}，</Text>
          <Text color="#ff3636">{t('后3位')}</Text>
          {t('之和取个位数为')}
          <Text color="#ff3636">{t('闲点数，中间数')}</Text>
          {t('共用，0点最小，9点最大')}
        </Text>
        <Text>
          {t('如')}
          <Text color="active">{t('区块哈希值（Block Hash）')}</Text>
          为000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '52a3B45',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          5+2+3=10，{t('取个位数')}【<Text color="#ff3636">0</Text>】
          {t('代表庄的点数')}
        </Text>
        <Text>
          3+4+5=12，{t('取个位数')}【<Text color="#ff3636">2</Text>】
          {t('代表闲的点数')}
        </Text>
      </ColWrap>
      <Title name={t('中奖实例')} />
      <ColWrap>
        <Text>{t('转账金额为')}：1001</Text>
        <Text>
          {t('识别为押')}
          <Text color="#ff3636">{t('庄')}</Text>
          {t('赢')}
        </Text>
        <Text>
          {t('该笔转账的Block hash为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '11a7B41',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          1+1+7=9 {t('取个位数')}
          <Text color="#ff3636">9</Text>
          {t('代表庄的点数')}
        </Text>
        <Text>
          7+4+1=12 {t('取个位数')}
          <Text color="#ff3636">2</Text>
          {t('代表闲的点数')}
        </Text>
        <Text>
          {t('开奖为')}
          <Text color="#ff3636">{t('庄')}</Text>
          {t('赢')}:
        </Text>
        <Text>{t('结果中奖系统回款金额为')}</Text>
        <Text>
          1001*{props.odds}={(props.odds * 2022).toFixed(2)}
        </Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('转账金额为')}：3223</Text>
        <Text>
          {t('识别为押')}
          <Text color="#ff3636">{t('和')}</Text>
          {t('赢')}
        </Text>
        <Text>
          {t('该笔转账的Block hash为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '11a7B48',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          1+1+7=9 {t('取个位数')}
          <Text color="#ff3636">9</Text>
          {t('代表庄的点数')}
        </Text>
        <Text>
          7+4+8=19 {t('取个位数')}
          <Text color="#ff3636">9</Text>
          {t('代表闲的点数')}
        </Text>
        <Text>
          {t('开奖为')}
          <Text color="#ff3636">{t('和')}</Text>
          {t('赢')}8{t('倍')}
        </Text>
        <Text>{t('结果中奖系统回款金额为')}</Text>
        <Text>3223*8=25784</Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('转账金额为')}：1002</Text>
        <Text>
          {t('识别为押')}
          <Text color="#ff3636">{t('闲')}</Text>
          {t('赢')}
        </Text>
        <Text>
          {t('该笔转账的Block hash为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '11a7B48',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          1+1+7=9 {t('取个位数')}
          <Text color="#ff3636">9</Text>
          {t('代表庄的点数')}
        </Text>
        <Text>
          7+4+8=19 {t('取个位数')}
          <Text color="#ff3636">9</Text>
          {t('代表闲的点数')}
        </Text>
        <Text>
          {t('开奖为')}
          <Text color="#ff3636">{t('和')}</Text>
        </Text>
        <Text>{t('扣除一半本金后原路退回')}</Text>
        <Text>1002*0.5=501</Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>{t('转账金额为')}：2003</Text>
        <Text>
          {t('识别为押')}
          <Text color="#ff3636">{t('和')}</Text>
          {t('赢')}
        </Text>
        <Text>
          {t('该笔转账的Block hash为')}：000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '11a7B40',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          1+1+7=9 {t('取个位数')}
          <Text color="#ff3636">9</Text>
          {t('代表庄的点数')}
        </Text>
        <Text>
          7+4+0=11 {t('取个位数')}
          <Text color="#ff3636">1</Text>
          {t('代表闲的点数')}
        </Text>
        <Text>
          {t('开奖为')}
          <Text color="#ff3636">{t('庄')}</Text>
          {t('赢')}
        </Text>
        <Text>{t('结果未中奖不返还数字币')}</Text>
      </ColWrap>
    </Wrap>
  )
}
//牛牛
const Niuniu = props => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text>
          {t('获取您转账的')}
          <Text color="active">{t('区块哈希值（Block Hash）')}</Text>
          <Text color="#ff3636">{t('忽略字母')}</Text>
          {t('取最后')}
          <Text color="#ff3636">9</Text>
          {t('位纯数字作为开奖结果')}，<Text color="#ff3636">{t('前5位')}</Text>
          {t('之和为“庄”')}，<Text color="#ff3636">{t('后5位')}</Text>
          {t('之和为“闲”')}，<Text color="#ff3636">{t('中间数字')}</Text>
          {t('共用，5位数之和取')}
          <Text color="#ff3636">个位数</Text>
          {t('庄闲比较大小，个位数字1-9为牛一至牛九, 为0则为牛牛')}
        </Text>
        <Text>
          {t('如')}
          <Text color="active">{t('区块哈希值（Block Hash）')}</Text>
          为000*****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '322ca52a43B45',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          3+2+2+5+2=14，{t('取个位数')}【<Text color="#ff3636">4</Text>】
          {t('代表庄')}
          <Text color="#ff3636">{t('牛四')}</Text>
        </Text>
        <Text>
          2+4+3+4+5=18，{t('取个位数')}【<Text color="#ff3636">8</Text>】
          {t('代表闲')}
          <Text color="#ff3636">{t('牛八')}</Text>
        </Text>
        <Text>{t('庄家赢=转账金额－庄牛盈利倍数')}</Text>
        <Text>{t('闲家赢=转账金额＋(闲牛倍数×本金)－(盈利×7%)')}</Text>
        <Text>{t('同点：1～5点同点庄赢，6～0同点全额退款')}</Text>
      </ColWrap>
      <Title name={t('中奖实例')} />
      <ColWrap>
        <Text>
          {t('您的转账金额为：')}
          1000
        </Text>
        <Text>{t('该笔转账的区块哈希为：')}</Text>
        <Text>
          000****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '3fd1ac36ad5e3cfe3bc3e5',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取出九位数字：')}
          <Text color="#ff3636">313653335</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：')}
          <Text color="#ff3636">31365</Text>
          ，3+1+3+6+5=18 {t('牛八')}
        </Text>
        <Text>
          {t('闲家开奖号码：')}
          <Text color="#ff3636">53335</Text>
          ，5+3+3+3+5=19 {t('牛九')}
        </Text>
        <Text>
          {t('结果')}
          {t('闲家赢')}
          {t('系统回款金额为：')}
        </Text>
        <Text>1000+9×100-900×7%=1837</Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>
          {t('您的转账金额为：')}
          3000
        </Text>
        <Text>{t('该笔转账的区块哈希为：')}</Text>
        <Text>
          000****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '2fd1ac30ad6e7cfe4bc0e5',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取出九位数字：')}
          <Text color="#ff3636">213067405</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：')} <Text color="#ff3636">21306</Text>
          ，2+1+3+0+6=12 {t('牛二')}
        </Text>
        <Text>
          {t('闲家开奖号码：')} <Text color="#ff3636">67405</Text>
          ，6+7+4+0+5=22 {t('牛二')}
        </Text>
        <Text>
          {t('结果')}12345{t('同点')}
          {t('庄家赢')}
          {t('系统回款金额为：')}
        </Text>
        <Text>3000-2×300=2400</Text>
      </ColWrap>
      <ColWrap mt="10px">
        <Text>
          {t('您的转账金额为：')}
          1200
        </Text>
        <Text>
          000****
          <span
            dangerouslySetInnerHTML={{
              __html: renderNumberHighlight(
                '4fd1ac36ad6e9cfe4bc9e2',
                '#ff3636',
                '#575e71',
                'normal'
              )
            }}
          />
        </Text>
        <Text>
          {t('取出九位数字：')}
          <Text color="#ff3636">413669492</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：')}
          <Text color="#ff3636">41366</Text>
          ，4+1+3+6+6=20 {t('牛牛')}
        </Text>
        <Text>
          {t('闲家开奖号码：')}
          <Text color="#ff3636">69492</Text>
          ，6+9+4+9+2=30 {t('牛牛')}
        </Text>
        <Text>
          {t('结果')}678909{t('同点')}
          {t('系统回款金额为：')}
        </Text>
        <Text>1200</Text>
      </ColWrap>
    </Wrap>
  )
}
//五张牛牛
const Wznn = props => {
  const { t } = useTranslation()
  return (
    <Wrap>
      <AmountLimit {...props} />
      <Title name={t('中奖规则')} />
      <ColWrap>
        <Text color={'active'}>{t('玩法介绍：')}</Text>
        <Text>
          01、{t('获取您转账的')}
          <Text color="active">{t('区块哈希值（Block Hash）')}</Text>
          {t('最后')}
          <Text color="#ff3636">9</Text>
          {t('位为开奖结果')}，<Text color="#ff3636">{t('前5位')}</Text>
          {t('为“庄”')}，<Text color="#ff3636">{t('后5位')}</Text>
          {t('为“闲”')}'
        </Text>
        <Text>
          02、<Text color="#ff3636">{t('没牛')}：</Text>
          {t('五位数内随意三位数（字母为10）相加无法得出10的倍数点视为没牛')}
        </Text>
        <Text>
          03、<Text color="#ff3636">{t('有牛：')}</Text>
          {t(
            '五位数内随意三位数（字母为10）相加出得10的倍数为有牛，其余两位数相加取个位数字1-9为牛一至牛九, 为0则为牛牛'
          )}
        </Text>
        <Text color={'active'}>{t('比较大小：')}</Text>
        <Text>
          01、{t('有牛大于没牛，同为没牛状态下只比一张，字母大于数字：')}
        </Text>
        <Text>
          02、
          <span
            dangerouslySetInnerHTML={{
              __html: renderAlphanumericHighlight(
                'a>b>c>d>e>f>0>9>8>7>6>5>4>3>2>1',
                '#ff3636',
                '#575e71'
              )
            }}
          />
        </Text>
        <Text color={'active'}>{t('规则：')}</Text>
        <Text>01、{t('庄家赢=转账金额－庄牛盈利倍数')}</Text>
        <Text>02、{t('闲家赢=转账金额＋(闲牛倍数×本金)－(盈利×5%)')}</Text>
        <Text>03、{t('有牛同点：1～5点同点庄赢，6～0同点全额退款')}</Text>
        <Text>
          04、
          {t(
            '没牛同字母庄赢一倍，没牛无字母取最大数字比较大小，数值同点全额退款'
          )}
        </Text>
      </ColWrap>
      <Title name={t('中奖实例')} />
      <ColWrap>
        <Text>{t('有牛')}：</Text>
        <Text>
          {t('您的转账金额为：')}
          <Text color="#ff3636">1000</Text>
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')}000****
          <Text color="#ff3636">*fa7a95df5</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：')}fa7a9，10+10+7+10+9=46 {t('牛六')}
        </Text>
        <Text>
          {t('闲家开奖号码：')}95df5，9+5+10+10+5=39 {t('牛九')}
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('闲家赢')}</Text>
          {t('系统回款金额为：')}
        </Text>
        <Text>1000+9×100-900×5%=1855</Text>
      </ColWrap>

      <ColWrap mt="10px">
        <Text>{t('有牛同点：')}</Text>
        <Text>
          {t('您的转账金额为：')}
          <Text color="#ff3636">3000</Text>
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')}000*****
          <Text color="#ff3636">2b2ca02c2</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：')}2b2ca，2+10+2+10+10=34 {t('牛四')}
        </Text>
        <Text>
          {t('闲家开奖号码：')}a02c2，10+0+2+10+2=24 {t('牛四')}
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('庄家赢')}</Text>
          {t('系统回款金额为：')}
        </Text>
        <Text>3000-4×300=1800</Text>
      </ColWrap>

      <ColWrap mt="10px">
        <Text>{t('有牛同点：')}</Text>
        <Text>
          {t('您的转账金额为：')}
          <Text color="#ff3636">1200</Text>
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')}000*****
          <Text color="#ff3636">c1b727d1f</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：')}c1b72，10+1+10+7+2=30 {t('牛牛')}
        </Text>
        <Text>
          {t('闲家开奖号码：')}27d1f，2+7+10+1+10=30 {t('牛牛')}
        </Text>
        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('67890同点和')}</Text>
          {t('全额退款：')}
        </Text>
        <Text>1200</Text>
      </ColWrap>

      <ColWrap mt="10px">
        <Text>{t('没牛有字母：')}</Text>
        <Text>
          {t('您的转账金额为：')}
          <Text color="#ff3636">1000</Text>
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')}000*****
          <Text color="#ff3636">ab395df42</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：ab395，任意三位数相加无法得出10的倍数，没牛')}
        </Text>
        <Text>
          {t('闲家开奖号码：5df42，任意三位数相加无法得出10的倍数，没牛')}
        </Text>
        <Text>{t('取庄闲结果对比字母，庄最大a，闲最大d，a大于d')}</Text>

        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('庄家赢一倍')}</Text>
          {t('系统回款金额为：')}
        </Text>
        <Text>1000-1×100=900</Text>
      </ColWrap>

      <ColWrap mt="10px">
        <Text>{t('没牛无字母：')}</Text>
        <Text>
          {t('您的转账金额为：')}
          <Text color="#ff3636">1000</Text>
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')}000*****
          <Text color="#ff3636">333653330</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：33365，任意三位数相加无法得出10的倍数，没牛')}
        </Text>
        <Text>
          {t('闲家开奖号码：53330，任意三位数相加无法得出10的倍数，没牛')}
        </Text>
        <Text>
          {t('取庄闲结果无字母对比最大数值，庄最大6，闲最大0，0大于6')}
        </Text>

        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('闲家赢一倍')}</Text>
          {t('系统回款金额为：')}
        </Text>
        <Text>1000+1×100=1100</Text>
      </ColWrap>

      <ColWrap mt="10px">
        <Text>{t('没牛无字母同点：')}</Text>
        <Text>
          {t('您的转账金额为：')}
          <Text color="#ff3636">1000</Text>
        </Text>
        <Text>
          {t('该笔转账的区块哈希为：')}000*****
          <Text color="#ff3636">333053330</Text>
        </Text>
        <Text>
          {t('庄家开奖号码：33305，任意三位数相加无法得出10的倍数，没牛')}
        </Text>
        <Text>
          {t('闲家开奖号码：53330，任意三位数相加无法得出10的倍数，没牛')}
        </Text>
        <Text>{t('取庄闲结果无字母最大数值同点5')}</Text>

        <Text>
          {t('结果')}
          <Text color="#ff3636">{t('和')}</Text>
          {t('全额退款')}
        </Text>
        <Text>1000</Text>
      </ColWrap>
    </Wrap>
  )
}

const IntroduceMaps = {
  niuniu: Niuniu,
  xyhx: Xyhx,
  xyzx: Xyzx,
  xyds: Xyds,
  wsds: Wsds,
  wsdx: Wsdx,
  yfcwsds: Cpcwsds,
  sfcwsds: Cpcwsds,
  wfcwsds: Cpcwsds,
  wznn: Wznn,
  lmhx: Wshx,
  jmhx: Wshx,
  swmhx: Wshx,
  ssmhx: Wshx
}

// 游戏规则玩法金额限制模板
export const IntroduceContents = ({ modelStore, ...props }) => {
  const Component = IntroduceMaps[modelStore.type] || null
  const { odds } = modelStore
  const isMobile = hasMobile()

  return (
    <StartFlex
      flexDirection="column"
      style={{
        position: 'relative'
      }}
    >
      <Img
        src={require(`assets/help/${modelStore?.type}.jpg`)}
        width="100%"
        height="auto"
      />
      {/* 抽水 */}
      {isMobile ? (
        <CenterFlex
          height="20px"
          width="60px"
          borderRadius="0 0 0 30px"
          style={{
            position: 'absolute',
            top: '22px',
            right: '0',
            background: '#345a8c'
          }}
        >
          <Text
            style={{
              fontSize: '12px',
              color: '#fff',
              fontWeight: 'bold',
              fontStyle: 'italic'
            }}
          >
            {odds}
          </Text>
        </CenterFlex>
      ) : (
        <CenterFlex
          height="50px"
          width="120px"
          borderRadius="0 0 0 30px"
          style={{
            position: 'absolute',
            top: '55px',
            right: '0',
            background: '#345a8c'
          }}
        >
          <Text
            style={{
              fontSize: '24px',
              color: '#fff',
              fontWeight: 'bold',
              fontStyle: 'italic'
            }}
          >
            {odds}
          </Text>
        </CenterFlex>
      )}
      <Component {...modelStore} odds={parseFloat(odds)} {...props} />
    </StartFlex>
  )
}
export default IntroduceContents

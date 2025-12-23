import React from 'react'
import styled from 'styled-components'
import { CommonSpan } from './Text'
import { TitleLeft } from './home'
import { StartFlex } from './Flex'
import { useTranslation } from 'react-i18next'
import {
  renderNumberHighlight,
  renderAlphanumericHighlight,
  renderLastNumberHighlight
} from 'utils'
const IntroduceContentsView = styled.div`
  border-radius: 8px;
  overflow: hidden;
  box-sizing: border-box;
  background-color: #fff;
  padding: 10px;
  margin: 15px 0;
`
const IntroduceContentsInnerView = styled.div`
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  box-sizing: border-box;
  background-color: #f3f7ff;
  padding: 10px;
`
const Dan = ({ scope1, scope2 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT {t('参与数量只支持')} {scope1}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX {t('参与数量只支持')}
            {scope2}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略。')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name="中奖规则" />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t(
              '单玩法：转账后的区块哈希值（Block Hash）最后一个数字为1/3/5/7/9,则视为中奖'
            )}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t(
              '中奖后系统自动返还转账金额1.95倍的同类数字币。(由于区块链技术为了保证资金安全，每笔交易都需记录，防篡改，且全球使用数字币人口庞大，转账后可能会出现些许延迟到账情况，敬请耐心等待)'
            )}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name="中奖实例" />
        <IntroduceContentsInnerView style={{ alignItems: 'center' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：1000')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您下注的地址为【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            {t('】')}：
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****9ef
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              7
            </CommonSpan>
            a
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母后的最后一个数字为单数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('则视为')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('中奖')}
            </CommonSpan>
            {t('，系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('1000*1.95=1950')}
          </CommonSpan>
        </IntroduceContentsInnerView>
        <IntroduceContentsInnerView
          style={{ alignItems: 'center', marginTop: '10px' }}
        >
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：1000')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您下注的地址为【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            {t('】')}：
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****9ef
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              8
            </CommonSpan>
            a
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母后的最后一个数字为双数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('未中奖')}
            </CommonSpan>
            {t('系统不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
const Shuang = ({ scope1, scope2 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT{t('参与数量只支持')}
            {scope1}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX{t('参与数量只支持')}
            {scope2}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略。')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('中奖规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t(
              '双玩法：转账后的区块哈希值（Block Hash）最后一个数字为0/2/4/6/8,则视为中奖'
            )}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t(
              '中奖后系统自动返还转账金额1.95倍的同类数字币。(由于区块链技术为了保证资金安全，每笔交易都需记录，防篡改，且全球使用数字币人口庞大，转账后可能会出现些许延迟到账情况，敬请耐心等待)'
            )}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name={t('中奖实例')} />
        <IntroduceContentsInnerView style={{ alignItems: 'center' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：1000')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您下注的地址为【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            {t('】')}：
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}000*****9ef
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              6
            </CommonSpan>
            a
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母后的最后一个数字为双数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('则视为')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('中奖')}
            </CommonSpan>
            {t('，系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('1000*1.95=1950')}
          </CommonSpan>
        </IntroduceContentsInnerView>
        <IntroduceContentsInnerView
          style={{ alignItems: 'center', marginTop: '10px' }}
        >
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：1000')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您下注的地址为【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            {t('】')}：
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}000*****9ef
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              5
            </CommonSpan>
            a
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母后的最后一个数字为单数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('未中奖')}
            </CommonSpan>
            {t('系统不返还数字币。')}
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
const Niuniu = ({ scope2, scope1 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT{t('转账数量只支持')} {scope1}
            {t('，投注金额是转账金额的十分之一。')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX{t('转账数量只支持')}
            {scope2}
            {t('，投注金额是转账金额的十分之一。')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略。')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('中奖规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            获取您转账的
            <CommonSpan color="active" fontWeight="bold">
              区块哈希值（Block Hash）
            </CommonSpan>
            <CommonSpan color="#D9001B" fontWeight="bold">
              忽略字母
            </CommonSpan>
            取最后
            <CommonSpan color="#D9001B" fontWeight="bold">
              9
            </CommonSpan>
            位纯数字作为开奖结果，
            <CommonSpan color="#D9001B" fontWeight="bold">
              前5位
            </CommonSpan>
            之和为“庄”，
            <CommonSpan color="#D9001B" fontWeight="bold">
              后5位
            </CommonSpan>
            之和为“闲”，
            <CommonSpan color="active" fontWeight="bold">
              中间数字
            </CommonSpan>
            共用，5位数之和取
            <CommonSpan color="#D9001B" fontWeight="bold">
              个位数
            </CommonSpan>
            庄闲比较大小，个位数字1-9为牛一至牛九, 为0则为牛牛
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            如
            <CommonSpan color="active" fontWeight="bold">
              区块哈希值（Block Hash）
            </CommonSpan>
            为000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight(
                  '322ca52a43B45',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            3+2+2+5+2=14，取个位数【
            <CommonSpan color="#D9001B" fontWeight="bold">
              4
            </CommonSpan>
            】代表庄
            <CommonSpan color="active" fontWeight="bold">
              牛四
            </CommonSpan>
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            2+4+3+4+5=18，取个位数【
            <CommonSpan color="#D9001B" fontWeight="bold">
              8
            </CommonSpan>
            】代表闲
            <CommonSpan color="active" fontWeight="bold">
              牛八
            </CommonSpan>
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家赢=转账金额－庄牛盈利倍数')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家赢=转账金额＋(闲牛倍数×本金)－(盈利×7%)')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('同点：1～5点同点庄赢，6～0同点全额退款')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name={t('中奖实例')} />
        <IntroduceContentsInnerView>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            1000
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            000****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight(
                  '3fd1ac36ad5e3cfe3bc3e5',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取出九位数字：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              313653335
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              31365
            </CommonSpan>
            ，3+1+3+6+5=18 {t('牛八')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              53335
            </CommonSpan>
            ，5+3+3+3+5=19 {t('牛九')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            {t('闲家赢')}
            {t('系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1000+9×100-900×7%=1837
          </CommonSpan>
        </IntroduceContentsInnerView>
        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            3000
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            000****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight(
                  '2fd1ac30ad6e7cfe4bc0e5',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取出九位数字：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              213067405
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：')}{' '}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              21306
            </CommonSpan>
            ，2+1+3+0+6=12 {t('牛二')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：')}{' '}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              67405
            </CommonSpan>
            ，6+7+4+0+5=22 {t('牛二')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}12345{t('同点')}
            {t('庄家赢')}
            {t('系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            3000-2×300=2400
          </CommonSpan>
        </IntroduceContentsInnerView>
        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            1200
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            000****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight(
                  '4fd1ac36ad6e9cfe4bc9e2',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取出九位数字：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              413669492
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              41366
            </CommonSpan>
            ，4+1+3+6+6=20 {t('牛牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              69492
            </CommonSpan>
            ，6+9+4+9+2=30 {t('牛牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}678909{t('同点')}
            {t('系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1200
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
//五张牛
const Wznn = ({ scope2, scope1 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT{t('转账数量只支持')} {scope1}
            {t('，投注金额是转账金额的十分之一。')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX{t('转账数量只支持')}
            {scope2}
            {t('，投注金额是转账金额的十分之一。')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略。')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('中奖规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('玩法介绍：')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            获取您转账的
            <CommonSpan color="active" fontWeight="bold">
              区块哈希值（Block Hash）
            </CommonSpan>
            最后
            <CommonSpan color="#D9001B" fontWeight="bold">
              9
            </CommonSpan>
            位为开奖结果，
            <CommonSpan color="#D9001B" fontWeight="bold">
              前5位
            </CommonSpan>
            为“庄”，
            <CommonSpan color="#D9001B" fontWeight="bold">
              后5位
            </CommonSpan>
            为“闲”'
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            <CommonSpan color="#D9001B" fontWeight="bold">
              {t('没牛：')}
            </CommonSpan>
            {t('五位数内随意三位数（字母为10）相加无法得出10的倍数点视为没牛')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            <CommonSpan color="active" fontWeight="bold">
              {t('有牛：')}
            </CommonSpan>
            {t(
              '五位数内随意三位数（字母为10）相加出得10的倍数为有牛，其余两位数相加取个位数字1-9为牛一至牛九, 为0则为牛牛'
            )}
          </CommonSpan>
        </StartFlex>

        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('比较大小：')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('有牛大于没牛，同为没牛状态下只比一张，字母大于数字：')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            <span
              dangerouslySetInnerHTML={{
                __html: renderAlphanumericHighlight(
                  'a>b>c>d>e>f>0>9>8>7>6>5>4>3>2>1',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
        </StartFlex>

        <StartFlex style={{ alignItems: 'flex-start' }} mt="20px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('规则：')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家赢=转账金额－庄牛盈利倍数')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家赢=转账金额＋(闲牛倍数×本金)－(盈利×5%)')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('有牛同点：1～5点同点庄赢，6～0同点全额退款')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t(
              '没牛同字母庄赢一倍，没牛无字母取最大数字比较大小，数值同点全额退款'
            )}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name={t('中奖实例')} />

        <IntroduceContentsInnerView>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('有牛：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              1000
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}000****
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              *fa7a95df5
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：')}fa7a9，10+10+7+10+9=46 {t('牛六')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：')}95df5，9+5+10+10+5=39 {t('牛九')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('闲家赢')}
            </CommonSpan>
            {t('系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1000+9×100-900×5%=1855
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('有牛同点：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              3000
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}000*****
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              2b2ca02c2
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：')}2b2ca，2+10+2+10+10=34 {t('牛四')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：')}a02c2，10+0+2+10+2=24 {t('牛四')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('庄家赢')}
            </CommonSpan>
            {t('系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            3000-4×300=1800
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('有牛同点：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              1200
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}000*****
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              c1b727d1f
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：')}c1b72，10+1+10+7+2=30 {t('牛牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：')}27d1f，2+7+10+1+10=30 {t('牛牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('67890同点和')}
            </CommonSpan>
            {t('全额退款：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1200
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('没牛有字母：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              1000
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}000*****
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              ab395df42
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：ab395，任意三位数相加无法得出10的倍数，没牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：5df42，任意三位数相加无法得出10的倍数，没牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取庄闲结果对比字母，庄最大a，闲最大d，a大于d')}
          </CommonSpan>

          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('庄家赢一倍')}
            </CommonSpan>
            {t('系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1000-1×100=900
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('没牛无字母：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              1000
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}000*****
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              333653330
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：33365，任意三位数相加无法得出10的倍数，没牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：53330，任意三位数相加无法得出10的倍数，没牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取庄闲结果无字母对比最大数值，庄最大6，闲最大0，0大于6')}
          </CommonSpan>

          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('闲家赢一倍')}
            </CommonSpan>
            {t('系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1000+1×100=1100
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('没牛无字母同点：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              1000
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')}000*****
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              333053330
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('庄家开奖号码：33305，任意三位数相加无法得出10的倍数，没牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('闲家开奖号码：53330，任意三位数相加无法得出10的倍数，没牛')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取庄闲结果无字母最大数值同点5')}
          </CommonSpan>

          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('和')}
            </CommonSpan>
            {t('全额退款')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1000
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
const Xyhx = ({ scope1, scope2 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT{t('转账数量只支持')}
            {scope1}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX{t('转账数量只支持')}
            {scope2}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略。')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('中奖规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            获取您转账的
            <CommonSpan color="active" fontWeight="bold">
              区块哈希值（Block Hash）
            </CommonSpan>
            最后两位分别为
            <CommonSpan color="#D9001B" fontWeight="bold">
              数字
            </CommonSpan>
            和
            <CommonSpan color="active" fontWeight="bold">
              字母
            </CommonSpan>
            为中奖
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            如
            <CommonSpan color="active" fontWeight="bold">
              区块哈希值（Block Hash）
            </CommonSpan>
            为000*********f6da2ef
            <CommonSpan color="#D9001B" fontWeight="bold">
              b6
            </CommonSpan>{' '}
            = 中奖
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            中奖后系统自动返还转账金额1.98倍的同类数字币
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name={t('中奖实例')} />
        <IntroduceContentsInnerView style={{ alignItems: 'center' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转账金额为：1001')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：000*****9e3a')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值最后两位3a为“数字+字母”组合')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果中奖转账金额为1001*1.98=1981.98')}
          </CommonSpan>
        </IntroduceContentsInnerView>
        <IntroduceContentsInnerView
          style={{ alignItems: 'center', marginTop: '10px' }}
        >
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转账金额为：2800.03')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：000*****9ec4')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值最后两位c4为“字母+数字”组合')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果中奖系统汇款金额为：2800*1.98=5544')}
          </CommonSpan>
        </IntroduceContentsInnerView>
        <IntroduceContentsInnerView
          style={{ alignItems: 'center', marginTop: '10px' }}
        >
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转账金额为：1051')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：000*****9ead')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值最后两位ad为“字母+字母”组合')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果未中奖不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>
        <IntroduceContentsInnerView
          style={{ alignItems: 'center', marginTop: '10px' }}
        >
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转账金额为：2224.31')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：000*****9e71')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值最后两位71为“数字+数字”组合')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果未中奖不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
const Xyzx = ({ scope1, scope2 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('投注规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('根据押注的个位数来判定下注类型: ')}
          </CommonSpan>
        </StartFlex>
        <div style={{ paddingLeft: '24px' }}>
          <StartFlex style={{ alignItems: 'flex-start' }}>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('下注100')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('1')}
              </CommonSpan>
              {t('USDT')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('个位数')}
              </CommonSpan>
              {t('为1识别为押')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('庄')}
              </CommonSpan>
              {t('赢')}
            </CommonSpan>
          </StartFlex>
          <StartFlex style={{ alignItems: 'flex-start' }}>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('下注100')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('2')}
              </CommonSpan>
              {t('USDT')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('个位数')}
              </CommonSpan>
              {t('为2识别为押')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('闲')}
              </CommonSpan>
              {t('赢')}
            </CommonSpan>
          </StartFlex>
          <StartFlex style={{ alignItems: 'flex-start' }}>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('下注100')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('3')}
              </CommonSpan>
              {t('USDT')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('个位数')}
              </CommonSpan>
              {t('为3识别为押')}
              <CommonSpan color="active" fontWeight="bolder">
                {t('和')}
              </CommonSpan>
              {t('赢')}
            </CommonSpan>
          </StartFlex>
          <StartFlex style={{ alignItems: 'flex-start' }} mt="25px">
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('押注庄赢，比较点数后，庄赢则赔1.95倍')}
            </CommonSpan>
          </StartFlex>
          <StartFlex style={{ alignItems: 'flex-start' }}>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('押注闲赢，比较点数后，闲赢则赔1.95倍')}
            </CommonSpan>
          </StartFlex>
          <StartFlex style={{ alignItems: 'flex-start' }}>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('押注和赢，比较点数后，和赢则赔8倍')}
            </CommonSpan>
          </StartFlex>
        </div>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('个位数为')}
            <CommonSpan color="active" fontWeight="bold">
              {t('其他数字')}
            </CommonSpan>
            {t('，识别为')}
            <CommonSpan color="active" fontWeight="bold">
              {t('无效押注')}
            </CommonSpan>
            {t('，扣除千分之一手续费后原路退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注庄或闲，开和，扣除一半本金后原路退回')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT{t('转账数量只支持')}
            {scope1}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX{t('转账数量只支持')}
            {scope2}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('中奖规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <StartFlex
            flexDirection="column"
            style={{ alignItems: 'flex-start' }}
          >
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              获取您转账的
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）
              </CommonSpan>
              <CommonSpan color="#D9001B" fontWeight="bold">
                忽略字母
              </CommonSpan>
              取最后
              <CommonSpan color="#D9001B" fontWeight="bold">
                5
              </CommonSpan>
              位纯数字作为开奖结果，
              <CommonSpan color="#D9001B" fontWeight="bold">
                前3位
              </CommonSpan>
              之和取个位数为
              <CommonSpan color="active" fontWeight="bold">
                庄点数，
              </CommonSpan>
              <CommonSpan color="#D9001B" fontWeight="bold">
                后3位
              </CommonSpan>
              之和取个位数为
              <CommonSpan color="active" fontWeight="bold">
                闲点数，中间数
              </CommonSpan>
              共用，0点最小，9点最大
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              如
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）
              </CommonSpan>
              为000*****
              <span
                dangerouslySetInnerHTML={{
                  __html: renderNumberHighlight('52a3B45', '#D9001B', '#7f7f7f')
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              5+2+3=10，取个位数【
              <CommonSpan color="#D9001B" fontWeight="bold">
                0
              </CommonSpan>
              】代表庄的点数
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              3+4+5=12，取个位数【
              <CommonSpan color="#D9001B" fontWeight="bold">
                2
              </CommonSpan>
              】代表闲的点数
            </CommonSpan>
          </StartFlex>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name={t('中奖实例')} />

        <IntroduceContentsInnerView>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转账金额为：')}1001
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('识别为押')}
            <CommonSpan color="active" fontWeight="bold">
              {t('庄')}
            </CommonSpan>
            {t('赢')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的Block hash为：')}000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight('11a7B41', '#D9001B', '#7f7f7f')
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1+1+7=9 取个位数
            <CommonSpan color="#D9001B" fontWeight="bold">
              9
            </CommonSpan>
            代表庄的点数
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            7+4+1=12 取个位数
            <CommonSpan color="#D9001B" fontWeight="bold">
              2
            </CommonSpan>
            代表闲的点数
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖为')}
            <CommonSpan color="active" fontWeight="bold">
              {t('庄')}
            </CommonSpan>
            {t('赢')}:
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果中奖系统回款金额为')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1001*1.95=1951.95
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转账金额为：')}3223
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('识别为押')}
            <CommonSpan color="active" fontWeight="bold">
              {t('和')}
            </CommonSpan>
            {t('赢')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的Block hash为：')}000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight('11a7B48', '#D9001B', '#7f7f7f')
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1+1+7=9 取个位数
            <CommonSpan color="#D9001B" fontWeight="bold">
              9
            </CommonSpan>
            代表庄的点数
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            7+4+8=19 取个位数
            <CommonSpan color="#D9001B" fontWeight="bold">
              9
            </CommonSpan>
            代表闲的点数
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖为')}
            <CommonSpan color="active" fontWeight="bold">
              {t('和')}
            </CommonSpan>
            {t('赢')}8倍
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果中奖系统回款金额为')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            3223*8=25784
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转账金额为：')}1002
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('识别为押')}
            <CommonSpan color="active" fontWeight="bold">
              {t('闲')}
            </CommonSpan>
            {t('赢')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的Block hash为：')}000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight('11a7B48', '#D9001B', '#7f7f7f')
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1+1+7=9 取个位数
            <CommonSpan color="#D9001B" fontWeight="bold">
              9
            </CommonSpan>
            代表庄的点数
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            7+4+8=19 取个位数
            <CommonSpan color="#D9001B" fontWeight="bold">
              9
            </CommonSpan>
            代表闲的点数
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖为')}
            <CommonSpan color="active" fontWeight="bold">
              {t('和')}
            </CommonSpan>
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('扣除一半本金后原路退回')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1002*0.5=501
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转账金额为：')}2003
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('识别为押')}
            <CommonSpan color="active" fontWeight="bold">
              {t('和')}
            </CommonSpan>
            {t('赢')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的Block hash为：')}000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight('11a7B40', '#D9001B', '#7f7f7f')
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            1+1+7=9 取个位数
            <CommonSpan color="#D9001B" fontWeight="bold">
              9
            </CommonSpan>
            代表庄的点数
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            7+4+0=11 取个位数
            <CommonSpan color="#D9001B" fontWeight="bold">
              1
            </CommonSpan>
            代表闲的点数
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖为')}
            <CommonSpan color="active" fontWeight="bold">
              {t('庄')}
            </CommonSpan>
            {t('赢')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果未中奖不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
const Xyds = ({ scope1, scope2 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('投注规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <StartFlex
            flexDirection="column"
            style={{ alignItems: 'flex-start' }}
          >
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('根据转账金额')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('决定押注单双（忽略小数），如：')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}100
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                1
              </CommonSpan>
              ,
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为单数，押注为单；')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}100
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                0
              </CommonSpan>
              ,
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为双数，押注为双；')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}233
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                3
              </CommonSpan>
              .98，{t('将自动')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('忽略小数点')}
              </CommonSpan>
              {t('后数值，')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为单数，押注为单')}
            </CommonSpan>
          </StartFlex>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT {t('参与数量只支持')} {scope1}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX {t('参与数量只支持')}
            {scope2}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略。')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name="中奖规则" />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <StartFlex
            flexDirection="column"
            style={{ alignItems: 'flex-start' }}
          >
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('获取您转账的')}
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）忽略字母
              </CommonSpan>
              {t('取最后')}
              <CommonSpan color="#D9001B" fontWeight="bold">
                3
              </CommonSpan>
              {t('位纯数字之和，作为开奖结果')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              如
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）
              </CommonSpan>
              为000...
              <span
                dangerouslySetInnerHTML={{
                  __html: renderNumberHighlight('a3B45', '#D9001B', '#7f7f7f')
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              3+4+5=12 【
              <CommonSpan color="#D9001B" fontWeight="bold">
                12
              </CommonSpan>
              】为开奖【
              <CommonSpan color="active" fontWeight="bold">
                双
              </CommonSpan>
              】
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              <span
                dangerouslySetInnerHTML={{
                  __html: renderNumberHighlight(
                    '开奖结果个位数数字为1/3/5/7/9为押单中奖',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              <span
                dangerouslySetInnerHTML={{
                  __html: renderNumberHighlight(
                    '开奖结果个位数数字为0/2/4/6/8为押双中奖',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
          </StartFlex>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('中奖后系统自动返还转账金额1.95倍的同类数字币')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name="中奖实例" />

        <IntroduceContentsInnerView>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1001
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight('79ef7a', '#D9001B', '#7f7f7f')
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 7＋9＋7=23
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后3位纯数字之和为单数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('则视为')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('中奖')}
            </CommonSpan>
            {t('，系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('1001*1.95=1951.95')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}2022
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight('39ef6a', '#D9001B', '#7f7f7f')
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 3＋9＋6=18
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后3位纯数字之和为双数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('则视为')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('中奖')}
            </CommonSpan>
            {t('，系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('2022*1.95=3942.90')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1999
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight('59ef4a', '#D9001B', '#7f7f7f')
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 5＋9＋4=18
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后3位纯数字之和为双数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('未中奖')}
            </CommonSpan>
            {t('系统不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1996.1
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderNumberHighlight('39ef1a', '#D9001B', '#7f7f7f')
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 3＋9＋1=13
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后3位纯数字之和为单数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('未中奖')}
            </CommonSpan>
            {t('系统不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
const Wsds = ({ scope1, scope2 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('投注规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <StartFlex
            flexDirection="column"
            style={{ alignItems: 'flex-start' }}
          >
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('根据转账金额')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('决定押注单双（忽略小数），如：')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}100
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                1
              </CommonSpan>
              ,
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为单数，押注为单；')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}100
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                0
              </CommonSpan>
              ,
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为双数，押注为双；')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}233
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                3
              </CommonSpan>
              .98，{t('将自动')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('忽略小数点')}
              </CommonSpan>
              {t('后数值，')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为单数，押注为单')}
            </CommonSpan>
          </StartFlex>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT {t('参与数量只支持')} {scope1}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX {t('参与数量只支持')}
            {scope2}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略。')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name="中奖规则" />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <StartFlex
            flexDirection="column"
            style={{ alignItems: 'flex-start' }}
          >
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('获取您转账的')}
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）忽略字母
              </CommonSpan>
              {t('取最后')}
              <CommonSpan color="#D9001B" fontWeight="bold">
                1
              </CommonSpan>
              {t('位纯数字，作为开奖结果')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              如
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）
              </CommonSpan>
              为000...
              <span
                dangerouslySetInnerHTML={{
                  __html: renderLastNumberHighlight(
                    'a3B45',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              【
              <CommonSpan color="#D9001B" fontWeight="bold">
                5
              </CommonSpan>
              】为开奖【
              <CommonSpan color="active" fontWeight="bold">
                单
              </CommonSpan>
              】
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              如
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）
              </CommonSpan>
              为000...
              <span
                dangerouslySetInnerHTML={{
                  __html: renderLastNumberHighlight(
                    'a3B4f',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              【
              <CommonSpan color="#D9001B" fontWeight="bold">
                4
              </CommonSpan>
              】为开奖【
              <CommonSpan color="active" fontWeight="bold">
                双
              </CommonSpan>
              】
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              <span
                dangerouslySetInnerHTML={{
                  __html: renderNumberHighlight(
                    '开奖结果数字为1/3/5/7/9为押单中奖',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              <span
                dangerouslySetInnerHTML={{
                  __html: renderNumberHighlight(
                    '开奖结果数字为0/2/4/6/8为押双中奖',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
          </StartFlex>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('中奖后系统自动返还转账金额1.95倍的同类数字币')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name="中奖实例" />

        <IntroduceContentsInnerView>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1001
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  '79ef7a',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 7
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后1位纯数字为单数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('则视为')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('中奖')}
            </CommonSpan>
            {t('，系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('1001*1.95=1951.95')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}2022
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  '39ef6a',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 6
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后1位纯数字为双数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('则视为')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('中奖')}
            </CommonSpan>
            {t('，系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('2022*1.95=3942.90')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1999
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  '59ef4a',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 4
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后1位纯数字为双数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('未中奖')}
            </CommonSpan>
            {t('系统不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1996.1
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('该笔转账的区块哈希为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  '39ef1a',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 1
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后1位纯数字为单数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('未中奖')}
            </CommonSpan>
            {t('系统不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
const Yfcwsds = ({ scope1, scope2 }) => {
  const { t } = useTranslation()
  return (
    <div style={{ padding: '10px', boxSizing: 'border-box' }}>
      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name={t('投注规则')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <StartFlex
            flexDirection="column"
            style={{ alignItems: 'flex-start' }}
          >
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('根据转账金额')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('决定押注单双（忽略小数），如：')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}100
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                1
              </CommonSpan>
              ,
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为单数，押注为单；')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}100
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                0
              </CommonSpan>
              ,
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为双数，押注为双；')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('转账金额')}233
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                3
              </CommonSpan>
              .98，{t('将自动')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('忽略小数点')}
              </CommonSpan>
              {t('后数值，')}
              <CommonSpan
                color="active"
                fontSize="12px"
                lineHeight="20px"
                fontWeight="bolder"
              >
                {t('个位数')}
              </CommonSpan>
              {t('为单数，押注为单')}
            </CommonSpan>
          </StartFlex>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'jexz_l'} name={t('金额限制')} />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            USDT {t('参与数量只支持')} {scope1}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            TRX {t('参与数量只支持')}
            {scope2}。
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            03、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('转帐时低于或高于限额时，视为无效投注，不进行返奖，不给予退回')}
          </CommonSpan>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            04、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('仅支持整数币参与抽奖，小数部分将自动忽略。')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjgz_l'} name="中奖规则" />
        <StartFlex style={{ alignItems: 'flex-start' }} mt="10px">
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            01、
          </CommonSpan>
          <StartFlex
            flexDirection="column"
            style={{ alignItems: 'flex-start' }}
          >
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('每隔20个区块从Tron波场公网采集一次结果，预定尾数为')}
              00、20、40、60、80{t('的开奖区块的')}
              <CommonSpan color="active" fontWeight="bold">
                {t('区块哈希值（Block Hash）')}
              </CommonSpan>
              {t('作为开奖结果')}
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              {t('当投注区块为开奖区块时，以当前开奖区块为开奖结果，例')}
              00-20-40-60-80
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              如
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）
              </CommonSpan>
              为000...
              <span
                dangerouslySetInnerHTML={{
                  __html: renderLastNumberHighlight(
                    'a3B45',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              【
              <CommonSpan color="#D9001B" fontWeight="bold">
                5
              </CommonSpan>
              】为开奖【
              <CommonSpan color="active" fontWeight="bold">
                单
              </CommonSpan>
              】
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              如
              <CommonSpan color="active" fontWeight="bold">
                区块哈希值（Block Hash）
              </CommonSpan>
              为000...
              <span
                dangerouslySetInnerHTML={{
                  __html: renderLastNumberHighlight(
                    'a3B4f',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              【
              <CommonSpan color="#D9001B" fontWeight="bold">
                4
              </CommonSpan>
              】为开奖【
              <CommonSpan color="active" fontWeight="bold">
                双
              </CommonSpan>
              】
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              <span
                dangerouslySetInnerHTML={{
                  __html: renderNumberHighlight(
                    '开奖结果数字为1/3/5/7/9为押单中奖',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
            <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
              <span
                dangerouslySetInnerHTML={{
                  __html: renderNumberHighlight(
                    '开奖结果数字为0/2/4/6/8为押双中奖',
                    '#D9001B',
                    '#7f7f7f'
                  )
                }}
              />
            </CommonSpan>
          </StartFlex>
        </StartFlex>
        <StartFlex style={{ alignItems: 'flex-start' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            02、
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('中奖后系统自动返还转账金额1.95倍的同类数字币')}
          </CommonSpan>
        </StartFlex>
      </IntroduceContentsView>

      <IntroduceContentsView>
        <TitleLeft img={'zjsl_l'} name="中奖实例" />

        <IntroduceContentsInnerView>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1001
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖区块哈希值为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  '79ef7a',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 7
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后1位纯数字为单数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('则视为')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('中奖')}
            </CommonSpan>
            {t('，系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('1001*1.95=1951.95')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}2022
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖区块哈希值为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  '39ef6a',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 6
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后1位纯数字为双数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('则视为')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('中奖')}
            </CommonSpan>
            {t('，系统回款金额为：')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('2022*1.95=3942.90')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1999
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖区块哈希值为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  '59ef4a',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 4
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后1位纯数字为双数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('未中奖')}
            </CommonSpan>
            {t('系统不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>

        <IntroduceContentsInnerView style={{ marginTop: '10px' }}>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('您的转账金额为：')}1996.1
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('押注：【')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('双')}
            </CommonSpan>
            {t('】')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖区块哈希值为：')} 000*****
            <span
              dangerouslySetInnerHTML={{
                __html: renderLastNumberHighlight(
                  '39ef1a',
                  '#D9001B',
                  '#7f7f7f'
                )
              }}
            />
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('取值：')} 1
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('区块哈希值忽略字母最后1位纯数字为单数')}
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('开奖结果为')}【
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('单')}
            </CommonSpan>
            】
          </CommonSpan>
          <CommonSpan color="#7f7f7f" fontSize="12px" lineHeight="20px">
            {t('结果')}
            <CommonSpan color="#D9001B" fontSize="12px" lineHeight="20px">
              {t('未中奖')}
            </CommonSpan>
            {t('系统不返还数字币')}
          </CommonSpan>
        </IntroduceContentsInnerView>
      </IntroduceContentsView>
    </div>
  )
}
const IntroduceMaps = {
  dan: Dan,
  shuang: Shuang,
  niuniu: Niuniu,
  xyhx: Xyhx,
  xyzx: Xyzx,
  xyds: Xyds,
  wsds: Wsds,
  yfcwsds: Yfcwsds,
  sfcwsds: Yfcwsds,
  wfcwsds: Yfcwsds,
  wznn: Wznn
}
// 游戏规则玩法金额限制模板
export const IntroduceContents = ({ modelStore, ...props }) => {
  const Component = IntroduceMaps[modelStore.type] || null
  return <Component {...modelStore} {...props} />
}
export default IntroduceContents

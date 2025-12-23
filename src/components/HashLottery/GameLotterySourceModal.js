import React from 'react'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import MessageModel, { MessageModelBottom } from 'components/MessageModel'
import { setVisible } from 'slices/ui'
import { hasMobile, renderNumberHighlight } from 'utils'
import { Flex, StartFlex, Text as TextTag } from 'components/El'
import styled from 'styled-components'
// import Empty from 'components/Empty'

const Text = styled(TextTag)`
  word-break: break-word;
`

const Section = styled(Flex)`
  padding: 5px 10px;
  border-radius: 8px;
  background: #f6f9fe;
  height: auto;
  margin-top: 10px;
  flex-direction: column;
`

const chain_name_map = {
  tron: '波场',
  eth: '以太坊',
  bian: '币安',
  tw: '台湾彩卷公司'
}

//号码来源
//台湾彩票号码来源模版
const TwNumberSource = ({ data }) => {
  const name = data.alias || data.name || data.game_name
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {name}是根据
        <Text
          color="active"
          fontSize="12px"
          lineHeight="20px"
          onClick={() => {
            window._open(
              'https://zh.wikipedia.org/wiki/%E5%8F%B0%E7%81%A3%E5%BD%A9%E5%88%B8'
            )
          }}
        >
          台湾彩卷公司
        </Text>
        发行的
        <Text
          color="active"
          fontSize="12px"
          lineHeight="20px"
          onClick={() => {
            window._open(
              'https://www.taiwanlottery.com/lotto/result/bingo_bingo'
            )
          }}
        >
          宾果游戏
        </Text>
        演化而来.
      </Text>
    </Section>
  )
}
// 时时彩模版
const SSCNumberSource = ({ data }) => {
  const name = data.alias || data.name || data.game_name
  const chain_name = chain_name_map[data.chain]
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {name}采用{chain_name}
        <Text color="active" fontSize="12px" lineHeight="20px">
          哈希值(Block hash)
        </Text>
        从左到右最后5个数字作为开奖号码（字母忽略）。
      </Text>
    </Section>
  )
}
// 十一选五模版
const SYXWNumberSource = ({ data }) => {
  const name = data.alias || data.name || data.game_name
  const chain_name = chain_name_map[data.chain]
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {name}采用{chain_name}
        <Text color="active" fontSize="12px" lineHeight="20px">
          区块哈希值(Block hash)
        </Text>
        从左到右最后5个非重复字符作为中奖号码
        取数字1-9和字母ab作为开奖依据（其余字符忽略），1-9代表各自的值，a=10，b=11
      </Text>
    </Section>
  )
}
//PK10模版
const PK10NumberSource = ({ data }) => {
  const name = data.alias || data.name || data.game_name
  const chain_name = chain_name_map[data.chain]
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {name}采用{chain_name}
        <Text color="active" fontSize="12px" lineHeight="20px">
          区块哈希值(Block hash)
        </Text>
        演化得出，采用区块哈希值最后10个不重复的字符（重复忽略）
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        0-9代表各自的值，9＜a＜b＜c＜d＜e＜f，最后10个不重复的字符从右到左依次代表赛车第1-10车，在依据10个字符从大到小的排序得出赛车的开奖结果
      </Text>
    </Section>
  )
}
//快三模版
const KSNumberSource = ({ data }) => {
  const name = data.alias || data.name || data.game_name
  const chain_name = chain_name_map[data.chain]
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {name}采用{chain_name}
        <Text color="active" fontSize="12px" lineHeight="20px">
          区块哈希值(Block hash)
        </Text>
        从左到右最后 3 个字母作为中奖号码（数字忽略）。
        这些字母被转换为相应的骰子值，其中 a=骰子 1，b=骰子 2，c=骰子 3，d=骰子
        4，e=骰子 5，f=骰子 6。
      </Text>
    </Section>
  )
}

const NumberSourceMap = {
  时时彩_tron: SSCNumberSource,
  时时彩_eth: SSCNumberSource,
  时时彩_bian: SSCNumberSource,
  时时彩_tw: TwNumberSource,
  快速彩_tron: SSCNumberSource,
  十一选五_tron: SYXWNumberSource,
  十一选五_eth: SYXWNumberSource,
  十一选五_bian: SYXWNumberSource,
  PK10_tron: PK10NumberSource,
  PK10_eth: PK10NumberSource,
  PK10_bian: PK10NumberSource,
  PK10_tw: TwNumberSource,
  快三_tron: KSNumberSource,
  快三_eth: KSNumberSource,
  快三_bian: KSNumberSource,
  PC28_tw: TwNumberSource
}
// 新以太坊号码来源模版
const NewethffcNumberSource = ({ data }) => {
  const name = data.alias || data.name || data.game_name
  const chain_name = chain_name_map[data.chain]
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {name}采用{chain_name}
        <Text color="active" fontSize="12px" lineHeight="20px">
          哈希值(Block hash)
        </Text>
        从左到右最后10~后6码数字作为开奖号码（字母忽略）。
      </Text>
    </Section>
  )
}
const CustomNumberSourceMap = {
  时时彩_eth_newethffc: NewethffcNumberSource
}
//开奖示例
// 新以太坊开奖示例模版
const NewethffcLotteryExample = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        获胜的区块哈希值：
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        0x5ddf58fef0790662adcd37db34d0286be7828c7190d522
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          6
        </Text>
        b
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          1
        </Text>
        b
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          234
        </Text>
        3c1fdff1c50e
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        那么开奖结果为：
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          【6，1，2，3，4】
        </Text>
        。
      </Text>
    </Section>
  )
}
const CustomLotteryExampMap = {
  时时彩_eth_newethffc: NewethffcLotteryExample
}
//时时彩模版
const SSCLotteryExamp = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        获胜的区块哈希值：
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        0x5ddf58fef0790662adcd37db34d0286be7828c7190d5226b1b2
        <span
          dangerouslySetInnerHTML={{
            __html: renderNumberHighlight(
              'f2d4a3d4b5',
              '#ff3636',
              '#575e71',
              'normal'
            )
          }}
        />
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        那么开奖结果为：
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          【2、4、3、4、5】
        </Text>
        。
      </Text>
    </Section>
  )
}
// 十一选五模版
const SYXWLotteryExamp = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        获胜的区块哈希值：
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        0x25f6cc217018b37deecaf5a1945353a36c8c47bdd4d5571ccf13d394dd
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          8
        </Text>
        0
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          1a27
        </Text>
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        最后 5 个不重复字符为 8-1-a-2-7，其中 a=10。则开奖号码为
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          【08-01-10-02-07】
        </Text>
        。
      </Text>
    </Section>
  )
}
// PK10模版
const PK10LotteryExamp = ({ data }) => {
  const name = data.alias || data.name || data.game_name
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        获胜的区块哈希值：
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        0x6ffffff9d1078bb5b5c06fb02b39aff897902e23283b1
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          f
        </Text>
        1
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          0
        </Text>
        71d
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          e
        </Text>
        c7
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          1
        </Text>
        7ad
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          a46d7c
        </Text>
        ,从右到左决定赛车号码.
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        最后10个不重复的字符是：第一车=c,第二车=7，第三车=d，第四车=6，第五车=4，第六车=a，第七车=1，第八车=e，第九车=0，第十车=f
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        将这10个不重复的字符从大到小排列为：f，e，d，c，a，7，6，4，1，0，
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        根据以上示例，{name}开奖号码为：
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          【10,08,03,01,06,02,04,05,07,09】
        </Text>
      </Text>
    </Section>
  )
}
// 快三模版
const KSLotteryExamp = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        获胜的区块哈希值：
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        0x5ddf58fef0790662adcd37db34d0286be7828c7190d5226b1b2343c1fd
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          f
        </Text>
        1
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          c
        </Text>
        50
        <Text color="#ff3636" fontSize="12px" lineHeight="20px">
          e
        </Text>
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        最后3个字母为 f-c-e，其中 f=骰子6，c=骰子3，e=骰子5，那么中奖号码为
        骰子6-骰子3-骰子5。
      </Text>
    </Section>
  )
}
const LotteryExampleMap = {
  时时彩_tron: SSCLotteryExamp,
  时时彩_eth: SSCLotteryExamp,
  时时彩_bian: SSCLotteryExamp,
  十一选五_tron: SYXWLotteryExamp,
  十一选五_eth: SYXWLotteryExamp,
  十一选五_bian: SYXWLotteryExamp,
  PK10_tron: PK10LotteryExamp,
  PK10_eth: PK10LotteryExamp,
  PK10_bian: PK10LotteryExamp,
  快三_tron: KSLotteryExamp,
  快三_eth: KSLotteryExamp,
  快三_bian: KSLotteryExamp
}

//演化规则
const SSCTwEvolutionRules = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        将台湾宾果开奖号码从小到大排列.
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第 4 位-第 6 位和值的尾号为【万位】，第 7 位-第 9 位和值的尾号为【千位】
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第 10 位-第 12 位和值的尾号为【百位】，第 13 位-第 15
        位和值的尾号为【十位】
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第 16 位-第 18 位和值的尾号为【个位】
      </Text>
    </Section>
  )
}
const PK10TwEvolutionRules = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        将台湾宾果的开奖号码按照开奖顺序排列。
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第一车：第1位+第11位，第二车：第2位+第12位
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第三车：第3位+第13位，第四车：第4位+第14位
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第五车：第5位+第15位，第六车：第6位+第16位
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第七车：第7位+第17位，第八车：第8位+第18位
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第九车：第9位+第19位，第十车：第10位+第20位
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        依据所加号码的和值从大到小决定开奖结果，如遇到和值相同，则依据第一个数字的大小决定顺序。
      </Text>
    </Section>
  )
}
const PC28TwEvolutionRules = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        将台湾宾果的20个开奖号码按照由小到大的顺序依次排列；
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        取其第2/5/8/11/14/17位结果号码相加，和值的末位数作为加拿大28开出第一个数值；
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        取其第3/6/9/12/15/18位开出号码相加，和值的末位数作为加拿大开出第二个数值，
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        取其第4/7/10/13/16/19位开出号码相加，和值的末位数作为加拿大28开出第三个数值；
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        三个数值相加即为加拿大28最终的开出结果。
      </Text>
    </Section>
  )
}
const EvolutionRulesMap = {
  时时彩_tw: SSCTwEvolutionRules,
  PK10_tw: PK10TwEvolutionRules,
  PC28_tw: PC28TwEvolutionRules
}

//演化示例
const SSCTwEvolutionExample = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        台湾宾果第 112044254 期开奖号码从小到大：03 07 08 11 12 14 19 21 23 24
        29 31 34 35 36 41 60 73 77 78
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        万位：第 4 到第 6 位和值 11 + 12 + 14 = 37，尾号 7
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        千位：第 7 位到第 9 位和值 19 + 21 + 23 = 63，尾号 3
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        百位：第 10 位到第 12 位和值 24 + 29 + 31 = 84，尾号 4
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        十位：第 13 位到第 15 位和值 34 + 35 + 36 = 105，尾号 5
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        个位：第 16 位到第 18 位和值 41 + 60 + 73 = 174，尾号 4
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        根据以上示例，台湾5分彩第 112044254 期开奖结果为73454
      </Text>
    </Section>
  )
}
const PK10TwEvolutionExample = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        台湾宾果第112056488期开奖号码为：23 08 46 16 77 13 75 37 69 05 70 79 57
        02 04 10 47 34 20 40
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第一车：23+70=93，第二车：08+79=87
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第三车：46+57=103，第四车：16+02=18
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第五车：77+04=81,第六车：13+10=23
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第七车：75+47=122，第八 车：37+34=71
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第九车：69+20=89，第十车：05+40=45
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        和值从大到小为：122，103，93，89，87，81，71，45，23，18.
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        台湾PK10第112056488期的开奖结果为07，03，01，09，02，05，08，10，06，04
      </Text>
    </Section>
  )
}
const PC28TwEvolutionExample = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        台湾宾果第112063682期数据从小到大排序7,8,14,16,17,22,26,34,39,41,42,48,54,58,63,64,69,72,73,79
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第一区[第2/5/8/11/14/17位数字]
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        8,17,34,42,58,69 计算：8+17+34+42+58+69= 228 结果为：8
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第二区[第3/6/9/12/15/18位数字]
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        14,22,39,48,63,72 计算：14+22+39+48+63+72= 258 结果为：8
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        第三区[第4/7/10/13/16/19位数字]
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        最终游戏结果为：8+8+4=20
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        台湾PK10第112056488期的开奖结果为07，03，01，09，02，05，08，10，06，04
      </Text>
    </Section>
  )
}
const EvolutionExampleMap = {
  时时彩_tw: SSCTwEvolutionExample,
  PK10_tw: PK10TwEvolutionExample,
  PC28_tw: PC28TwEvolutionExample
}

//开奖时间频率次数和期数
const CustomLotteryTimePeriodDescMap = {
  时时彩_tw_twwfc:
    '台湾5分彩每 5分钟 进行一次，开奖时间为中国标准时间（UTC+8）周一至周日07:05至23:55',
  PK10_tw_twpk10:
    '台湾PK10和台湾宾果开奖同步，每5分钟一期.中国标准时间（UTC+8）周一至周日07:05至23:55'
}
const LotteryTimePeriodDescMap = {
  4: '每分钟5次，12秒开奖一次，全天共7200 期。区块时间统一采用UTC时间。',
  10: '每分钟2次，30秒开奖一次，全天共2880 期。区块时间统一采用UTC时间。',
  20: '每分钟开奖一次，全天共进行 1440 期。开奖时间和销售截止时间统一采用 UTC 时间。',
  60: '每三分钟开奖一次，全天共进行 480 期。开奖时间和销售截止时间统一采用 UTC 时间。',
  100: '每五分钟开奖一次，全天共进行 288 期。开奖时间和销售截止时间统一采用 UTC 时间。'
}

//区块时间
const TronChainBlockTime = ({ data }) => {
  const chain_name = chain_name_map[data.chain]
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {chain_name}
        {
          data.is03s?'区块每3秒一个，固定采用每分钟03秒和33秒区块作为获胜区块，如03秒和33秒没有区块产生，则取下一个区块作为获胜区块':'区块每3秒一个，固定采用00区块作为获胜区块，则取下一个区块作为获胜区块'
        }
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {chain_name}区块浏览器：
        <Text
          color="#ff3636"
          fontSize="12px"
          lineHeight="20px"
          onClick={() => {
            window._open('https://tronscan.org/')
          }}
        >
          https://tronscan.org/
        </Text>
      </Text>
    </Section>
  )
}
const EthChainBlockTime = ({ data }) => {
  const chain_name = chain_name_map[data.chain]
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {chain_name}
        产生区块的时间为每12秒一个，分别是每分钟的11秒，23秒，35秒，47秒，59秒，如没有区块产生，则自动撤单。
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {chain_name}区块浏览器：
        <Text
          color="#ff3636"
          fontSize="12px"
          lineHeight="20px"
          onClick={() => {
            window._open('https://etherscan.io/')
          }}
        >
          https://etherscan.io/
        </Text>
      </Text>
    </Section>
  )
}
const BscChainBlockTime = ({ data }) => {
  const chain_name = chain_name_map[data.chain]
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {chain_name}
        区块每3秒一个，固定采用每分钟03秒区块作为获胜区块，如果03秒没有产生区块则取04秒，04秒没有取05秒，以此类推！
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        {chain_name}区块浏览器：
        <Text
          color="#ff3636"
          fontSize="12px"
          lineHeight="20px"
          onClick={() => {
            window._open('https://bscscan.com/')
          }}
        >
          https://bscscan.com/
        </Text>
      </Text>
    </Section>
  )
}

const ChainBlockTimeMap = {
  tron: TronChainBlockTime,
  eth: EthChainBlockTime,
  bian: BscChainBlockTime
}
//公平验证
const TwFairVerification = ({ data }) => {
  return (
    <Section>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        台湾彩卷公司维基百科：
      </Text>
      <Text
        color="#ff3636"
        fontSize="12px"
        lineHeight="20px"
        onClick={() => {
          window._open(
            'https://zh.wikipedia.org/wiki/%E5%8F%B0%E7%81%A3%E5%BD%A9%E5%88%B8'
          )
        }}
      >
        https://zh.wikipedia.org/wiki/%E5%8F%B0%E7%81%A3%E5%BD%A9%E5%88%B8
      </Text>
      <Text color="#575e71" fontSize="12px" lineHeight="20px">
        台湾宾果官网开奖：
      </Text>
      <Text
        color="#ff3636"
        fontSize="12px"
        lineHeight="20px"
        onClick={() => {
          window._open('https://www.taiwanlottery.com/lotto/result/bingo_bingo')
        }}
      >
        https://www.taiwanlottery.com/lotto/result/bingo_bingo
      </Text>
    </Section>
  )
}
const FairVerificationMap = {
  tw: TwFairVerification
}

const specialTipMap = {
  fcsd: '该彩种为中国福利彩',
  plsw: '该彩种为中国体育彩',
  fcplsd:
    '号码取至由政府开奖机制的福彩3D和排列3/5，进行公开透明演算，确保其公平性    由当日排列3/5的开奖号百十个分别相加当日福彩3D的开奖号百十个，取和值尾数。'
}

const Contents = ({ hideClick, data }) => {
  const { t } = useTranslation()
  const { chain, group_rule, blockSpace, type } = data
  const NumberSource =
    CustomNumberSourceMap[`${group_rule}_${chain}_${type}`] ||
    NumberSourceMap[`${group_rule}_${chain}`]
  const LotteryExample =
    CustomLotteryExampMap[`${group_rule}_${chain}_${type}`] ||
    LotteryExampleMap[`${group_rule}_${chain}`]
  const EvolutionRules = EvolutionRulesMap[`${group_rule}_${chain}`]
  const EvolutionExample = EvolutionExampleMap[`${group_rule}_${chain}`]
  const lotteryTimePeriodDesc =
    CustomLotteryTimePeriodDescMap[`${group_rule}_${chain}_${type}`] ||
    LotteryTimePeriodDescMap[blockSpace] ||
    ''
  const ChainBlockTime = ChainBlockTimeMap[chain]
  const FairVerification = FairVerificationMap[chain]
  const specialTip = specialTipMap[type] || ''
  return (
    <Flex
      flexDirection="column"
      padding="10px"
      style={{ maxHeight: '90vh', overflow: 'auto' }}
    >
      {Boolean(specialTip) && (
        <Section alignItems="center">
          <Text color="#575e71" fontSize="12px" lineHeight="20px">
            {specialTip}
          </Text>
        </Section>
      )}
      {NumberSource && (
        <>
          <StartFlex
            height="14px"
            borderLeft="3px solid #4080ff"
            pl="6px"
            color="#575e71"
            fontSize="14px"
            lineHeight="14px"
            fontWeight="600"
          >
            {t('号码来源')}
          </StartFlex>
          <NumberSource data={data} />
        </>
      )}
      {LotteryExample && (
        <>
          <StartFlex
            height="14px"
            borderLeft="3px solid #4080ff"
            pl="6px"
            color="#575e71"
            fontSize="14px"
            lineHeight="14px"
            fontWeight="600"
            mt="8px"
          >
            {t('开奖示例')}
          </StartFlex>
          <LotteryExample data={data} />
        </>
      )}
      {EvolutionRules && (
        <>
          <StartFlex
            height="14px"
            borderLeft="3px solid #4080ff"
            pl="6px"
            color="#575e71"
            fontSize="14px"
            lineHeight="14px"
            fontWeight="600"
            mt="8px"
          >
            {t('演化规则')}
          </StartFlex>
          <EvolutionRules data={data} />
        </>
      )}
      {EvolutionExample && (
        <>
          <StartFlex
            height="14px"
            borderLeft="3px solid #4080ff"
            pl="6px"
            color="#575e71"
            fontSize="14px"
            lineHeight="14px"
            fontWeight="600"
            mt="8px"
          >
            {t('演化示例')}
          </StartFlex>
          <EvolutionExample data={data} />
        </>
      )}
      {Boolean(lotteryTimePeriodDesc) && (
        <>
          <StartFlex
            height="14px"
            borderLeft="3px solid #4080ff"
            pl="6px"
            color="#575e71"
            fontSize="14px"
            lineHeight="14px"
            fontWeight="600"
            mt="8px"
          >
            {t('开奖时间')}
          </StartFlex>
          <Section>
            <Text color="#575e71" fontSize="12px" lineHeight="20px">
              {lotteryTimePeriodDesc}
            </Text>
          </Section>
        </>
      )}
      {ChainBlockTime && (
        <>
          <StartFlex
            height="14px"
            borderLeft="3px solid #4080ff"
            pl="6px"
            color="#575e71"
            fontSize="14px"
            lineHeight="14px"
            fontWeight="600"
            mt="8px"
          >
            {t('区块时间')}
          </StartFlex>
          <ChainBlockTime data={data} />
        </>
      )}
      {FairVerification && (
        <>
          <StartFlex
            height="14px"
            borderLeft="3px solid #4080ff"
            pl="6px"
            color="#575e71"
            fontSize="14px"
            lineHeight="14px"
            fontWeight="600"
            mt="8px"
          >
            {t('公平验证')}
          </StartFlex>
          <FairVerification data={data} />
        </>
      )}
    </Flex>
  )
}

export default ({ data }) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const isMobile = hasMobile()
  const { visible, type, extra = {} } = useSelector(state => state.ui)
  const { maxWidth = '500px' } = extra
  const show = visible && type === 'GameLotterySourceModal'
  const Model = isMobile ? MessageModelBottom : MessageModel
  return (
    <Model
      mask={show}
      model={show}
      Contents={Contents}
      title={t(data?.alias || data?.game_name)}
      buttonShow={false}
      data={data}
      extra={extra}
      hideMaskClick={() => {
        dispatch(setVisible(false))
      }}
      hideClick={() => {
        dispatch(setVisible(false))
      }}
      style={{
        height: 'auto',
        background: '#fff',
        maxWidth
      }}
    />
  )
}

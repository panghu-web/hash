import React from 'react'
import { Flex, Text } from 'components/El'

const fontSize = '14px'
const baseColor = '#575e71'
const lineHeight = '22px'

export default () => {
  return (
    <div
      style={{
        maxHeight: '75vh',
        overflow: 'auto',
        height: 'auto',
        width: '100%',
        padding: '0',
        boxSizing: 'border-box'
      }}
    >
      <Flex
        flexDirection="column"
        height="auto"
        padding="12px"
        style={{ gap: '15px' }}
      >
        <Flex flexDirection="column" height="auto">
          <Text
            fontSize={fontSize}
            color={baseColor}
            lineHeight={lineHeight}
            fontWeight="600"
          >
            开奖规则：
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text
            fontSize={fontSize}
            color={baseColor}
            lineHeight={lineHeight}
            fontWeight="600"
          >
            ( 1 ) 每局游戏封盘后，系统从波场区块链中获取最新一个出块的哈希值。
          </Text>
        </Flex>
        <Flex flexDirection="column" height="auto">
          <Text
            fontSize={fontSize}
            color={baseColor}
            lineHeight={lineHeight}
            fontWeight="600"
          >
            ( 2 ) 从该哈希值中提取7个号码，作为本次游戏的开奖依据。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            在交易哈希值从右至左的前7个ABCDE字母(ABCDE为号码头数，代表01234|其余字母忽略)与前7个0-9数字(0-9为号码尾数)组合而成的开奖结果，保证开奖结果绝对公平、公正、公开、不可集改!
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            取值规则:
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            前七字母:EBACABB;前七数字:4329951
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            组合原始号码:E4,B3,A2,C9,A9,B5,B1
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            再依据各字母代表的号码:A=0,B=1,C=2,D=3,E=4;最终开奖号码为:44，13，02，29，09，15,特码11;
          </Text>
        </Flex>
        <Flex flexDirection="column" height="auto">
          <Text
            fontSize={fontSize}
            color={baseColor}
            lineHeight={lineHeight}
            fontWeight="600"
          >
            ( 3 ) 同号码时弃用规则:
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            遇到相同组合时，第二组一律弃用，整体往后顺延一位，以此类推例如:a1,a1,b2,c3,d4,e5,a6[第8组b8,第9组c9]
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            那第二组a1弃用，直接取值a1,b2,c3,d4,e5,a6,b8；如遇a0弃用，整体顺延一位，以此类推。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            遇到区块哈希值不足无法开奖时，本期退还下注本金。
          </Text>
        </Flex>
        <Flex flexDirection="column" height="auto">
          <Text
            fontSize={fontSize}
            color={baseColor}
            lineHeight={lineHeight}
            fontWeight="600"
          >
            ( 1 ) 以下所有投注皆含本金。
          </Text>
        </Flex>
        <Flex flexDirection="column" height="auto">
          <Text
            fontSize={fontSize}
            color={baseColor}
            lineHeight={lineHeight}
            fontWeight="600"
          >
            ( 2 ) 两面（指大、小、单、双）。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 特别号码：
            </Text>
            当期开出的最后一号码为特别号码（或称特码）
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 特码大小：
            </Text>
            开出之特码大于或等于25为特码大，小于或等于24为特码小，
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              号码49为和局并退回本金。
            </Text>
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 特码单双：
            </Text>
            特码为偶数叫特双，为奇数叫特单，
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              号码49为和局并退回本金。
            </Text>
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 特码波色：
            </Text>
            指开出之特码所属的颜色。
          </Text>

          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 特码合数单双：
            </Text>
            合单：指开出特码的个位数加上十位数之和为奇数；合双：指开出特码的个位数加上十位数之和为偶数；
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              号码49为和局并退回本金。
            </Text>
          </Text>

          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            ></Text>
            如特码为25，则特码为大，为单，为蓝波，为合单；如特码为2，则特码为小，为双，为红波，为合双；
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              特码为49时，则大小单双为和。合数单双为和，并退回本金，
            </Text>
            波色为绿波。
          </Text>

          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 特码尾数大小：
            </Text>
            特尾小：开出之特码尾数（0-4），特尾大：开出之特码尾数（5-9）,号码49为和局并退回本金。
            <Text
              fontSize={fontSize}
              color="#ff3636"
              lineHeight={lineHeight}
            ></Text>
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 3 ) 正码：
            </Text>
            六合彩公司当期开出之前6个号码叫正码。第一时间出来的叫正码1，依次叫正码2、正码3……正码6，不以大小排序。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 4 ) 总分大小：
            </Text>
            所有七个开奖号码的分数总和大于或等于175为总分大；分数总和小于或等于174为总分小。如开奖号码为01、07、15、29、38、46、24，分数总和是160，则总分小。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 5 ) 总分单双：
            </Text>
            所有七个开奖号码的分数总和是单数叫(总分单)
            ，如分数总和是103、193；分数总和是双数叫(总分双)，如分数总和是108、160。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 6 ) 正码1-6特：
            </Text>
            正1特、正2特、正3特、正4特、正5特、正6特:指下注的正码特与开出之正码其开奖顺序及开奖号码相同，视为中奖，如第一个正码开奖为13号，下注第一个正码特为13则视为中奖，其它号码视为不中奖。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 7 ) 正码1-6：
            </Text>
            正码1、正码2、正码3、正码4
            、正码5、正码6的大小单双、波色、合数单双和特别号码的大小单双、波色、合数单双规则相同，如正码1为25，则正码1为大，为单，为蓝波；正码2为2，
            则正码2为小，为双，为红波；
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              号码为49时，则大小单双、合数单双为和，并退回本金，
            </Text>
            波色为绿波。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 8 )波色：
            </Text>
            指号码所属的颜色
          </Text>
          <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
            红波包括： 01, 02, 07, 08, 12, 13, 18, 19, 23, 24, 29, 30, 34, 35,
            40, 45,46；
          </Text>
          <Text fontSize={fontSize} color="#5180f6" lineHeight={lineHeight}>
            蓝波包括： 03, 04, 09, 10, 14, 15, 20, 25, 26, 31, 36, 37, 41, 42,
            47, 48；
          </Text>
          <Text fontSize={fontSize} color="#24b3a2" lineHeight={lineHeight}>
            绿波包括： 05, 06, 11, 16, 17, 21, 22, 27, 28, 32, 33, 38, 39, 43,
            44, 49；
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 9 )连码：
            </Text>
            每个号码都有自己的赔率，下注组合的总赔率，取该组合号码的最低赔率為总赔率。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            1.三中二：所投注的每三个号码为一组合，若其中2个是开奖号码中的正码，视为中奖，叫三中二；若3个都是开奖号码中的
            正码，叫三中二之中三，其余情形视为不中奖，如03、04、05为一组合，开奖号码中有03
            、04两个正码，没有05，叫三中二，按三中二赔付；如开奖号码中有03、04、05三个正码，叫三中二之中三，按中三赔付；如出现1个或没有，视为不中
            奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            2.三全中：每三个号码为一组合，若三个号码都是开奖号码之正码，视为中奖，其余情形视为不中奖。如03、04、05三个都是开奖号码之正码，视为中奖，如两个正码加上一个特别号码视为不中奖。
            二全中：每二个号码为一组合，二个号码都是开奖号码之正码，视为中奖，其余情形视为不中奖（含一个正码加一个特别号码之情形）。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            3.二全中：每二个号码为一组合，二个号码都是开奖号码之正码，视为中奖，其余情形视为不中奖（含一个正码加一个特别号码之情形）。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            4.二中特：每二个号码为一组合，二个号码都是开奖号码之正码，叫二中特之二中；若其中一个是正码，一个是特别号码，叫二中特之中特；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            5.特串：每二个号码为一组合，其中一个是正码，一个是特别号码，视为中奖，其余情形视为不中奖（含二个号码都是正码之情形）。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 10 ) 过关：
            </Text>
            当期开奖号码的正码，任选2-6个号码为一投注组合，其赔率为所选号码当时赔率的总乘积。投注组合所选号
            码必须全中才视为中奖。
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              当开奖结果中某一号码为49时，其单双大小为和，赔率以1计算，
            </Text>
            波色为绿波。过关彩金最高赔额50万。如正1为49，正1红为不中
            奖，正1大或正1单为和局，正1绿为中绿波。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 11 )特码生肖：
            </Text>
            指开出特码所属的生肖。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 12 )特号头尾：
            </Text>
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 以特码的十位数为头，个位数为尾，
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 头计有 0头 , 1头 , 2头 , 3头 , 4头
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 尾计有 0尾 , 1尾 , 2尾 , 3尾 , 4尾 , 5尾 , 6尾 , 7尾 , 8尾 , 9尾
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • ※ 若当期特别号之头尾，落在下注头尾范围内，视为中奖 。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • ※ 头尾可视为两种不同之规则，且赔率不同。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 13 )五行：
            </Text>
            当期开奖号码中的特码，开出下注五行中所属任意1个号码视为中奖，其余情况视为不中奖。
            五行顺序为 金→木→水→火→土 五行号码分布为固定不变。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 五行号码分布如下 :
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 金 01 , 06 , 11 , 16 , 21 , 26 , 31 , 36 , 41 , 46
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 木 02 , 07 , 12 , 17 , 22 , 27 , 32 , 37 , 42 , 47
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 水 03 , 08 , 13 , 18 , 23 , 28 , 33 , 38 , 43 , 48
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 火 04 , 09 , 14 , 19 , 24 , 29 , 34 , 39 , 44 , 49
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            • 土 05 , 10 , 15 , 20 , 25 , 30 , 35 , 40 , 45
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 14 )半波：
            </Text>
            以特码色波和特码单双大小为一个投注组合，当开出特码符合投注组合，即视为中奖。若开出特码为49号时，所有投注半波任一个组合视为和局，其余情况视为不中奖
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 15 ) 六肖：
            </Text>
            挑选2-6个生肖為一投注组合，投注类别可选择该投注组合為中。当期开出特码符合所选生肖及投注类别，即视为中奖。
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              号码49为和局。
            </Text>
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 16 ) 一肖：指
            </Text>
            指开出的7个开奖号码中含有投注所属生肖的一个或多个号码，即视为中奖，不论同生肖的号码出现一个或多个，
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              派彩只派一次。
            </Text>
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 17 ) 尾数：
            </Text>
            指7个开奖号码中含有所属尾数的一个或多个号码，不论同尾数的号码出现一个或多个，
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              派彩只派一次。
            </Text>
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            0尾包括：10，20，30，40；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            1尾包括：01，11，21，31，41；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            2尾包括：02，12，22，32，42；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            3尾包括：03，13，23，33，43；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            4尾包括：04，14，24，34，44；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            5尾包括：05，15，25，35，45；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            6尾包括：06，16，26，36，46；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            7尾包括：07，17，27，37，47；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            8尾包括：08，18，28，38，48；
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            9尾包括：09，19，29，39，49。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 18 ) 生肖连：
            </Text>
            （生肖所对应的号码和特码生肖项目的一样；一个生肖对应多个号码，不论同生肖的号码出现一个或多个，
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              每个生肖都有自己的赔率，下注组合的总赔率，取该组合生肖的最低赔率为总赔率。）
            </Text>
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            1.二肖连（ 中
            ）：选择二个生肖为一投注组合进行下注。该注的二个生肖必须在当期开出的7个开奖号码相对应的生肖中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            2.二肖连（不中）：选择二个生肖为一投注组合进行下注。该注的二个生肖必须没在当期开出的7个开奖号码相对应的生肖中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            3.三肖连（ 中
            ）：选择三个生肖为一投注组合进行下注。该注的三个生肖必须在当期开出的7个开奖号码相对应的生肖中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            4.三肖连（不中）：选择三个生肖为一投注组合进行下注。该注的三个生肖必须没在当期开出的7个开奖号码相对应的生肖中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            5.四肖连（ 中
            ）：选择四个生肖为一投注组合进行下注。该注的四个生肖必须在当期开出的7个开奖号码相对应的生肖中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            6.四肖连（不中）：选择四个生肖为一投注组合进行下注。该注的四个生肖必须没在当期开出的7个开奖号码相对应的生肖中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            7.五肖连（ 中
            ）：选择五个生肖为一投注组合进行下注。该注的五个生肖必须在当期开出的7个开奖号码相对应的生肖中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            8.五肖连（不中）：选择五个生肖为一投注组合进行下注。该注的五个生肖必须没在当期开出的7个开奖号码相对应的生肖中，视为中奖。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 19 ) 尾数连：
            </Text>
            （尾数所对应的号码和尾数项目的一样；一个尾数对应多个号码，不论同尾数的号码出现一个或多个，
            <Text fontSize={fontSize} color="#ff3636" lineHeight={lineHeight}>
              派彩只派一次。
            </Text>
            每个尾数都有自己的赔率，下注组合的总赔率，取该组合尾数的最低赔率为总赔率。）
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            1.二尾连（ 中
            ）：选择二个尾数为一投注组合进行下注。该注的二个尾数必须在当期开出的7个开奖号码相对应的尾数中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            2.二尾连（不中）：选择二个尾数为一投注组合进行下注。该注的二个尾数必须没在当期开出的7个开奖号码相对应的尾数中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            3.三尾连（ 中
            ）：选择三个尾数为一投注组合进行下注。该注的三个尾数必须在当期开出的7个开奖号码相对应的尾数中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            4.
            三尾连（不中）：选择三个尾数为一投注组合进行下注。该注的三个尾数必须没在当期开出的7个开奖号码相对应的尾数中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            5.四尾连（ 中
            ）：选择四个尾数为一投注组合进行下注。该注的四个尾数必须在当期开出的7个开奖号码相对应的尾数中，视为中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            6.四尾连（不中）：选择四个尾数为一投注组合进行下注。该注的四个尾数必须没在当期开出的7个开奖号码相对应的尾数中，视为中奖。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 20 ) 不中：
            </Text>
            挑选五到十个号码为一投注组合进行下注。当期开出的7个开奖号码都没有在该下注组合中，即视
            为中奖。每个号码都有自己的赔率，下注组合的总赔率，取该组合号码的最低赔率为总赔率。如下注选择五不中组合为1-2-3-4-5，开奖号码为
            6，7，8，9，10，11，12，即为中奖，如果开奖号码为5，6，7，8
            ，9，10，11，那么为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            1.五不中：挑选5个号码为一投注组合进行下注。当期开出的7个开奖号码都没有在该下注组合中，即视为中奖；其于情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            2.六不中：挑选6个号码为一投注组合进行下注。当期开出的7个开奖号码都没有在该下注组合中，即视为中奖；其于情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            3.七不中：挑选7个号码为一投注组合进行下注。当期开出的7个开奖号码都没有在该下注组合中，即视为中奖；其于情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            4.八不中：挑选8个号码为一投注组合进行下注。当期开出的7个开奖号码都没有在该下注组合中，即视为中奖；其于情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            5.九不中：挑选9个号码为一投注组合进行下注。当期开出的7个开奖号码都没有在该下注组合中，即视为中奖；其于情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            6.十不中：挑选10个号码为一投注组合进行下注。当期开出的7个开奖号码都没有在该下注组合中，即视为中奖；其于情形视为不中奖。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 21 ) 一肖不中：
            </Text>
            指开出的七个开奖号码中不含有投注所属生肖，即视为中奖。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 22 ) 尾数不中：
            </Text>
            指开出的七个开奖号码中不含有投注所属尾数，即视为中奖。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 23 ) 七码：
            </Text>
            估猜七个开奖号码中【单、双、大、小】各有多少个，例如：投注【单0】，若该期开出的七个号码中一个单数号码都没出现，即视为中奖，若七个号码中有一个或多个单数出现则为不中奖，开出49号为【单、大】。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 24 ) 中一：
            </Text>
            每个号码都有自己的赔率，下注组合的总赔率，取该组合号码的最低赔率为总赔率。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            1.五中一：挑选5个号码为一投注组合进行下注。当期开出的7个开奖号码只有1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            2.六中一：挑选6个号码为一投注组合进行下注。当期开出的7个开奖号码只有1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            3.七中一：挑选7个号码为一投注组合进行下注。当期开出的7个开奖号码只有1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            4.八中一：挑选8个号码为一投注组合进行下注。当期开出的7个开奖号码只有1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            5.九中一：挑选9个号码为一投注组合进行下注。当期开出的7个开奖号码只有1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            6.十中一：挑选10个号码为一投注组合进行下注。当期开出的7个开奖号码只有1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
        </Flex>

        <Flex flexDirection="column" height="auto">
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              ( 25 ) 特平中：
            </Text>
            每个号码都有自己的赔率，下注组合的总赔率，取该组合号码的最低赔率为总赔率。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            1.一粒任中：挑选1个号码为一投注组合进行下注。当期开出的7个开奖号码有任何1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            2.二粒任中：挑选2个号码为一投注组合进行下注。当期开出的7个开奖号码有任何1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            3.三粒任中：挑选3个号码为一投注组合进行下注。当期开出的7个开奖号码有任何1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            4.四粒任中：挑选4个号码为一投注组合进行下注。当期开出的7个开奖号码有任何1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            5.挑选5个号码为一投注组合进行下注。当期开出的7个开奖号码有任何1个号码在该下注组合中，即视为中奖；其余情形视为不中奖。
          </Text>
          <Text
            fontSize={fontSize}
            color={baseColor}
            lineHeight={lineHeight}
            mt="15px"
          >
            注：
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 拖头：
            </Text>
            是一种快速下注模式,即选择好固定号码（生肖、尾数）为头（或称为胆），再选择其他号码（生肖、尾数）与其组合进行下注。如三中二之8、18拖19、
            20、21，即是三组：8-18-19、8-18-20、8-18-21；如二肖连之鼠拖牛、虎，即是2组：鼠-牛、鼠-虎；如二尾连之1拖2、3，即是
            2组：1-2、1-3。[应用于连码、生肖连、尾数连等项目]
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 复式：
            </Text>
            是一种快速下注模式，即选择多个号码（生肖、尾数）进行排列组合进行下注。
            [应用于连码、五不中、生肖连、尾数连等项目]
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 多组投注：
            </Text>
            是一种快速下注模式，可以连续选择多组号码进行下注。
            [应用于五不中等项目]
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 生肖对碰：
            </Text>
            是一种简易下注模式，生肖都相对应号码，选择两个生肖对碰下注，相应是选择多个号码组合成不重复组合进行下注。
            [应用于连码等项目]
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 尾数对碰：
            </Text>
            是一种简易下注模式，尾数都相对应号码，选择两个尾数对碰下注，相应是选择多个号码组合成不重复组合进行下注。
            [应用于连码等项目]
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 生肖尾数对碰：
            </Text>
            是一种简易下注模式，生肖和尾数都相对应号码，选择生肖尾数对碰下注，相应是选择多个号码组合成不重复组合进行下注。
            [应用于连码等项目]
          </Text>
          <Text fontSize={fontSize} color={baseColor} lineHeight={lineHeight}>
            <Text
              fontSize={fontSize}
              color={baseColor}
              lineHeight={lineHeight}
              fontWeight="600"
            >
              • 家禽、野兽
            </Text>
            是一种快速下注模式，根据十二生肖其动物特性来区分。家禽包括：牛、马、羊、鸡、狗、猪；野兽包括：鼠、虎、兔、龙、蛇、猴。
            [应用于特码生肖、六肖等项目]
          </Text>
        </Flex>
      </Flex>
    </div>
  )
}

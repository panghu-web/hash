/******************************************* PK10类型 玩法模版 ***********************************************/

/** 一星 */
//定位胆
import DingWeiDan from './YiXing/DingWeiDan/DingWeiDan'

/** 龙虎 */
//龙虎斗
import LongHuDouTpl from './LongHu/LongHuDou/LongHuDouTpl'

/** 前一 */
//前一
import QianYiZhiXuanFuShi from './QianYi/QianYi/QianYiZhiXuanFuShi'

/** 前二 */
//前二
import QianErZhiXuanFuShi from './QianEr/QianEr/QianErZhiXuanFuShi'
import QianErZhiXuanDanShi from './QianEr/QianEr/QianErZhiXuanDanShi'

/** 前三 */
//前三
import QianSanZhiXuanFuShi from './QianSan/QianSan/QianSanZhiXuanFuShi'
import QianSanZhiXuanDanShi from './QianSan/QianSan/QianSanZhiXuanDanShi'

/** 前四 */
//前四
import QianSiZhiXuanFuShi from './QianSi/QianSi/QianSiZhiXuanFuShi'
import QianSiZhiXuanDanShi from './QianSi/QianSi/QianSiZhiXuanDanShi'

/** 前五 */
//前五
import QianWuZhiXuanFuShi from './QianWu/QianWu/QianWuZhiXuanFuShi'
import QianWuZhiXuanDanShi from './QianWu/QianWu/QianWuZhiXuanDanShi'

/** 大小 */
//大小
import DaxiaoTpl from './DaXiao/Daxiao/DaxiaoTpl'

/** 单双 */
//单双
import DanShuangTpl from './DanShuang/DanShuang/DanShuangTpl'

/** 和值 */
//和值
import GuanYaHeZhi from './HeZhi/HeZhi/GuanYaHeZhi'
import ShouWeiHeZhi from './HeZhi/HeZhi/ShouWeiHeZhi'
import QianSanHeZhi from './HeZhi/HeZhi/QianSanHeZhi'
import HouSanHeZhi from './HeZhi/HeZhi/HouSanHeZhi'
//大小单双
import GuanYaHeZhiDaXiaoDanShuang from './HeZhi/DaXiaoDanShuang/GuanYaHeZhiDaXiaoDanShuang'
import QianSanDaXiaoDanShuang from './HeZhi/DaXiaoDanShuang/QianSanDaXiaoDanShuang'
import HouSanDaXiaoDanShuang from './HeZhi/DaXiaoDanShuang/HouSanDaXiaoDanShuang'

const PK10_MAP = {
  //定位胆
  定位胆: DingWeiDan,

  //龙虎斗
  '1-Vs-10': LongHuDouTpl,
  '2-Vs-9': LongHuDouTpl,
  '3-Vs-8': LongHuDouTpl,
  '4-Vs-7': LongHuDouTpl,
  '5-Vs-6': LongHuDouTpl,

  //前一
  前一直选复式: QianYiZhiXuanFuShi,

  //前二
  前二直选复式: QianErZhiXuanFuShi,
  前二直选单式: QianErZhiXuanDanShi,

  //前三
  前三直选复式: QianSanZhiXuanFuShi,
  前三直选单式: QianSanZhiXuanDanShi,

  //前四
  前四直选复式: QianSiZhiXuanFuShi,
  前四直选单式: QianSiZhiXuanDanShi,

  //前五
  前五直选复式: QianWuZhiXuanFuShi,
  前五直选单式: QianWuZhiXuanDanShi,

  //大小
  大小冠军: DaxiaoTpl,
  大小亚军: DaxiaoTpl,
  大小季军: DaxiaoTpl,
  大小第四名: DaxiaoTpl,
  大小第五名: DaxiaoTpl,

  //单双
  单双冠军: DanShuangTpl,
  单双亚军: DanShuangTpl,
  单双季军: DanShuangTpl,
  单双第四名: DanShuangTpl,
  单双第五名: DanShuangTpl,

  //和值
  冠亚和值: GuanYaHeZhi,
  首尾和值: ShouWeiHeZhi,
  前三和值: QianSanHeZhi,
  后三和值: HouSanHeZhi,

  //
  冠亚和值大小单双: GuanYaHeZhiDaXiaoDanShuang,
  前三大小单双: QianSanDaXiaoDanShuang,
  后三大小单双: HouSanDaXiaoDanShuang
}

export { PK10_MAP }

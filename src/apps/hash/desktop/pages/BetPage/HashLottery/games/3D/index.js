/******************************************* 3D彩类型 玩法模版 ***********************************************/

/** 一星 */
//定位胆
import DingWeiDan from './YiXing/DingWeiDan/DingWeiDan'

/** 前二码 */
//前二直选
import QianErZhiXuanFuShi from './QianEr/QianErZhiXuan/QianErZhiXuanFuShi'
import QianErZhiXuanDanshi from './QianEr/QianErZhiXuan/QianErZhiXuanDanshi'
//前二组选
import QianErZuXuanFuShi from './QianEr/QianErZuXuan/QianErZuXuanFuShi'
import QianErZuXuanDanShi from './QianEr/QianErZuXuan/QianErZuXuanDanShi'

/** 后二码 */
//后二直选
import HouErZhiXuanFuShi from './HouEr/HouErZhiXuan/HouErZhiXuanFuShi'
import HouErZhiXuanDanshi from './HouEr/HouErZhiXuan/HouErZhiXuanDanshi'
//后二组选
import HouErZuXuanFuShi from './HouEr/HouErZuXuan/HouErZuXuanFuShi'
import HouErZuXuanDanShi from './HouEr/HouErZuXuan/HouErZuXuanDanShi'

/** 三星 */
//三星直选
import ZhiXuanDanshi from './SanXing/SanXingZhiXuan/ZhiXuanDanshi'
import ZhiXuanFuShi from './SanXing/SanXingZhiXuan/ZhiXuanFuShi'
//三星组选
import ZuSanFuShi from './SanXing/SanXingZuXuan/ZuSanFuShi'
import ZuSanDanShi from './SanXing/SanXingZuXuan/ZuSanDanShi'
import ZuLiuFuShi from './SanXing/SanXingZuXuan/ZuLiuFuShi'
import ZuLiuDanShi from './SanXing/SanXingZuXuan/ZuLiuDanShi'
import ZuXuanHezhi from './SanXing/SanXingZuXuan/ZuXuanHezhi'

/** 不定位 */
//不定位
import YiMaBuDingWei from './BuDingWei/BuDingWei/YiMaBuDingWei'
import ErMaBuDingWei from './BuDingWei/BuDingWei/ErMaBuDingWei'

/** 大小单双 */
//后大小单双
import HouErDaXiaoDanShuang from './DaXiaoDanShuang/HouDaXiaoDanShuang/HouErDaXiaoDanShuang'
//前大小单双
import QianErDaXiaoDanShuang from './DaXiaoDanShuang/QianDaXiaoDanShuang/QianErDaXiaoDanShuang'

const SD_MAP = {
  //一星定位胆
  一星定位胆: DingWeiDan,
  //前二直选
  前二直选复式: QianErZhiXuanFuShi,
  前二直选单式: QianErZhiXuanDanshi,
  //前二组选
  前二组选复式: QianErZuXuanFuShi,
  前二组选单式: QianErZuXuanDanShi,
  //后二直选
  后二直选复式: HouErZhiXuanFuShi,
  后二直选单式: HouErZhiXuanDanshi,
  //后二组选
  后二组选复式: HouErZuXuanFuShi,
  后二组选单式: HouErZuXuanDanShi,
  //不定位
  一码不定位: YiMaBuDingWei,
  二码不定位: ErMaBuDingWei,
  //三星直选
  直选单式: ZhiXuanDanshi,
  直选复式: ZhiXuanFuShi,
  //三星组选
  组三复式: ZuSanFuShi,
  组三单式: ZuSanDanShi,
  组六复式: ZuLiuFuShi,
  组六单式: ZuLiuDanShi,
  组选和值: ZuXuanHezhi,

  //后大小单双
  后二大小单双: HouErDaXiaoDanShuang,
  //前大小单双
  前二大小单双: QianErDaXiaoDanShuang
}

export { SD_MAP }

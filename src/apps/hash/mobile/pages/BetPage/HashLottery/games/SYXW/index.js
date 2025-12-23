/******************************************* 十一选五类型 玩法模版 ***********************************************/

/** 一星 */
//定位胆
import DingWeiDan from './YiXing/DingWeiDan/DingWeiDan'

/** 前三码 */
//前三直选
import QianSanZhiXuanFuShi from './QianSan/QianSanZhiXuan/QianSanZhiXuanFuShi'
import QianSanZhiXuanDanshi from './QianSan/QianSanZhiXuan/QianSanZhiXuanDanshi'
//前三组选
import QianSanZuXuanFuShi from './QianSan/QianSanZuXuan/QianSanZuXuanFuShi'
import QianSanZuXuanDanshi from './QianSan/QianSanZuXuan/QianSanZuXuanDanshi'

/** 前二码 */
//前二直选
import QianErZhiXuanFuShi from './QianEr/QianErZhiXuan/QianErZhiXuanFuShi'
import QianErZhiXuanDanshi from './QianEr/QianErZhiXuan/QianErZhiXuanDanshi'
//前二组选
import QianErZuXuanFuShi from './QianEr/QianErZuXuan/QianErZuXuanFuShi'
import QianErZuXuanDanshi from './QianEr/QianErZuXuan/QianErZuXuanDanshi'

/** 不定位 */
//前三不定位
import QianSanBuDingWei from './BuDingWei/QianSanBuDingWei/QianSanBuDingWei'

/** 任选复式 */
//复式玩法
import RenXuanFuShiWanFa from './RenXuanFuShi/FuShiWanFa/RenXuanFuShiWanFa'

/** 任选单式 */
//单式玩法
import RenXuanDanShiWanFa from './RenXuanDanShi/DanShiWanFa/RenXuanDanShiWanFa'

const SYXW_MAP = {
  //一星定位胆
  定位胆: DingWeiDan,

  //前三直选
  前三直选复式: QianSanZhiXuanFuShi,
  前三直选单式: QianSanZhiXuanDanshi,

  //前三组选
  前三组选复式: QianSanZuXuanFuShi,
  前三组选单式: QianSanZuXuanDanshi,

  //前二直选
  前二直选复式: QianErZhiXuanFuShi,
  前二直选单式: QianErZhiXuanDanshi,

  //前二组选
  前二组选复式: QianErZuXuanFuShi,
  前二组选单式: QianErZuXuanDanshi,

  //前三不定位
  前三不定位: QianSanBuDingWei,

  //复式玩法
  复式任选一中一: RenXuanFuShiWanFa,
  复式任选二中二: RenXuanFuShiWanFa,
  复式任选三中三: RenXuanFuShiWanFa,
  复式任选四中四: RenXuanFuShiWanFa,
  复式任选五中五: RenXuanFuShiWanFa,
  复式任选六中五: RenXuanFuShiWanFa,
  复式任选七中五: RenXuanFuShiWanFa,
  复式任选八中五: RenXuanFuShiWanFa,

  //单式玩法
  单式任选一中一: RenXuanDanShiWanFa,
  单式任选二中二: RenXuanDanShiWanFa,
  单式任选三中三: RenXuanDanShiWanFa,
  单式任选四中四: RenXuanDanShiWanFa,
  单式任选五中五: RenXuanDanShiWanFa,
  单式任选六中五: RenXuanDanShiWanFa,
  单式任选七中五: RenXuanDanShiWanFa,
  单式任选八中五: RenXuanDanShiWanFa
}

export { SYXW_MAP }

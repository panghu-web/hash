/******************************************* 快三类型 玩法模版 ***********************************************/

/** 和值 */
//和值
import KuaiSanHeZhi from './HeZhi/HeZhi/KuaiSanHeZhi'

/** 二同号 */
//二同号
import ErTongHaoDanXuan from './ErTongHao/ErTongHao/ErTongHaoDanXuan'
import ErTongHaoFuXuan from './ErTongHao/ErTongHao/ErTongHaoFuXuan'

/** 二不同号 */
//二不同号
import ErBuTongHao from './ErBuTongHao/ErBuTongHao/ErBuTongHao'

/** 三不同号 */
//三同号
import SanTongHao from './SanTongHao/SanTongHao/SanTongHao'

/** 三不同号 */
//三不同号
import BiaoZhunXuanHao from './SanBuTongHao/SanBuTongHao/BiaoZhunXuanHao'
import ShouDongShuRu from './SanBuTongHao/SanBuTongHao/ShouDongShuRu'

/** 三连号 */
//标准选号
import SanLianHao from './SanLianHao/SanLianHao/SanLianHao'

/** 单挑一骰 */
//单挑一骰
import DanTiaoYiShai from './DanTiaoYiShai/DanTiaoYiShai/DanTiaoYiShai'

const KS_MAP = {
  //和值
  快三和值: KuaiSanHeZhi,

  //二同号
  二同号单选: ErTongHaoDanXuan,
  二同号复选: ErTongHaoFuXuan,

  //二不同号
  二不同号: ErBuTongHao,

  //三同号
  三同号: SanTongHao,

  //三不同号
  标准选号: BiaoZhunXuanHao,
  手动输入: ShouDongShuRu,

  //三连号
  三连号: SanLianHao,

  //单挑一骰
  单挑一骰: DanTiaoYiShai
}

export { KS_MAP }

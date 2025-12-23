/******************************************* 快速彩类型 玩法模版 ***********************************************/

/** 哈希玩法 */
//哈希玩法
import WeiShuDanShuang from './HaXiWanFa/HaXiWanFa/WeiShuDanShuang'
import XingYunZhuangXian from './HaXiWanFa/HaXiWanFa/XingYunZhuangXian'
import HeZhiDanShuang from './HaXiWanFa/HaXiWanFa/HeZhiDanShuang'
import WeiShuDaXiao from './HaXiWanFa/HaXiWanFa/WeiShuDaXiao'

const KSC_MAP = {
  //哈希玩法
  尾数单双: WeiShuDanShuang,
  幸运庄闲: XingYunZhuangXian,
  和值单双: HeZhiDanShuang,
  尾数大小: WeiShuDaXiao,
}

export { KSC_MAP }

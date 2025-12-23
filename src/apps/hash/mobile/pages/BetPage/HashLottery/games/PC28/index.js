/******************************************* PC28类型 玩法模版 ***********************************************/

/** 和值 */
//和值
import Hezhi from './WanFaTpl/WanFaTpl/HeZhi'

/** 大小单双 */
//大小单双
import DaXiaoDanShuang from './WanFaTpl/WanFaTpl/DaXiaoDanShuang'

/** 特殊号 */
//特殊号
import TeSuHao from './WanFaTpl/WanFaTpl/TeSuHao'

/** 龙虎豹 */
//龙虎豹
import LongHuBao from './WanFaTpl/WanFaTpl/LongHuBao'

const PC28_MAP = {
  //和值
  '2.0模式-和值': Hezhi,
  '2.8模式-和值': Hezhi,
  //大小单双
  '2.0模式-大小单双': DaXiaoDanShuang,
  '2.8模式-大小单双': DaXiaoDanShuang,
  //特殊号
  '2.0模式-特殊号': TeSuHao,
  '2.8模式-特殊号': TeSuHao,
  //龙虎豹
  '2.0模式-龙虎豹': LongHuBao,
  '2.8模式-龙虎豹': LongHuBao
}

export { PC28_MAP }

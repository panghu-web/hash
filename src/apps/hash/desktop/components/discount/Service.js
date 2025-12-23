/***
 * 大保健
 */

import React, { useState } from 'react'
import styled from 'styled-components'
import FillImg from '../Img'
import { StartFlex, AroundFlex, BetweenFlex } from '../Flex'
import { CommonSpan } from '../Text'
import healthData from '../../data/health.json'
const IMAGES = {
  user1: require('../../assets/img/health/user1.jpg'),
  user2: require('../../assets/img/health/user2.jpg'),
  user3: require('../../assets/img/health/user3.jpg'),
  user4: require('../../assets/img/health/user4.jpg'),
  user5: require('../../assets/img/health/user5.jpg'),
  user6: require('../../assets/img/health/user6.jpg'),
  user7: require('../../assets/img/health/user7.jpg'),
  user8: require('../../assets/img/health/user8.jpg'),
  user9: require('../../assets/img/health/user9.jpg'),
  user10: require('../../assets/img/health/user10.jpg'),
  user11: require('../../assets/img/health/user11.jpg'),
  user12: require('../../assets/img/health/user12.jpg'),
  user13: require('../../assets/img/health/user13.jpg'),
  user14: require('../../assets/img/health/user14.jpg'),
  user15: require('../../assets/img/health/user15.jpg'),
  dbj1_1: require('../../assets/img/health/dbj1-1.jpg'),
  dbj1_2: require('../../assets/img/health/dbj1-2.jpg'),
  dbj1_3: require('../../assets/img/health/dbj1-3.jpg'),
  dbj2_1: require('../../assets/img/health/dbj2-1.jpg'),
  dbj2_2: require('../../assets/img/health/dbj2-2.jpg'),
  dbj2_3: require('../../assets/img/health/dbj2-3.jpg'),
  dbj3_1: require('../../assets/img/health/dbj3-1.jpg'),
  dbj3_2: require('../../assets/img/health/dbj3-2.jpg'),
  dbj3_3: require('../../assets/img/health/dbj3-3.jpg'),
  dbj4_1: require('../../assets/img/health/dbj4-1.jpg'),
  dbj4_2: require('../../assets/img/health/dbj4-2.jpg'),
  dbj4_3: require('../../assets/img/health/dbj4-3.jpg'),
  dbj5_1: require('../../assets/img/health/dbj5-1.jpg'),
  dbj5_2: require('../../assets/img/health/dbj5-2.jpg'),
  dbj5_3: require('../../assets/img/health/dbj5-3.jpg'),
  dbj6_1: require('../../assets/img/health/dbj6-1.jpg'),
  dbj6_2: require('../../assets/img/health/dbj6-2.jpg'),
  dbj6_3: require('../../assets/img/health/dbj6-3.jpg'),
  dbj7_1: require('../../assets/img/health/dbj7-1.jpg'),
  dbj7_2: require('../../assets/img/health/dbj7-2.jpg'),
  dbj7_3: require('../../assets/img/health/dbj7-3.jpg'),
  dbj8_1: require('../../assets/img/health/dbj8-1.jpg'),
  dbj8_2: require('../../assets/img/health/dbj8-2.jpg'),
  dbj8_3: require('../../assets/img/health/dbj8-3.jpg'),
  dbj9_1: require('../../assets/img/health/dbj9-1.jpg'),
  dbj9_2: require('../../assets/img/health/dbj9-2.jpg'),
  dbj9_3: require('../../assets/img/health/dbj9-3.jpg'),
  dbj10_1: require('../../assets/img/health/dbj10-1.jpg'),
  dbj10_2: require('../../assets/img/health/dbj10-2.jpg'),
  dbj10_3: require('../../assets/img/health/dbj10-3.jpg'),
  dbj11_1: require('../../assets/img/health/dbj11-1.jpg'),
  dbj11_2: require('../../assets/img/health/dbj11-2.jpg'),
  dbj11_3: require('../../assets/img/health/dbj11-3.jpg'),
  dbj12_1: require('../../assets/img/health/dbj12-1.jpg'),
  dbj12_2: require('../../assets/img/health/dbj12-2.jpg'),
  dbj12_3: require('../../assets/img/health/dbj12-3.jpg'),
  dbj13_1: require('../../assets/img/health/dbj13-1.jpg'),
  dbj13_2: require('../../assets/img/health/dbj13-2.jpg'),
  dbj13_3: require('../../assets/img/health/dbj13-3.jpg'),
  dbj14_1: require('../../assets/img/health/dbj14-1.jpg'),
  dbj14_2: require('../../assets/img/health/dbj14-2.jpg'),
  dbj14_3: require('../../assets/img/health/dbj14-3.jpg'),
  dbj15_1: require('../../assets/img/health/dbj15-1.jpg'),
  dbj15_2: require('../../assets/img/health/dbj15-2.jpg'),
  dbj15_3: require('../../assets/img/health/dbj15-3.jpg'),
  bg: require('../../assets/img/discount/action_4.jpg'),
  heart: require('../../assets/img/discount/heart.png'),
  site: require('../../assets/img/discount/proof_1.jpg'),
  beauty: require('../../assets/img/discount/proof_2.jpg'),
  prs: require('../../assets/img/discount/proof_3.jpg'),
  comment: require('../../assets/img/discount/proof_4.jpg'),
  beauty_1: require('../../assets/img/discount/beauty_1.jpg'),
  beauty_2: require('../../assets/img/discount/beauty_2.jpg'),
  beauty_3: require('../../assets/img/discount/beauty_3.jpg'),
  beauty_4: require('../../assets/img/discount/beauty_4.jpg'),
  beauty_5: require('../../assets/img/discount/beauty_5.jpg'),
  content_Service2: require('../../assets/img/discount/content_Service2.jpg'),
  content_ServiceBg: require('../../assets/img/discount/content_ServiceBg.jpg')
}

let _import = file => IMAGES[file + '']

let commentData = []
healthData.forEach(item => {
  let obj = Object.assign({}, item)
  obj.imgUrl = IMAGES[item.imgUrl]
  obj.images = item.images.map(ol => _import(ol))
  commentData.push(obj)
})

const ActionShare = styled.div`
  padding: 30px 20px 30px 10px;
  background: url(${IMAGES.content_ServiceBg});
  background-repeat: repeat;
  background-size: cover;
`
const ShareBox = styled(BetweenFlex)`
  margin-bottom: 10px;
`
const Left = styled.div`
  width: 30%;
  margin-right: 10px;
  text-align: center;
`
const LeftImg = styled.div`
  width: 60px;
  height: 60px;
  border: 3px solid #fff;
  border-radius: 35px;
  margin: 0 auto 10px;
`
const Right = styled.div`
  width: 70%;
  border: 1px solid #555;
  border-radius: 12px;
  padding: 10px;
`
const ImgList = styled(StartFlex)`
  margin: 10px 0;
`
const ComLeft = styled.div`
  text-align: center;
  font-size: 12px;
  color: #555;
`

const ImgBox = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 5px;
  margin-right: 3px;
  overflow: hidden;
  img {
    height: 70px;
    object-fit: cover;
  }
`
const ButtonList = styled(AroundFlex)`
  height: 20px;
  margin: 20px 0;
`
const ButtonBox = styled.div`
  border: 1px solid ${p => p.theme.colors.tableBgColor};
  height: 20px;
  line-height: 20px;
  text-align: center;
  padding: 3px 5px;
  border-radius: 5px;
  color: ${props => props.theme.colors.navy};
  background: ${props =>
    props.active
      ? props.theme.colors.active
      : props.theme.colors['light-silver']};
`
const Service = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 3
  const start = (currentPage - 1) * pageSize
  const end = start + pageSize
  const list = commentData.slice(start, end)
  const pageTotal = Math.ceil(commentData.length / pageSize)
  return (
    <>
      <ActionShare>
        {list.map((item, index) => (
          <ShareBox key={index}>
            <Left>
              <LeftImg>
                <FillImg src={item.imgUrl} style={{ borderRadius: '35px' }} />
              </LeftImg>
              <CommonSpan color="#555" fontSize="12px">
                {item.username}
              </CommonSpan>
            </Left>
            <Right>
              <CommonSpan color="#555" fontSize="12px">
                {item.text}
              </CommonSpan>
              <ImgList>
                {item.images.map((k, i) => (
                  <ImgBox key={i}>
                    <FillImg src={k} />
                  </ImgBox>
                ))}
              </ImgList>
              <BetweenFlex>
                <ComLeft>{item.position}</ComLeft>
                <CommonSpan color="#555" fontSize="12px">
                  {item.time}
                </CommonSpan>
              </BetweenFlex>
            </Right>
          </ShareBox>
        ))}
        <ButtonList>
          <ButtonBox
            active={currentPage === 1 ? true : false}
            onClick={() => {
              setCurrentPage(1)
            }}
          >
            首页
          </ButtonBox>
          <ButtonBox
            onClick={() => {
              setCurrentPage(currentPage - 1 <= 1 ? 1 : currentPage - 1)
            }}
          >
            上一页
          </ButtonBox>
          <ButtonBox
            onClick={() => {
              setCurrentPage(
                currentPage + 1 >= pageTotal ? pageTotal : currentPage + 1
              )
            }}
          >
            下一页
          </ButtonBox>
          <ButtonBox
            active={currentPage === pageTotal}
            onClick={() => {
              setCurrentPage(pageTotal)
            }}
          >
            尾页
          </ButtonBox>
        </ButtonList>
      </ActionShare>
      <img style={{ width: '100%' }} src={IMAGES.content_Service2} alt="" />
    </>
  )
}

export default Service

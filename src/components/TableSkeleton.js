import React, { memo } from "react";
import styled, { keyframes } from "styled-components";

// 闪动动画
const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: 200px 0; }
`;

const SkeletonBox = styled.div`
  display: inline-block;
  background: #eee;
  background-image: linear-gradient(90deg, #eee 0px, #f5f5f5 40px, #eee 80px);
  background-size: 200px 100%;
  animation: ${shimmer} 1.5s infinite linear;
  border-radius: ${({ radius }) => radius || "4px"};
  height: ${({ height }) => height || "16px"};
  width: ${({ width }) => width || "100%"};
`;

const TableWrapper = styled.div`
  display: table;
  border-collapse: collapse;
  width: 100%;
  border: 1px solid #dcdcdc;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
`;

const TableHeader = styled.div`
  display: table-row;
  background: #4d7cff;
  color: #fff;
  font-weight: bold;
  font-size: 14px;
`;

const HeaderCell = styled.div`
  display: table-cell;
  text-align: center;
  padding: 12px;
  border-right: 1px solid #e0e0e0;
  &:last-child {
    border-right: none;
  }
`;

const TableRow = styled.div`
  display: table-row;
`;

const Cell = styled.div`
  display: table-cell;
  text-align: center;
  padding: 12px;
  border-top: 1px solid #f0f0f0;
  border-right: 1px solid #f0f0f0;

  &:last-child {
    border-right: none;
  }
`;

const TableSkeleton = ({
  lineCount = 6,
  showHeaderSkeleton = false,
  columns = [
    { title: "充值金额", type: "text", width: "40%" },
    { title: "赠送彩金", type: "text", width: "40%" },
    { title: "提现流水", type: "text", width: "20%" },
  ],
}) => {
  return (
    <TableWrapper>
      {/* 表头 */}
      {showHeaderSkeleton && (
        <TableHeader>
          {columns.map((col, i) => (
            <HeaderCell key={i}>
              {showHeaderSkeleton ? (
                <SkeletonBox width="60%" height="18px" radius="4px" />
              ) : (
                col.title
              )}
            </HeaderCell>
          ))}
        </TableHeader>
      )}
      

      {/* 行骨架 */}
      {Array.from({ length: lineCount }).map((_, rowIndex) => (
        <TableRow key={rowIndex}>
          {columns.map((col, colIndex) => (
            <Cell key={colIndex}>
              <SkeletonBox
                width={col.width || "100%"}
                height={col.type === "button" ? col.height || "28px" : col.height || "16px"}
                radius={col.type === "button" ? "6px" : "4px"}
              />
            </Cell>
          ))}
        </TableRow>
      ))}
    </TableWrapper>
  );
};

export default memo(TableSkeleton);

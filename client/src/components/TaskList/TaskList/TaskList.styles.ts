import styled from "styled-components";

export const TaskGrid = styled.div`
  display: grid;
  gap: 15px;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
`;



export const EmptyState = styled.div`
  text-align: center;
  color: #64748b;
  margin-top: 40px;
  font-size: 18px;
`;

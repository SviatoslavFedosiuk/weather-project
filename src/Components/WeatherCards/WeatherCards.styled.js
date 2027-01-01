import styled from "styled-components";


export const CardsList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;


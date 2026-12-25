
import styled from 'styled-components';

export const Container = styled.div`
  padding: 0 50px;
  outline: 1px solid red;

  @media (min-width: 768px) {
    padding: 0 100px;
  }

  @media (min-width: 1200px) {
    gap: 32px;
    padding: 0 150px;
  }
  
`;

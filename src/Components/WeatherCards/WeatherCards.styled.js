import styled from "styled-components";

export const WeatherCard = styled.section`
margin-top: 36px;
margin-bottom: 31px;
@media (min-width: 768px) {
    margin-top: 54px;
margin-bottom: 44px;
  }

  @media (min-width: 1200px) {
    margin-top: 60px;
margin-bottom: 80px;
  }
`

export const CardsList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(1, minmax(280px, 350px));
  justify-content: center;
  align-items: center;
  gap: 20px;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(280px, 350px));
    gap: 24px;
  }

  @media (min-width: 1200px) {
    grid-template-columns: repeat(3, minmax(280px, 350px));
    gap: 30px;
  }
`;
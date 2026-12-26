
import styled from "styled-components";
import bg from "../../images/bcg.webp";

export const HeroSec = styled.section`
  position: relative;
  left: 50%;
  right: 50%;
  width: 100vw;
  margin-left: -50vw;
  margin-right: -50vw;
  box-sizing: border-box;
  padding: 48px 0 98px;

  background-image: linear-gradient(#08060dad, #08060dad), url(${bg});
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  color: #fff;
`;

export const Title = styled.h1`
  margin: 0 0 36px;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.3;
  text-align: center;

  @media (min-width: 768px) {
    font-size: 20px;
  }

  @media (min-width: 1200px) {
    font-size: 40px;
  }
`;

export const List = styled.ul`
  width: fit-content;
  max-width: calc(100% - 32px);
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  gap: 18px;

  padding: 0 0 0 28px;
  margin: 0 auto 48px;

  border-left: 2px solid #fff;
  list-style: none;

  @media (min-width: 768px) {
    width: 100%;
    max-width: 900px;
    padding: 0;
    border: none;

    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    gap: 40px;

    & li {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    & li:first-child {
      align-items: flex-end;
      text-align: right;
      border-right: 2px solid #fff;
      padding-right: 40px;
    }

    & li:last-child {
      align-items: flex-start;
      text-align: left;
    }

    /* Друга p */
    & li:last-child p {
      width: 172px;
      max-width: 172px;
    }
  }

  @media (min-width: 1200px) {
    & li:last-child p {
      width: 345px;
      max-width: 345px;
    }
  }
`;

export const Text = styled.p`
  margin: 0;
  width: 100%;
  max-width: 136px;
  box-sizing: border-box;

  color: #fff;
  font-size: 10px;
  font-weight: 500;
  line-height: 1.5;
  overflow-wrap: break-word;

  @media (min-width: 768px) {
    font-size: 14px;
    max-width: 172px;
  }

  @media (min-width: 1200px) {
    font-size: 24px;
    max-width: 345px;
  }
`;

export const Form = styled.form`
  display: flex;
  align-items: stretch;
  width: 100%;
  max-width: 174px;
  height: 15px;
  margin: 0 auto;

  @media (min-width: 768px) {
    max-width: 402px;
    height: 27px;
  }

  @media (min-width: 1200px) {
    max-width: 625px;
    height: 42px;
  }
`;

export const Input = styled.input`
  flex: 1 1 auto;
  min-width: 0;
  height: 100%;
  box-sizing: border-box;

  padding: 3px 18px;
  border: none;
  border-radius: 5px 0 0 5px;

  background-color: #d9d9d9;
  color: #222;
  font-size: 15px;

  &:focus {
    outline: none;
  }
`;

export const SearchButton = styled.button`
  flex: 0 0 30px;
  height: 100%;
  box-sizing: border-box;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: 0;
  border: none;
  border-left: 2px solid #000;
  border-radius: 0 5px 5px 0;

  background-color: #ffb36c;
  color: #0b0b0b;
  cursor: pointer;
`;

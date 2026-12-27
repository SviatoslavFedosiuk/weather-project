import styled from "styled-components";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export const CardsList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
`;

export const CardItem = styled.li`
  width: 280px;
  padding: 20px 22px;
  border-radius: 20px;
  background-color: #e6e6e6;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  box-sizing: border-box;
`;

export const LocationRow = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
  color: #111111;

  p {
    margin: 0;
  }
`;

export const TimeTitle = styled.h3`
  margin: 4px 0 0;
  font-size: 20px;
  font-weight: 500;
  color: #111111;
  line-height: 1.2;
`;

export const ForecastButtons = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 12px;
`;

export const ForecastBtn = styled.button`
  flex: 1;
  padding: 8px 10px;
  border: none;
  border-radius: 10px;
  background-color: #ffb870;
  color: #111111;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background-color: #ffa64d;
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const DateRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: #111111;

  p {
    margin: 0;
  }

  p:first-child::after {
    content: "|";
    margin-left: 12px;
    color: #333333;
  }
`;

export const WeatherIcon = styled.img`
  width: 96px;
  height: 96px;
  object-fit: contain;
  margin: 6px 0;
`;

export const TempTitle = styled.h3`
  margin: 0 0 8px;
  font-size: 28px;
  font-weight: 500;
  color: #111111;
  line-height: 1.2;
`;

export const ActionsRow = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: auto;
`;

export const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  border: none;
  background: transparent;
  color: #111111;
  font-size: 22px;
  cursor: pointer;
  border-radius: 8px;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background-color: rgba(0, 0, 0, 0.06);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const SeeMoreBtn = styled.button`
  padding: 10px 22px;
  border: none;
  border-radius: 10px;
  background-color: #ffb870;
  color: #111111;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background-color: #ffa64d;
  }

  &:active {
    transform: scale(0.98);
  }
`;


export const Heart = styled(FaRegHeart)`
  color: #ff4d4d;
  font-size: 22px;
`;

export const HeartFilled = styled(FaHeart)`
  color: #ff4d4d;
  font-size: 22px;
`;

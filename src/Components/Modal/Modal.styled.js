import styled from "styled-components";

export const Overlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    z-index: 10000;
    width: 100%;
    height: 100%;
    padding: 20px;
    background-color: rgba(0, 0, 0, 0.85);

    display: flex;
    align-items: center;
    justify-content: center;
`;

export const ModalWindow = styled.div`
    position: relative;
    width: 600px;
    height: 534px;
    border-radius: 25px;
    overflow: hidden;
    background-color: #FFF;
    box-sizing: border-box;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;

    @media (max-width: 767px) {
        width: 293px;
        height: 454px;
        gap: 14px;
    }

    @media (min-width: 768px) and (max-width: 1199px) {
        width: 400px;
        height: 440px;
        gap: 16px;
    }

    @media (min-width: 1200px) {
        width: 600px;
        height: 534px;
        gap: 20px;
    }
`;

export const Title = styled.h2`
    font-size: 28px;
    font-weight: 500;
    font-family: "Montserrat Alternates", sans-serif;

    @media (max-width: 767px) {
        font-size: 20px;
    }

    @media (min-width: 768px) and (max-width: 1199px) {
        font-size: 20px;
    }

    @media (min-width: 1200px) {
        font-size: 28px;
    }
`;

export const Text = styled.p`
    font-size: 14px;
    font-weight: 500;
    font-family: "Montserrat", sans-serif;
    align-self: flex-start;
    margin-left: 80px;
    margin-bottom: -10px;

    @media (max-width: 767px) {
        font-size: 12px;
        margin-left: 25px;
    }

    @media (min-width: 768px) and (max-width: 1199px) {
        font-size: 12px;
        margin-left: 45px;
    }

    @media (min-width: 1200px) {
        font-size: 14px;
        margin-left: 80px;
    }
`;

export const Input = styled.input`
    width: 440px;
    height: 50px;
    box-sizing: border-box;
    font-weight: 500;
    border: none;
    color: black;
    font-size: 14px;
    border-radius: 10px;
    background-color: #E4E4E4;
    padding: 10px 20px;
    font-family: "Montserrat", sans-serif;

    @media (max-width: 767px) {
        width: 243px;
        height: 40px;
        font-size: 12px;
    }

    @media (min-width: 768px) and (max-width: 1199px) {
        width: 310px;
        height: 40px;
        font-size: 12px;
    }

    @media (min-width: 1200px) {
        width: 440px;
        height: 50px;
        font-size: 14px;
    }
`;

export const Button = styled.button`
    width: 114px;
    height: 37px;
    border-radius: 10px;
    border: none;
    color: black;
    background-color: #FFB36C;
    font-family: "Montserrat", sans-serif;

    @media (max-width: 767px) {
        width: 107px;
        height: 35px;
    }

    @media (min-width: 768px) and (max-width: 1199px) {
        width: 107px;
        height: 35px;
    }

    @media (min-width: 1200px) {
        width: 114px;
        height: 37px;
    }
`;

export const Link = styled.a`
    font-family: "Montserrat", sans-serif;

    @media (max-width: 767px) {
        font-size: 8px;
    }

    @media (min-width: 768px) and (max-width: 1199px) {
        font-size: 8px;
    }

    @media (min-width: 1200px) {
        font-size: 10px;
    }
`;

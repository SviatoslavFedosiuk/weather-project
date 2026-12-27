import styled from "styled-components";

export const Navigation = styled.nav`
    width: 100%;
    height: 80px;
    position: relative;
    padding: 0 20px;
    box-sizing: border-box;

    display: flex;
    justify-content: space-between;
    align-items: center;

    @media (min-width: 768px) {
        height: 90px;
    }

    @media (min-width: 1200px) {
        height: 100px;
    }
`;

export const List = styled.ul`
    width: 100%;
    padding: 0 20px;
    margin: 0;
    list-style: none;

    display: flex;
    align-items: center;
    gap: 40px;

    @media (max-width: 430px) {
        box-sizing: border-box;
        width: 100%;
        height: 126px;

        display: ${({$isOpen}) => $isOpen ? "flex": "none"};
        position: absolute;
        top: 100%;
        left: 0;
        flex-direction: column;
        background: white;
        z-index: 100;
    }

    @media (min-width: 768px) {
        padding: 0 40px;
        gap: 30px;
    }

    @media (min-width: 1200px) {
        padding: 0 80px;
        gap: 50px;
    }
`;

export const Item = styled.li`
    width: 100%;
    display: flex;
    align-items: center;
    gap: 20px;
    font-size: 12px;

    @media (max-width: 430px) {
        margin-top: 15px;
        margin-left: 50px;
        margin-right: 50px;

        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
    }

    @media (min-width: 768px) {
        font-size: 14px;
        gap: 30px;
    }

    @media (min-width: 1200px) {
        font-size: 16px;
        gap: 50px;
    }
`;

export const Link = styled.a`
    text-decoration: none;
    color: black;
    font-family: "Montserrat Alternates", sans-serif;
`;

export const Button = styled.button`
    width: 89px;
    height: 35px;
    background: #FFB36C;
    border: none;
    color: black;
    border-radius: 10px;
    font-family: "Montserrat Alternates", sans-serif;
    margin-left: auto;
    cursor: pointer;

     @media (max-width: 430px) {
        width: 66px;
        height: 31px;
        align-self: flex-end;
        margin-right: 20px;
        margin-top: 10px;
        position: absolute;
        top: 50%;
    }


    @media (min-width: 768px) {
        width: 100px;
        height: 38px;
    }

    @media (min-width: 1200px) {
        width: 110px;
        height: 40px;
    }
`;

export const Logo = styled.img`
    width: 35px;
    height: 35px;
    object-fit: contain;

    @media (min-width: 768px) {
        width: 40px;
        height: 40px;
    }
`;

export const Photo = styled.img`
    width: 50px;
    height: 50px;
    object-fit: contain;
    display: block;

    @media (max-width: 430px) {
        width: 40px;
        height: 40px;
        align-self: flex-end;
        margin-right: 32px;
        margin-top: 10px;
        position: absolute;
        top: 7%;
    }
`;

export const Burger = styled.button`
    display: flex;
    align-items: center;
    background: none;
    border: none;
    font-size: 10px;
    cursor: pointer;
    color: black;
    font-family: "Montserrat Alternates", sans-serif;

    @media (min-width: 430px) {
     display: none;
    }
`;

export const Arrow = styled.span`
    display: inline-block;
    font-size: 18px;
    line-height: 1;
    transform: ${({$isOpen}) => $isOpen ? "rotate(-90deg)" : "rotate(0deg)"};
    transition: transform 0.3s ease;
`;
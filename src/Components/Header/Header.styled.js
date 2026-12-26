import styled from "styled-components";

export const Navigation = styled.nav`
    width: 100%;
    height: 80px;

    display: flex;
    justify-content: center;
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

    @media (min-width: 768px) {
        width: 100px;
        height: 38px;
    }

    @media (min-width: 1200px) {
        width: 110px;
        height: 40px;
    }
`;

export const Photo = styled.img`
    background-color: white;
    width: 35px;
    height: 35px;
    object-fit: contain;

    @media (min-width: 768px) {
        width: 40px;
        height: 40px;
    }
`;

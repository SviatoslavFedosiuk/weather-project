import styled from "styled-components";

export const SiteFooter = styled.footer`
  background-color: #ffb870;
  padding: 40px 20px;
  color: #000000;
  width: 100%;
  box-sizing: border-box;
  font-family: "Montserrat", sans-serif;
`;

export const FooterContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 100px;
  padding-left: 6%;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 35px;
    padding-left: 0;
  }
`;

export const FooterLogo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 0.8;
  user-select: none;
  margin-top: 5px;
`;

export const LogoTop = styled.span`
  font-family: "Caveat", cursive;
  font-size: 2.3rem;
  font-weight: 700;
  letter-spacing: -1px;
`;

export const LogoBottom = styled.span`
  font-family: "Caveat", cursive;
  font-size: 1.5rem;
  font-weight: 700;
  margin-top: 2px;
`;

export const FooterColumn = styled.div``;

export const FooterHeading = styled.h3`
  font-size: 1.1rem;
  font-weight: 500;
  margin: 0 0 14px 0;
`;

export const FooterAddress = styled.address`
  font-style: normal;

  p {
    font-size: 0.85rem;
    line-height: 1.4;
    margin: 0;
  }
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: 18px;
  align-items: center;
`;

export const SocialIconLink = styled.a`
  display: inline-flex;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;

  &:hover {
    transform: scale(1.1);
    opacity: 0.9;
  }
`;

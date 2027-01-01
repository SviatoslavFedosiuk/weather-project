import React from "react";
import {
  SiteFooter,
  FooterContainer,
  FooterLogo,
  LogoTop,
  LogoBottom,
  FooterColumn,
  FooterHeading,
  FooterAddress,
  SocialLinks,
  SocialIconLink,
} from "./Footer.styled";

const Footer = () => {
  return (
    <SiteFooter>
      <FooterContainer>
        <FooterLogo>
          <LogoTop>24/7</LogoTop>
          <LogoBottom>forecast</LogoBottom>
        </FooterLogo>

        <FooterColumn>
          <FooterHeading>Address</FooterHeading>
          <FooterAddress>
            <p>Svobody str. 35</p>
            <p>Kyiv</p>
            <p>Ukraine</p>
          </FooterAddress>
        </FooterColumn>

        <FooterColumn>
          <FooterHeading>Contact us</FooterHeading>
          <SocialLinks>
            <SocialIconLink
              href="https://instagram.com"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 36 36"
                width="36"
                height="36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient
                    id="footer-ig-grad"
                    cx="30%"
                    cy="107%"
                    r="150%"
                  >
                    <stop offset="0%" stopColor="#fdf497" />
                    <stop offset="5%" stopColor="#fdf497" />
                    <stop offset="45%" stopColor="#fd5949" />
                    <stop offset="60%" stopColor="#d6249f" />
                    <stop offset="90%" stopColor="#285AEB" />
                  </radialGradient>
                </defs>
                <circle cx="18" cy="18" r="18" fill="url(#footer-ig-grad)" />
                <rect
                  x="9.5"
                  y="9.5"
                  width="17"
                  height="17"
                  rx="4.5"
                  stroke="#fff"
                  strokeWidth="2"
                />
                <circle cx="18" cy="18" r="4" stroke="#fff" strokeWidth="2" />
                <circle cx="22.8" cy="13.2" r="1.1" fill="#fff" />
              </svg>
            </SocialIconLink>

            <SocialIconLink
              href="https://facebook.com"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 36 36"
                width="36"
                height="36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="18" cy="18" r="18" fill="#3b5998" />
                <path
                  d="M22.2 18.8H19.4V28H15.6V18.8H13.8V15.5H15.6V13.4C15.6 10.6 16.9 9 20.1 9H22.8V12.2H20.8C19.6 12.2 19.4 12.8 19.4 13.7V15.5H22.8L22.2 18.8Z"
                  fill="#fff"
                />
              </svg>
            </SocialIconLink>

            <SocialIconLink
              href="https://whatsapp.com"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg
                viewBox="0 0 36 36"
                width="36"
                height="36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="18" cy="18" r="18" fill="#4cd964" />
                <path
                  d="M18 9.5C13.3 9.5 9.5 13.3 9.5 18C9.5 19.6 9.9 21 10.7 22.3L9.5 26.5L13.8 25.3C15.1 26 16.5 26.5 18 26.5C22.7 26.5 26.5 22.7 26.5 18C26.5 13.3 22.7 9.5 18 9.5ZM18 24.9C16.6 24.9 15.3 24.5 14.2 23.8L13.9 23.6L11.4 24.3L12.1 21.8L11.9 21.5C11.1 20.4 10.7 19.2 10.7 18C10.7 14 14 10.7 18 10.7C22 10.7 25.3 14 25.3 18C25.3 22 22 24.9 18 24.9ZM21.9 19.8C21.7 19.7 20.6 19.2 20.4 19.1C20.2 19 20.1 19 19.9 19.2C19.8 19.4 19.3 19.9 19.2 20.1C19.1 20.2 18.9 20.2 18.7 20.1C17.4 19.5 16.5 18.6 15.9 17.5C15.7 17.2 16 17.2 16.2 16.8C16.3 16.7 16.2 16.5 16.2 16.4C16.1 16.3 15.6 15.2 15.5 14.8C15.3 14.4 15.1 14.4 14.9 14.4H14.5C14.3 14.4 14 14.5 13.8 14.7C13.6 15 12.9 15.6 12.9 16.8C12.9 18 13.8 19.2 13.9 19.3C14 19.5 15.6 21.9 18 22.9C19.6 23.6 20.3 23.6 21 23.5C21.5 23.4 22.4 22.9 22.6 22.3C22.8 21.7 22.8 21.2 22.7 21.1C22.6 21 22.1 19.9 21.9 19.8Z"
                  fill="#fff"
                />
              </svg>
            </SocialIconLink>
          </SocialLinks>
        </FooterColumn>
      </FooterContainer>
    </SiteFooter>
  );
};

export default Footer;

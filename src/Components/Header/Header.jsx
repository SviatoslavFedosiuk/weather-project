import {
  Navigation,
  List,
  Item,
  Link,
  Button,
  Logo,
  Photo,
  Burger,
  Arrow,
} from "./Header.styled";
import { useState } from "react";
import logo from "../../images/svg/logo.svg";
import user from "../../images/svg/user.svg";
import { IoIosArrowDown } from "react-icons/io";

function Header({onOpen,  userName={userName}}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <Navigation>
        <Logo src={logo} alt="Logo" />

        <Burger onClick={() => setIsOpen(!isOpen)}>
          <span>Menu</span>
          <Arrow $isOpen={isOpen}>
            <IoIosArrowDown />
          </Arrow>
        </Burger>

        <List $isOpen={isOpen}>
          <Item>
            <Link href="">Who we are</Link>
            <Link href="">Contacts</Link>
            <Link href="">Menu</Link>
            <Button onClick={() => onOpen(true)} type="button">{userName || "Sign Up"}</Button>
            <Photo src={user} alt="User" />
          </Item>
        </List>
      </Navigation>
    </>
  );
}

export default Header;

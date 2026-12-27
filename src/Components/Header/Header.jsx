import { Navigation, List, Item, Link, Button, Photo} from "./Header.styled";
import logo from "../../images/svg/logo.svg"
import user from "../../images/svg/user.svg"

function Header() {
  return (
    <>
      <Navigation>
        <List>
          <Item>
            <Photo src={logo} alt="Logo" />
            <Link href="">Who we are</Link>
            <Link href="">Contacts</Link>
            <Link href="">Menu</Link>
            <Button type="button">Sign Up</Button>
            <img src={user} alt="User" />
          </Item>
        </List>
      </Navigation>

    </>
  );
}

export default Header;
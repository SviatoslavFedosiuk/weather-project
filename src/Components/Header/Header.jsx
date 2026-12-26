import { Navigation, List, Item, Link, Button, Photo} from "./Header.styled";
import logo from "../../images/logo.svg"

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
            <img src="" alt="User" />
          </Item>
        </List>
      </Navigation>

    </>
  );
}

export default Header;
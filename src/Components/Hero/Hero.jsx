import { HeroSec, Title, List, Text, Form, Input, SearchButton } from "./Hero.styled";
import { Container } from "../../Container.styled";
function Hero() {
  return (
    <>
      <HeroSec>
        <Container>
          <Title>Weather dashboard</Title>
          <List>
            <li>
              <Text>
                Create your personal list of favorite cities and always be aware
                of the weather.
              </Text>
            </li>
            <li>
              <Text>October 2023 Friday, 13th</Text>
            </li>
          </List>
          <Form>
          <Input type="text" placeholder="Search location..."  />
           <SearchButton>x</SearchButton>
           </Form>
        </Container>
      </HeroSec>
    </>
  );
}

export default Hero;

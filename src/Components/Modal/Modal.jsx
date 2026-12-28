import {Overlay, ModalWindow, Title, Text, Input, Button, Link} from "./Modal.styled"

function Modal({onClose}) {

  const handleBacdropClick = (evt) => {
    if (evt.target === evt.currentTarget) {
      onClose(false)
    }
  }

  return (
    <>
      <Overlay onClick={handleBacdropClick} className="overlay">
        <ModalWindow className="modal">

          <Title>Sign up</Title>
          <Text>Username</Text>
          <Input type="text" placeholder="Username" />
          <Text>E-Mail</Text>
          <Input type="text" placeholder="E-Mail"/>
          <Text>Password</Text>
          <Input type="text" placeholder="Password"/>
          <Button type="button">Sign up</Button>
          <Link>Already have an account? Log In</Link>

        </ModalWindow>
      </Overlay>
    </>
  )
}

export default Modal
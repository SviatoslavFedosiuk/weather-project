import {Overlay, ModalWindow, Title, Text, Input, Button, Link} from "./Modal.styled"
import { useState } from "react"

function Modal({onClose, setUserName}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleBacdropClick = (evt) => {
    if (evt.target === evt.currentTarget) {
      onClose(false)
    }
  }

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("Please fill in all fields!")
      return
    }


    setUserName(name)
    onClose()
  }

  return (
    <>
      <Overlay onClick={handleBacdropClick} className="overlay">
        <ModalWindow className="modal">

          <Title>Sign up</Title>
          <Text>Username</Text>
          <Input type="text" placeholder="Username" value={name} onChange={(evt) => setName(evt.target.value)}/>
          <Text>E-Mail</Text>
          <Input type="email" placeholder="E-Mail" value={email} onChange={(evt) => setEmail(evt.target.value)}/>
          <Text>Password</Text>
          <Input type="password" placeholder="Password" value={password} onChange={(evt) => setPassword(evt.target.value)}/>
          <Button onClick={handleSubmit} type="button">Sign up</Button>
          <Link>Already have an account? Log In</Link>

        </ModalWindow>
      </Overlay>
    </>
  )
}

export default Modal
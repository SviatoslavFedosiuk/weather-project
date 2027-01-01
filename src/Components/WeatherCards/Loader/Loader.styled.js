import styled from "styled-components";

export const Wait = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid #ffb36c;
  border-top-color: black;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
display: flex;
justify-self: center;
align-items: center;

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
`
// type ChildProps = {
//   name: string;
//   age: number;
// };

// function Child({ name }: ChildProps) {


type ChildProps = {
  sendMessage: (msg: string) => void;
};

const childMessage = "Hello Parent from Child!";
function Child({ sendMessage }: ChildProps) {
  return (
    <>
      {/* <h1>Hello, I am a {name}!</h1> */}
      <button onClick={() => sendMessage(childMessage)}>Click me</button>
    </>
  );
}

export default Child;

type ChildProps1 = {
 
  count: number;
};
//usestate
function Child1({  count }: ChildProps1) {

const increment = () => {
  // setCount(count + 1);
  count++;
}

  return (
    <>
     
      <p>Count: {count}</p>
      <button onClick={increment}>Increment</button>
    </>
  );
}
export default Child1;
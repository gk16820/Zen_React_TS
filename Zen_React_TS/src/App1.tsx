import Child from "./child";
import Child1 from "./Child1" ;
import {useState, type ChangeEvent} from "react";
import Form1 from "./Form1";
import Fetch2 from "./Fetch";
function App() {

  const handleClick = (msg:string) => {  
    alert("Button clicked!"+msg);
    // send func from child to parent as props
  };

//state management
  //  const [cart, setCart] = useState(0);
  // // after 2
  // const [name1, setName1] = useState("");

  // const changeHandler = (e) => {
  //  setName1(e.target.value);
  // }

  // const incrementCart = () => {
  //   setCart(cart + 1);

    // after 2
     {/* state variable */}
     const [name1, setName1] = useState("");
     const [isopen, setIsOpen] = useState(false);
     const [password, setPassword] = useState("");
     const [showPassword, setShowPassword] = useState(false);

    const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
      setName1(e.target.value);
     }
  

     //products

     const products = [
      {id:1, name:"Product 1", price:5000},
      {id:2, name:"Product 2", price:2000},
      {id:3, name:"Product 3", price:30000},
     ]

//filtering products
 const expensive = products.filter(product => product.price > 20000);

 //all products above 200
 const allproducts = products.every(product => product.price > 200);

  return (
    <>
{/* parent to children */}
      {/* <Child name="john" age={5} />
      <Child name="cena" age={10} /> */}
      <Child sendMessage={handleClick} />



      {/* wont work as prop is immutable */}
      <Child1 count={10} />

      {/* State hook */}
      {/* Cart value is : {cart}
       <button onClick={incrementCart}>Add to Cart</button> */}

      {/* state variable */}
      <div>
       <input type="text" placeholder="Enter your name" 
       value = {name1}
       onChange = {changeHandler}/>
       Hello {name1}

<button onClick={() => setIsOpen(!isopen)}>Toggle</button>
{/* making it as not of isopen - isopen is already false so becomes true */}

{/* conditionally render */}
{isopen && <p>Menu is open</p>}

<p>Password:</p>
<input type={showPassword ? "text" : "password"} 
value={password} 
onChange={(e) => setPassword(e.target.value)} />

<button onClick={() => setShowPassword(!showPassword)}>
  {showPassword ? "Hide" : "Show"} Password
</button>

      </div>
      {/* <div></div>
        <h2>Products</h2>
        {products.map((product) => (
          <div key={product.id}>
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
          </div>
        ))}
      <h2>Expensive Products</h2>
      {expensive.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
        </div>
      ))}

      <h2>All products above 200: {allproducts ? "Yes" : "No"}</h2>  */}

{/* <Form1 /> */}
<Fetch2 />

    </>
  );
 }

export default App;
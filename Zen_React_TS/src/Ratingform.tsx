// rating form

import { useState } from "react";

function Ratingform() {

  //  create only one state like an object
  const [formData, setFormData] = useState({
    name: "",
    rating: "",
    comments: ""
  })


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target; //object destructuring

    // update the specific field dynamically
    setFormData({
      ...formData, //it is going to get the previous value
      [name]: value
    })
  }


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(formData)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>

        {/* name field */}
        <input
          type="text"
          name="name"
          placeholder="Enter the name"
          value={formData.name}
          onChange={handleChange}
        />

        <br></br>

        {/* rating */}
        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}

        >

          <option value="">Select Rating</option>
          <option value="1"> 1 - Poor</option>
          <option value="2"> 2 - Average</option>
          <option value="3"> 3 - Good</option>
          <option value="4"> 4 - Very Good</option>
          <option value="5"> 5 - Excellent</option>
        </select>
        <br></br>

        {/* comments */}

        <textarea
          name="comments"
          placeholder="Enter the comments"
          value={formData.comments}
          onChange={handleChange}
        />

        <button type="submit">Submit feedback</button>

      </form>

    </>
  )

}

export default Ratingform;

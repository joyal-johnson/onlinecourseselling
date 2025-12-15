import React from 'react'
import {Link} from 'react-router-dom'

function Home() {
  return (
    <>
    <div className="container text-center my-5">
        <img src="https://tse2.mm.bing.net/th/id/OIP.4ynaqkQIwktN0j0S9Jw6VQHaE7?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
      <h1 className="fw-bold">Learn Skills Online</h1>
      <p className="text-muted">
        Best platform to learn programming, web development & more
      </p>
       <Link to={"/courses"}><button className='btn btn-success'> Explore Courses</button></Link>
      
    </div>
    </>
  );
}

export default Home;

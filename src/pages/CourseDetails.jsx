import React from 'react'
import { useParams } from "react-router-dom";
import {Link} from 'react-router-dom'
function CourseDetails() {
  const { id } = useParams();

  return (
    <>
    <div className="container my-5">
      <h2>Course Details</h2>
      <p className="text-muted">
       Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem ad perferendis nam exercitationem laudantium mollitia saepe explicabo voluptatem amet sapiente, dignissimos consequuntur blanditiis excepturi reiciendis consectetur cumque ipsa in officiis.
       Laudantium, nobis non corrupti neque asperiores incidunt recusandae in nihil, repellendus velit labore accusantium quia quod eligendi dolorem impedit distinctio voluptate eum! Eligendi aspernatur explicabo quae quo, consectetur consequatur reiciendis? <br /> <br />

        More details and buy: {id}
      </p>
      <button className="btn btn-light border border-danger ">
        Enroll Now
      </button>
      <br /> <br />
       <Link to={"/contact"}><button className='btn btn-light border border-danger '> contact</button></Link>
    </div>
    
    </>
  );
}

export default CourseDetails;

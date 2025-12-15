import React from 'react'
import { Link } from "react-router-dom";

function Courses() {
  const courses = [
    { id: 1, title: "React Development", price: "₹1999" },
    { id: 2, title: "JavaScript Full stack", price: "₹1499" },
    { id: 3, title: "MERN Stack", price: "₹2999" },
 

  ];

  return (
    <div className="container my-5 m-6 text-center">
      <h2 className="text-center mb-4 text-primary">Our Courses</h2>

      <div className="row">
        {courses.map(course => (
          <div key={course.id} className="col-md-4 mb-3">
            <div className="card shadow h-80 m-3 border border-danger">
              <div className="card-body text-center">
                <h5 className="card-title">{course.title}</h5>
                <p className="card-text fw-bold">{course.price}</p>
                <Link
                  to={`/courses/${course.id}`}
                  className="btn btn-outline-primary border border-warning"
                >
                  View Details
                </Link>
              </div>
              <br />  
            </div>
            <div className="card shadow h-80 m-3 border border-danger">
              <div className="card-body text-center">
                <h5 className="card-title">{course.title}</h5>
                <p className="card-text fw-bold">{course.price}</p>
                <Link
                  to={`/courses/${course.id}`}
                  className="btn btn-outline-primary border border-warning"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;

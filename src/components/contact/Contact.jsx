import React from "react";
import { Toaster } from "react-hot-toast";

import "./contact.css";

const Contact = () => {

  const handleClick = (e) => {
    e.preventDefault();
    // Handle the button click if needed
  };

  return (
    <section className="contact">
      <Toaster position="top-center" reverseOrder={false}></Toaster>
      <div className="info__contact" id="info__contact">
        <div className="contact__text">
          <center><h1> UNKNOWN. </h1></center>
        </div>
      </div>
    </section>
  );
};

export default Contact;

//<div className="contact__link">
  //        <form onSubmit={handleClick}>
   //         <button className="contact__email" value="Send" type="submit">
  //            <a
   //             target="_blank"
    //            rel="noopener noreferrer"
   //             href="https://link.dana.id/qr/3aajno5d"
   //           >
    //            Click Here
        //      </a>
       //     </button>
     //     </form>
     //   </div>

import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { Link } from "react-router-dom";
import { faFacebook, faGithub, faInstagram, faLinkedin, faTwitter } from "@fortawesome/free-brands-svg-icons";


function Footer() {
  return (
    <>
     <div className="bg-violet-800 text-white">
        <div className="grid grid-cols-4 gap-16 p-5 mt-5">
          <div>
            <h1 className="text-xl font-bold"><FontAwesomeIcon icon={faTruckFast} />  Daily Cart</h1>
            <p className="mt-2">
              Designed and built with all the love in the world by the Luminar
              team with the help of our contributors. <br /> <br /> Code licensed Luminar, docs
              CC BY 3.0. Currently v5.3.2.
            </p>
          </div>
          <div className="md:ms-40">
             <h1 className="text-xl font-bold mb-2">Links</h1>
             <ul>
              <Link to={"/"}><li>Home Page</li></Link>
              <Link to={"wishlist"}><li>Wishlist Page</li></Link>
              <Link to={"cart"}><li>Cart Page</li></Link>
             </ul>
          </div>
          <div className="md:ms-20">
            <h1 className="text-xl font-bold mb-2">Guides</h1>
            <ul>
              <li>React</li>
              <li>React Tailwind</li>
              <li>React Router</li>
            </ul>
  
          </div>
          <div>
           <h1 className="text-xl font-bold mb-2">Contact Us</h1>
           <input className="form-control text-neutral-400 mb-3" placeholder="Enter Your Email Here...." type="text" />
           <ul className="flex gap-3">
            <li><FontAwesomeIcon icon={faTwitter} /></li>
            <li><FontAwesomeIcon icon={faInstagram} /></li>
            <li><FontAwesomeIcon icon={faFacebook} /></li>
            <li><FontAwesomeIcon icon={faLinkedin} /></li>
            <li><FontAwesomeIcon icon={faGithub} /></li>
           </ul>
  
          </div>
        </div>
        <h1 className=" text-center pb-2">Copyright © May 2025 Batch, Daily Cart. Built with React Redux.</h1>
     </div>

    </>
  );
}

export default Footer;

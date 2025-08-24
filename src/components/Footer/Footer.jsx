import React from "react";
import styles from "./Footer.module.css";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";
export default function Footer() {
  return (
    <>
      <div className="text-white">
        <div className={`${styles['upper-footer-bg']} p-5`}>
          <div className="container p-5">
            <div className="row g-5">
            <div className="col-md-4 text-center ">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
            <div className="col-md-4 text-center ">
              <h3>AROUND THE WEB</h3>
              <ul className="list-unstyled d-flex justify-content-center gap-3">
                <li className="border p-2 rounded-circle d-flex"><FaFacebook fontSize={16} /></li>
                <li className="border p-2 rounded-circle d-flex"><FaTwitter fontSize={16} /></li>
                <li className="border p-2 rounded-circle d-flex"><FaLinkedin fontSize={16} /></li>
                <li className="border p-2 rounded-circle d-flex"><FaDribbble fontSize={16} /></li>
              </ul>
            </div>
            <div className="col-md-4 text-center ">
              <h3>ABOUT FREELANCER</h3>
              <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
            </div>
          </div>
          </div>
        </div>
        <div className={` ${styles['lower-footer-bg']} p-3 text-center`}>
          <p className="m-0 p-2">Copyright © Your Website 2021</p>
        </div>
      </div>
    </>
  );
}

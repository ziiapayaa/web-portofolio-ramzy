import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./moreInfo.css";
// import { Link } from "react-router-dom"; // Baris ini boleh dihapus kalau tidak dipakai lagi

const MoreInfo = () => {
  const { scrollYProgress } = useScroll();
  const first = useTransform(scrollYProgress, [0, 1], [0, 600]);
  const second = useTransform(scrollYProgress, [0, 1], [0, 400]);

  return (
    <section className="info">
      {/* Bagian back__button sudah DIHAPUS disini */}
      
      <div className="info__container">
         {/* Isi container kamu kosong di sini, pastikan nanti diisi konten ya */}
      </div>
    </section>
  );
};

export default MoreInfo;
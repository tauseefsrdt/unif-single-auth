import React from "react";
import annoucement from "../../assets/home/annoucement.png"
import redl from "../../assets/home/arrow-right-up.png"
import { Annoucement } from "../../types/cient-type";
import { NoticeData } from "@/types/announcement-notice-type";

interface NewsProps {
  annoucements: NoticeData[];
}
//generic  
const NewsBox: React.FC<NewsProps> = ({ annoucements }) => {
  return (
    <>
      {/* Header */}
      <h1 className="flex items-center gap-3 relative mb-1">
        {/* Icon with badge */}
        <span className="relative">
          <img src={annoucement} alt="announcement" className="w-6 h-6" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            10
          </span>
        </span>

        {/* Title */}
        <span className="text-[#333] text-[1.5rem] font-semibold">
          Announcement
        </span>
      </h1>

      {/* Read All + short underline */}
      <div className="flex items-center gap-2 ml-9 mb-4">
        {/* Indented below the title */}
        <span className="flex items-center gap-1 text-[12px] text-[#333] cursor-pointer">
          Read All
          <img src={redl} alt="arrow" className="w-3 h-3" />
        </span>
        {/* Short underline (not full width) */}
        <div className="w-50 h-[1px] bg-[#333]"></div>
      </div>

      {/* Announcement cards */}
      <div className="announcement-container box-shadow">
        {annoucements.map((item, index) => (
          <div key={index} className="announcement-cards border-color-l">
            <div className="announcement-cards-ins">
              <h2 className="tracking-wider text-lg font-bold mt-2 font-inter text-[#1d1d1d]">
                {item.title}
              </h2>
              <p className="text-justify tracking-widest text-[0.75rem] text-[#454545] font-normal font-poppins">
                {item.noticeDescription}
              </p>
            </div>
          </div>
        ))}
      </div>
    </>

  );
};

export default NewsBox;

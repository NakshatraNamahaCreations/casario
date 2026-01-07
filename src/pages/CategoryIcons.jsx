import React from "react";
import "./CategoryIcons.css";

import { MdRoofing } from "react-icons/md";
import { LuPanelTopOpen } from "react-icons/lu";
import { GiCeilingLight, GiWindowBars } from "react-icons/gi";
import { TbSquareRotated } from "react-icons/tb";
import { RiShapesFill } from "react-icons/ri";
import { BsGrid3X3GapFill } from "react-icons/bs";
import { PiWallBold } from "react-icons/pi";

export default function CategoryIcons() {
  const categories = [
    { name: "Soffit Panels", icon: <MdRoofing /> },
    { name: "Wall Panels", icon: <LuPanelTopOpen /> },
    { name: "Ceiling Panels", icon: <GiCeilingLight /> },
    { name: "Exterior Cladding", icon: <TbSquareRotated /> },
    { name: "Decor Profiles", icon: <RiShapesFill /> },
    { name: "Texture Sheets", icon: <BsGrid3X3GapFill /> },
    { name: "Louvers", icon: <GiWindowBars /> },
    { name: "Acoustic Panels", icon: <PiWallBold /> },
  ];

  return (
    <div className="category-wrapper">
      <div className="category-marquee">
        <div className="category-track">
          {[...categories, ...categories].map((item, index) => (
            <div className="category-item" key={index}>
              <div className="icon-circle">
                <span className="category-icon">{item.icon}</span>
              </div>
              <p className="category-name">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

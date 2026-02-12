import React from "react";

const Loader = ({
  className = "",
  innerBg = "bg-white",
}: {
  className?: string;
  innerBg?: string;
}) => {
  return (
    <div id="loader" className="flex justify-center items-center">
      <div
        className={`w-16 h-16 rounded-full relative flex items-center justify-center 
          bg-gradient-to-tr from-[#003876] via-[#0056b3] to-[#00aaff] 
          animate-spin ${className}`}
      >
        <div className={`${innerBg} w-[85%] h-[85%] rounded-full`} />
      </div>
    </div>
  );
};

export default Loader;
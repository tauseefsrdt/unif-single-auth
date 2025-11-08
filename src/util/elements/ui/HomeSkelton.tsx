import React from "react";

interface GridSkeltonProps {
    rows?: number;
    cols?: number;
}

const HomeSkelton: React.FC<GridSkeltonProps> = ({ rows = 2, cols = 2 }) => {
    return (

        <>
            <div className="shimmer min-h-[150px] xl:min-h-[200px] 2xl:min-h-[250px]"></div>
            <div
                className="gap-3"
                style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${cols}, 1fr)`, // dynamic columns
                }}
            >
                {Array.from({ length: rows * cols }).map((_, index) => (
                    <div
                        key={index}
                        className="min-h-[calc(100vh-70px)] shimmer  "
                    ></div>
                ))}
            </div>
        </>
    );
};

export default HomeSkelton;

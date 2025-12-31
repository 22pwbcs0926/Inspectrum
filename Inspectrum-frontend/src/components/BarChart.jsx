import { useState } from "react";

export function BarChart({ data }) {
    const [hoveredBar, setHoveredBar] = useState(null);
    // console.log('BarChart data:', data);

    const maxValue = Math.max(...data.map(d => d.apiCalls));

    // Dynamic chart height based on screen size
    const getChartHeight = () => {
        if (typeof window !== 'undefined') {
            return window.innerWidth < 768 ? 200 : 300;
        }
        return 300;
    };

    const chartHeight = getChartHeight();
    const barWidth = `calc(${100 / data.length}% - 4px)`;

    return (
        <div className="w-full relative overflow-x-auto overflow-y-visible pb-12 scrollbar-hide"> {/* Added padding bottom for labels */}
            <div
                className="flex items-end"
                style={{
                    height: `${chartHeight}px`,
                    gap: "4px",
                    paddingBottom: "24px", // Space for time labels
                    minWidth: `${data.length * 40}px` // Ensure container is wide enough for all bars
                }}
            >
                {data.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center h-full relative group"
                        style={{ width: barWidth, minWidth: "24px" }} // Set minimum width for each bar
                        onMouseEnter={() => setHoveredBar(index)}
                        onMouseLeave={() => setHoveredBar(null)}
                    >
                        {/* Empty space above bar */}
                        <div
                            className="w-full"
                            style={{
                                height: `${100 - (item.apiCalls / maxValue) * 100}%`,
                                minHeight: "0px"
                            }}
                        />

                        {/* Bar */}
                        <div
                            className={`w-full rounded-lg md:rounded-xl transition-all duration-300 cursor-pointer relative ${hoveredBar === index ? "bg-yellow-500" : "bg-[#EFEFEF] hover:bg-yellow-400"
                                }`}
                            style={{
                                height: `${(item.apiCalls / maxValue) * 100}%`,
                                minHeight: "1px"
                            }}
                        />

                        {/* Time label - now properly grouped with the bar */}
                        <div className="absolute md:-bottom-7 bottom-10 w-full flex justify-center">
                            <span className="text-[10px] mt-1 xs:text-xs text-center text-gray-600 whitespace-nowrap 
                                md:rotate-0 rotate-90 origin-bottom transform translate-y-full md:translate-y-0">
                                {item?.date?.slice(0, 5)?.replace("/", ".")}
                            </span>
                        </div>

                        {/* Tooltip */}
                        {hoveredBar === index && (
                            <div className="absolute left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap z-10 shadow-lg">
                                <div className="text-center">
                                    <div className="font-semibold">{item.apiCalls} API Calls</div>
                                    <div className="text-xs text-gray-300">{item.date}</div>
                                </div>
                                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
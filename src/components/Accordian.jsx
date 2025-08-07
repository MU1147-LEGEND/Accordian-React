import { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";

const Accordian = ({ className, question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={`${className} text-lg`}>
            {/* accordian question */}
            <h4
                className="flex items-center justify-between bg-emerald-400 px-2 py-3"
                onClick={() => setIsOpen(!isOpen)}
            >
                {question}
                <span className="bg-indigo-500 rounded-full text-white p-2 cursor-pointer">
                    <AiOutlineClose
                        className={`${
                            isOpen ? "rotate-0" : "-rotate-45"
                        } transition-all duration-500`}
                    />
                </span>
            </h4>

            {/* answer with smooth height transition */}
            <div
                className={`transition-all duration-300 overflow-hidden bg-stone-200`}
                style={{
                    maxHeight: isOpen ? "500px" : "0",
                    padding: isOpen ? "12px" : "0 12px",
                    opacity: isOpen ? 1 : 0,
                }}
            >
                <p>{answer}</p>
            </div>
        </div>
    );
};
export default Accordian;

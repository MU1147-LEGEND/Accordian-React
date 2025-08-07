import faqImg from "./assets/faq.jpg";
import Accordian from "./components/Accordian";
import Footer from "./components/Footer";
const App = () => {
    const accordianItems = [
        {
            id: crypto.randomUUID(),
            question: "Do you sell my informations ? ",
            answer: "No, Absolutely not. be sure we don't sell your information.",
        },
        {
            id: crypto.randomUUID(),
            question: "How I register on this website ? ",
            answer: "You can register using your NID card from this website on path /register.",
        },
    ];

    return (
        <>
            <div className="w-10/12 m-auto py-3 min-h-screen">
                <h1 className="text-4xl font-bold text-center">
                    Responsive Accordian using ReactJS
                </h1>
                <div className="flex flex-col-reverse w-full lg:flex-row justify-center gap-2">
                    <div className="space-y-4 flex flex-col justify-center">
                        {accordianItems.map((acc) => (
                            <Accordian
                                key={acc.id}
                                question={acc.question}
                                answer={acc.answer}
                            />
                        ))}
                    </div>
                    <div>
                        <img src={faqImg} alt="" className="lg:w-2xl w-full" />
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};
export default App;

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, ChevronUp, ChevronDown } from "lucide-react";
import { Button } from "./Button";

export const ChatBot = ({ initialMessages = [], onSendMessage, onButtonClick, className }) => {
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState("");
    const [showSuggestionsModal, setShowSuggestionsModal] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = () => {
        if (!inputMessage.trim() || isLoading) return;

        const newUserMessage = {
            id: Date.now(),
            type: "user",
            content: inputMessage,
        };

        setMessages((prev) => [...prev, newUserMessage]);
        setInputMessage("");
        setIsLoading(true);

        if (onSendMessage) {
            onSendMessage(inputMessage, (response) => {
                const aiResponse = {
                    id: Date.now(),
                    type: "ai",
                    content: response,
                };
                setMessages((prev) => [...prev, aiResponse]);
                setIsLoading(false);
            });
        }
    };

    const handleButtonClick = (content) => {
        if (isLoading) return;
        setShowSuggestionsModal(false);

        const newUserMessage = {
            id: Date.now(),
            type: "user",
            content,
        };

        setMessages((prev) => [...prev, newUserMessage]);
        setIsLoading(true);

        if (onButtonClick) {
            onButtonClick(content, (response) => {
                const aiResponse = {
                    id: Date.now(),
                    type: "ai",
                    content: response,
                };
                setMessages((prev) => [...prev, aiResponse]);
                setIsLoading(false);
            });
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className={`flex flex-col ${className}`}>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-3 sm:p-4 space-y-3 sm:space-y-4">
                    {messages.length === 0 && (
                        <div className="flex justify-center items-center h-full">
                            <p className="text-gray-500 text-sm sm:text-base">
                                Send a message to start chatting
                            </p>
                        </div>
                    )}

                    {messages.map((message) => (
                        <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                            <div className="flex items-start gap-2 sm:gap-3 max-w-[95%] sm:max-w-[80%]">
                                {message.type === "ai" && (
                                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                        <Bot className="w-4 h-4 text-gray-900" />
                                    </div>
                                )}
                                <div
                                    className={`rounded-xl px-3 py-2 sm:p-3 text-sm sm:text-base ${message.type === "user" ? "bg-black text-white" : "bg-gray-200 text-black"
                                        }`}
                                >
                                    <p>{message.content}</p>
                                </div>
                                {message.type === "user" && (
                                    <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                        <User className="w-4 h-4 text-gray-900" />
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="flex items-start gap-2 sm:gap-3 max-w-[80%]">
                                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Bot className="w-4 h-4 text-gray-900" />
                                </div>
                                <div className="bg-gray-200 text-black rounded-xl px-3 py-2 sm:p-3">
                                    <div className="flex space-x-2">
                                        <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce"></div>
                                        <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                                        <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input */}
            <div className="p-1 sm:pt-3 sm:pb-2 sm:pl-1 relative border-t-2 border-gray-300 bg-[#F5F5F5]">
                <div className="relative flex-1">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="w-full px-3 py-2 pr-14 sm:pr-16 rounded-full text-sm sm:text-base bg-white border focus:outline-none focus:ring-1 border-gray-300 focus:ring-gray-500 focus:border-transparent"
                        placeholder="Type a message..."
                    />

                    <div className="absolute top-1/2 right-0 transform -translate-y-1/2 flex">
                        <Button
                            size="icon"
                            color=""
                            onClick={() => setShowSuggestionsModal(!showSuggestionsModal)}
                            className="rounded-l-none"
                        >
                            {showSuggestionsModal ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                        </Button>
                        <Button
                            size="icon"
                            color=""
                            onClick={handleSendMessage}
                            disabled={isLoading}
                            className={`rounded-r-none ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                            <Send className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                {/* Suggestions */}
                {showSuggestionsModal && (
                    <div className="absolute bottom-16 left-0 right-0 bg-white rounded-lg shadow-lg p-3 sm:p-4 z-10 border border-gray-200">
                        <h3 className="text-sm sm:text-lg font-medium text-gray-900 mb-2">Quick suggestions</h3>
                        <div className="space-y-2">
                            {initialMessages.map((message) => (
                                <div
                                    key={message.id}
                                    className="p-2 sm:p-3 bg-gray-100 hover:bg-gray-200 rounded-lg cursor-pointer text-gray-900 text-sm sm:text-base"
                                    onClick={() => handleButtonClick(message.content)}
                                >
                                    <p>{message.content}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
};

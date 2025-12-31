import { Sidebar } from '../../components/Sidebar';
import { Topbar } from '../../components/Topbar';
import { ChatBot } from '../../components/ChatBot';

const initialMessages = [
    {
        id: 1,
        content: "Create a new dimension for detecting customer frustration",
    },
    {
        id: 2,
        content: "Here are some examples: 'I am not happy with this service,' 'This is taking too long,' Do these align with your expectations?",
    },
];

export default function HelpAndSupport() {
    const handleSendMessage = (message, callback) => {
        console.log("User sent message:", message);
        setTimeout(() => {
            const response = `I understand you want to modify the dimension. You said: "${message}". Let me help you update the scale and examples accordingly.`;
            callback(response);
        }, 1000);
    };

    const handleButtonClick = (content, callback) => {
        console.log("User clicked button:", content);
        setTimeout(() => {
            const response = `Great! I'll help you with "${content}". What specific aspects would you like to focus on?`;
            callback(response);
        }, 1000);
    };

    return (
        <div className="flex min-h-screen min-w-[500px] bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20">
                <Topbar title="Help & Support" />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                    <div className="max-w-4xl mx-auto h-full flex flex-col">
                        <div className="flex-1 flex flex-col overflow-hidden">
                            <ChatBot
                                initialMessages={initialMessages}
                                onSendMessage={handleSendMessage}
                                onButtonClick={handleButtonClick}
                                className="flex-1 min-h-0" // Crucial for proper scrolling
                            />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
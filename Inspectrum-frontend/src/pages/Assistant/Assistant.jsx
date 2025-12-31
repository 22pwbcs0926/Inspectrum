import { Sidebar } from '../../components/Sidebar';
import { Topbar } from '../../components/Topbar';
import { ChatBot } from '../../components/ChatBot';
import API from "../../utils/api";
import { useContext } from 'react';
import UserContext from '../../context/UserContext';

const initialMessages = [
    { id: 1, content: "What is an API in Inspectrum?" },
    { id: 2, content: "Can one API have multiple dimensions? If so, how can they be managed effectively?" },
];

export default function Assistant() {
    const { token } = useContext(UserContext);

    const handleSendMessage = async (message, callback) => {
        try {
            const response = await API.post(
                "/assistant/chat",
                { query: message },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            if (callback) callback(response.data.answer);
        } catch (err) {
            console.error("Error sending message:", err);
            if (callback) callback("Sorry, I couldn't fetch an answer.");
        }
    };

    return (
        <div className="flex min-h-screen bg-[#f5f5f5]">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20 min-w-0">
                <Topbar title="Assistant" />
                <main className="flex-1 overflow-y-auto p-2 sm:p-4 md:p-6 lg:p-8 min-w-0">
                    <div className="w-full max-w-4xl mx-auto h-full flex flex-col min-w-0">
                        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
                            <ChatBot
                                initialMessages={initialMessages}
                                onSendMessage={handleSendMessage}
                                onButtonClick={handleSendMessage}
                                className="flex-1 min-h-0 w-full"
                            />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}

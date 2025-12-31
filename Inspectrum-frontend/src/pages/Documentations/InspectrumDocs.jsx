import { useState, useEffect } from "react";
import { Button } from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { ArrowLeftIcon } from "lucide-react";
import { Menu } from "lucide-react";

export default function InspectrumDocs() {
    const [activeSection, setActiveSection] = useState("intro");
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const sections = [
        { id: "intro", label: "Introduction" },
        { id: "getting-started", label: "Getting Started" },
        { id: "dimensions", label: "Dimensions" },
        { id: "api-management", label: "API Management" },
        { id: "features", label: "Features" },
        { id: "api-overview", label: "API Overview" },
        { id: "authentication-security", label: "Authentication & Security" },
        { id: "query-api", label: "Query API" },
        { id: "react-example", label: "React Example" },
    ];

    // Close mobile sidebar when clicking on a section link
    const handleSectionClick = (sectionId) => {
        document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: "smooth" });
        setActiveSection(sectionId);
        setIsMobileSidebarOpen(false);
    };

    // Close mobile sidebar when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isMobileSidebarOpen && !event.target.closest('.mobile-sidebar') &&
                !event.target.closest('.mobile-sidebar-toggle')) {
                setIsMobileSidebarOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isMobileSidebarOpen]);

    return (
        <div className="flex-1 flex flex-col min-w-0">
            {/* Mobile sidebar toggle button */}
            <Button
                size="icon"
                color="#E5E7EB"
                className="md:hidden fixed top-2 right-4 z-40 text-black p-2 rounded-md mobile-sidebar-toggle"
                onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            >
                {/* Todo: Add hamburger iconhere for mobile screen */}
                <Menu className="h-5 w-5" />
            </Button>

            <div className="flex flex-col md:flex-row h-screen bg-gray-50">
                {/* Mobile Sidebar Overlay */}
                {isMobileSidebarOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
                        onClick={() => setIsMobileSidebarOpen(false)}></div>
                )}

                {/* Sidebar */}
                <aside className={`mobile-sidebar fixed md:relative w-64 bg-white border-r shadow-sm p-4 overflow-y-auto z-40 h-full transition-transform duration-300 ease-in-out ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
                    <div className="flex items-center space-x-3 mb-6">
                        <Button
                            size="icon"
                            color="#E5E7EB"
                            className="p-2 rounded-full"
                            onClick={() => navigate(-1)}
                        >
                            <ArrowLeftIcon className="w-4 h-4" />
                        </Button>
                        <h1 className="text-lg font-bold m-0">Inspectrum Docs</h1>
                    </div>

                    <nav className="space-y-2 text-sm">
                        {sections.map((s) => (
                            <button
                                key={s.id}
                                onClick={() => handleSectionClick(s.id)}
                                className={`block w-full text-left px-2 py-1 rounded ${activeSection === s.id
                                    ? "bg-gray-800 text-white"
                                    : "text-gray-600 hover:bg-gray-200"
                                    }`}
                            >
                                {s.label}
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1 px-4 md:px-8 overflow-y-auto space-y-8 md:space-y-12">
                    {/* Introduction */}
                    <section id="intro" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-2">Introduction</h2>
                        <p className="mb-4 text-sm md:text-base">
                            Inspectrum is an AI-powered platform that helps you transform raw
                            text—such as product reviews, customer feedback, or social media
                            comments—into structured insights. Instead of manually reading and
                            tagging text, you define custom <strong>dimensions</strong> (scales
                            or categories), and Inspectrum automatically classifies each piece of
                            text into those dimensions.
                        </p>
                        <p className="mb-4 text-sm md:text-base">
                            The goal is simple: make unstructured data easy to understand,
                            analyze, and act upon. Whether you want to measure customer sentiment,
                            evaluate product quality, or track recurring pain points, Inspectrum
                            gives you the tools to customize analysis around your needs.
                        </p>
                        <h3 className="text-lg md:text-lg font-semibold mt-4 mb-2">Key Benefits</h3>
                        <ul className="list-disc pl-5 md:pl-6 space-y-1 text-sm md:text-base">
                            <li>Create unlimited custom dimensions that fit your business.</li>
                            <li>Automatically generate high-quality training data with AI.</li>
                            <li>Query your data using simple, secure APIs.</li>
                            <li>Save time by turning messy text into actionable insights.</li>
                        </ul>
                        <h3 className="text-lg md:text-lg font-semibold mt-4 mb-2">Who Is It For?</h3>
                        <p className="text-sm md:text-base">
                            Inspectrum is built for product teams, data analysts, customer
                            experience managers, and developers who want to harness the power of
                            AI to make better decisions from qualitative feedback.
                        </p>
                    </section>

                    {/* Getting Started */}
                    <section id="getting-started" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Getting Started</h2>
                        <p className="mb-6 text-gray-700 text-sm md:text-base">
                            You can start using Inspectrum in just three simple steps:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                            {/* Step 1 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">1</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Create an Account</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Sign up on the Inspectrum dashboard using your email or preferred login
                                    provider. After registering, you'll gain access to your personal workspace.
                                </p>
                            </div>

                            {/* Step 2 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">2</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Explore the Dashboard</h3>
                                <ul className="list-disc pl-4 md:pl-5 space-y-1 text-xs md:text-sm text-gray-600">
                                    <li>
                                        <strong>Dimensions</strong> → Create and manage your custom classification scales.
                                    </li>
                                    <li>
                                        <strong>APIs</strong> → Build endpoints that connect your dimensions with your apps.
                                    </li>
                                    <li>
                                        <strong>Settings</strong> → Generate and manage secure API keys.
                                    </li>
                                </ul>
                            </div>

                            {/* Step 3 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">3</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Run Your First Query</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    After creating a dimension, analyze a sample review or feedback.
                                    Inspectrum will automatically categorize it based on your definitions.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Dimensions */}
                    <section id="dimensions" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Creating & Managing Dimensions</h2>
                        <p className="mb-4 md:mb-6 text-gray-700 text-sm md:text-base">
                            A <strong>dimension</strong> is a custom scale or set of categories that you
                            define to classify text. For example, a <em>Customer Sentiment</em> dimension
                            might include categories like <em>Positive</em>, <em>Neutral</em>, and <em>Negative</em>.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                            {/* Step 1 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">1</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Open the Dimensions Tab</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Navigate to <strong>Dashboard → Dimensions</strong> and click
                                    <em> Create Dimension</em>.
                                </p>
                            </div>

                            {/* Step 2 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">2</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Define with AI</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Chat with the Inspectrum assistant to define:
                                </p>
                                <ul className="list-disc pl-4 md:pl-5 mt-2 space-y-1 text-xs md:text-sm text-gray-600">
                                    <li>Title & description</li>
                                    <li>Scales or categories (e.g., 1–5, Good/Bad, etc.)</li>
                                    <li>Example values for each scale</li>
                                </ul>
                            </div>

                            {/* Step 3 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">3</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Save & Generate Data</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Once saved, Inspectrum automatically generates synthetic examples for
                                    training and stores them securely in your workspace.
                                </p>
                            </div>
                        </div>

                        {/* Example Dimension */}
                        <div className="mt-6 md:mt-10">
                            <h3 className="text-base md:text-lg font-semibold mb-2 md:mb-3">Example: Customer Sentiment</h3>
                            <p className="text-gray-700 mb-3 md:mb-4 text-sm md:text-base">
                                Here's what a dimension might look like after being defined:
                            </p>
                            <div className="overflow-x-auto">
                                <table className="w-full border border-gray-300 text-xs md:text-sm rounded-lg overflow-hidden">
                                    <thead className="bg-gray-100">
                                        <tr>
                                            <th className="border p-2 text-left">Scale</th>
                                            <th className="border p-2 text-left">Example Reviews</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td className="border p-2 font-semibold">10/10 (Positive)</td>
                                            <td className="border p-2">
                                                "Absolutely loved the product!" <br />
                                                "Great service and fast delivery."
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border p-2 font-semibold">5/10 (Neutral)</td>
                                            <td className="border p-2">
                                                "The product was okay, nothing special." <br />
                                                "Delivery took some time but the item worked fine."
                                            </td>
                                        </tr>
                                        <tr>
                                            <td className="border p-2 font-semibold">1/10 (Negative)</td>
                                            <td className="border p-2">
                                                "Very disappointed, it broke in a week." <br />
                                                "Customer support was unhelpful."
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <h3 className="text-base md:text-lg font-semibold mt-6 md:mt-10 mb-2">Managing Dimensions</h3>
                        <ul className="list-disc pl-5 md:pl-6 space-y-1 text-gray-700 text-sm md:text-base">
                            <li>Edit a dimension anytime to refine categories or examples.</li>
                            <li>Delete dimensions you no longer need.</li>
                            <li>Link one or more dimensions to an API for live querying.</li>
                        </ul>
                    </section>

                    {/* API Management */}
                    <section id="api-management" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">API Management</h2>
                        <p className="mb-4 md:mb-6 text-gray-700 text-sm md:text-base">
                            APIs allow you to connect your custom dimensions with external applications.
                            You can create multiple APIs, link them to specific dimensions, and control
                            access with secure API keys.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                            {/* Step 1 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">1</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Create an API</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Go to <strong>Dashboard → APIs</strong> and click
                                    <em> Create API</em>. Give it a descriptive name.
                                </p>
                            </div>

                            {/* Step 2 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">2</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Link Dimensions</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Select one or more saved dimensions. These will be used when
                                    classifying queries through this API.
                                </p>
                            </div>

                            {/* Step 3 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">3</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Generate API Keys</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Go to <strong>Settings → API Keys</strong> to generate a key.
                                    Keys are shown once, can be revoked anytime, and must be included in all requests.
                                </p>
                            </div>

                            {/* Step 4 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-3">4</div>
                                <h3 className="text-base md:text-lg font-semibold mb-2">Use the Endpoint</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Each API provides a unique URL you can query with
                                    <code className="bg-gray-100 px-1 rounded mx-1">POST</code> requests.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Features */}
                    <section id="features" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Features</h2>
                        <p className="mb-4 md:mb-6 text-gray-700 text-sm md:text-base">
                            Inspectrum is built to make classification flexible, scalable, and
                            developer-friendly. Here's what you get:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                            {/* Feature 1 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">Custom Dimensions</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Define your own scales and categories to classify text exactly
                                    how you want—no pre-set labels.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">API Ready</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Every dimension can be exposed through an API endpoint,
                                    making it simple to integrate with your apps.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">Secure Keys</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Manage API keys from your dashboard with full control:
                                    generate, revoke, and rotate anytime.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">Scalable Storage</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    All your synthetic examples and embeddings are securely stored
                                    in Supabase and Pinecone for fast retrieval.
                                </p>
                            </div>

                            {/* Feature 5 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">Chat Assistant</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Guided chatbot helps you define dimensions, categories, and examples
                                    step by step in a structured way.
                                </p>
                            </div>

                            {/* Feature 6 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">Analytics</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    View classification stats and debug output to understand
                                    why a text was assigned to a certain scale.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* API Overview */}
                    <section id="api-overview" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">API Overview</h2>
                        <p className="mb-4 md:mb-6 text-gray-700 text-sm md:text-base">
                            The API lets you send text and receive structured classifications based
                            on your dimensions.
                        </p>
                        <div className="bg-gray-900 text-gray-100 rounded-xl p-4 md:p-6 font-mono text-xs md:text-sm overflow-x-auto">
                            <pre>
                                {`POST https://<domain>/api/custom/:url_path/query

Headers:
  Authorization: Bearer <YOUR_API_KEY>
  Content-Type: application/json

Body:
{
  "query": "Loved the product quality, but shipping was slow",
  "topN": 10,              // number of results to return
  "centroidTopK": 3,       // top centroids to consider
  "exampleTopK": 100,      // top examples per centroid
  "margin": 0.03,          // gating threshold
  "strictnessShift": 0,    // adjust classification strictness
  "useLLM": true           // whether to use LLM fallback
}

Response:
{
  "dimension": "Customer Sentiment",
  "scale": "Positive",
  "confidence": 0.92
}`}
                            </pre>
                        </div>
                    </section>

                    {/* Authentication & Security */}
                    <section id="authentication-security" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Authentication & Security</h2>
                        <p className="mb-4 md:mb-6 text-gray-700 text-sm md:text-base">
                            Inspectrum ensures your data and APIs remain safe. Security is built
                            into every layer:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                            {/* Point 1 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">Supabase Auth</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    All users are authenticated with Supabase, ensuring secure login
                                    and session management.
                                </p>
                            </div>

                            {/* Point 2 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">API Keys</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Every request to your APIs must include a valid API key. Keys can
                                    be generated, revoked, and rotated at any time.
                                </p>
                            </div>

                            {/* Point 3 */}
                            <div className="bg-white rounded-xl shadow p-4 md:p-6 border">
                                <h3 className="text-base md:text-lg font-semibold mb-2">Data Privacy</h3>
                                <p className="text-gray-600 text-xs md:text-sm">
                                    Your dimensions, examples, and classifications are stored securely
                                    and never shared with other users.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Query API */}
                    <section id="query-api" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Query API</h2>
                        <p className="mb-4 md:mb-6 text-gray-700 text-sm md:text-base">
                            Use the Query API to classify text against the dimensions linked to a custom API.
                            This endpoint accepts text input, searches across your dimensions, and returns
                            the best matching scale along with debugging details.
                        </p>

                        {/* Endpoint */}
                        <div className="bg-white rounded-xl shadow p-4 md:p-6 border mb-4 md:mb-6">
                            <h3 className="text-base md:text-lg font-semibold mb-2">Endpoint</h3>
                            <code className="block bg-gray-900 text-gray-100 p-3 rounded text-xs md:text-sm overflow-x-auto">
                                POST /api/custom/:url_path/query
                            </code>
                            <p className="text-gray-600 text-xs md:text-sm mt-2">
                                Replace <code className="bg-gray-900 text-gray-100 px-1 rounded">:url_path</code> with your
                                API's unique path.
                            </p>
                        </div>

                        {/* Authentication */}
                        <div className="bg-white rounded-xl shadow p-4 md:p-6 border mb-4 md:mb-6">
                            <h3 className="text-base md:text-lg font-semibold mb-2">Authentication</h3>
                            <p className="text-gray-600 text-xs md:text-sm">
                                Requests must include a valid API key in the
                                <code className="bg-gray-900 text-gray-100 px-1 rounded mx-1">Authorization</code> header:
                            </p>
                            <code className="block bg-gray-900 text-gray-100 p-3 rounded text-xs md:text-sm mt-2 overflow-x-auto">
                                Authorization: Bearer YOUR_API_KEY
                            </code>
                        </div>

                        {/* Request Body */}
                        <div className="bg-white rounded-xl shadow p-4 md:p-6 border mb-4 md:mb-6">
                            <h3 className="text-base md:text-lg font-semibold mb-2">Request Body</h3>
                            <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs md:text-sm overflow-x-auto">
                                {`{
  "query": "Loved the product quality, but shipping was slow",
  "topN": 10,              // number of results to return
  "centroidTopK": 3,       // top centroids to consider
  "exampleTopK": 100,      // top examples per centroid
  "margin": 0.03,          // gating threshold
  "strictnessShift": 0,    // adjust classification strictness
  "useLLM": true           // whether to use LLM fallback
}`}
                            </pre>
                            <p className="text-gray-600 text-xs md:text-sm mt-2">
                                Only <code className="bg-gray-900 text-gray-100 px-1 rounded">query</code> is required.
                                All other fields are optional and have defaults.
                            </p>
                        </div>

                        {/* Sample Request */}
                        <div className="bg-white rounded-xl shadow p-4 md:p-6 border mb-4 md:mb-6">
                            <h3 className="text-base md:text-lg font-semibold mb-2">Sample Request</h3>
                            <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs md:text-sm overflow-x-auto">
                                {`curl -X POST "https://<domain>/api/custom/:url_path/query" \\
  -H "Authorization: Bearer <YOUR_API_KEY>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": "Loved the product quality, but shipping was slow"
  }'`}
                            </pre>
                        </div>

                        {/* Sample Response */}
                        <div className="bg-white rounded-xl shadow p-4 md:p-6 border mb-4 md:mb-6">
                            <h3 className="text-base md:text-lg font-semibold mb-2">Sample Response</h3>
                            <pre className="bg-gray-900 text-gray-100 p-3 rounded text-xs md:text-sm overflow-x-auto">
                                {`{
  "success": true,
  "query": "Loved the product quality, but shipping was slow",
  "bestDimension": "Customer Sentiments Analysis",
  "bestScale": "5/10",
  "decision": {
    "bestMatch": "Delivery was a bit delayed but acceptable",
    "score": 0.62,
    "explanation": "Matches examples mentioning both good quality and slower shipping"
  },
  "stats": {
    "centroidsFound": 3,
    "examplesSearched": 100,
    "responseTimeMs": 148
  }
}`}
                            </pre>
                        </div>

                        <h2 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">Error Codes</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full border border-gray-300 text-xs md:text-sm">
                                <thead className="bg-gray-900 text-gray-100">
                                    <tr>
                                        <th className="border p-2">Status</th>
                                        <th className="border p-2">Example</th>
                                        <th className="border p-2">Meaning</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="border p-2">401</td>
                                        <td className="border p-2">Unauthorized</td>
                                        <td className="border p-2">Invalid/missing API key</td>
                                    </tr>
                                    <tr>
                                        <td className="border p-2">404</td>
                                        <td className="border p-2">No dimensions found</td>
                                        <td className="border p-2">API has no linked dimensions</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* React Example */}
                    <section id="react-example" className="bg-white rounded-lg p-4 md:p-6 shadow-sm">
                        <h2 className="text-xl md:text-2xl font-bold mb-2 md:mb-4">React Example</h2>
                        <pre className="bg-gray-900 text-gray-100 text-xs md:text-sm p-4 rounded overflow-x-auto">
                            {`import { useState } from "react";

export default function DimensionQuery() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("https://<domain>/api/custom/:url_path/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer <YOUR_API_KEY>"
        },
        body: JSON.stringify({ text: input })
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setResult({ error: "Failed to fetch result" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button type="submit">Analyze</button>
    </form>
  );
}`}
                        </pre>
                    </section>
                </main>
            </div>
        </div>
    );
}
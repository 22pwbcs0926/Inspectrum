import { useContext, useState, useEffect } from "react"
import { ArrowRight, ChevronLeft, Search } from "lucide-react"
import { Button } from "../../../components/Button"
import { Sidebar } from "../../../components/Sidebar"
import { Topbar } from "../../../components/Topbar"
import DimensionsContext from "../../../context/DimensionsContext"
import API from "../../../utils/api";
import UserContext from "../../../context/UserContext"
import ApisContext from "../../../context/ApisContext"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

const wizardSteps = [
    { id: 1, title: "API Naming", isActive: true },
    { id: 2, title: "Dimension Selection", isActive: false },
    // { id: 3, title: "Response Format", isActive: false },
    // { id: 4, title: "Proximity Thresholds", isActive: false },
    { id: 3, title: "Review and Generate", isActive: false },
]

// const responseFormatOptions = [
//     { id: 1, name: "JSON", value: "json", description: "JavaScript Object Notation" },
//     { id: 2, name: "JSON", value: "json-compact", description: "Compact JSON format" },
// ]

// const proximityThresholds = [
//     { id: 1, name: "Customer Sentiment Analysis", threshold: 0.75, isActive: true },
//     { id: 2, name: "Product Feedback Analysis", threshold: 0.6, isActive: true },
//     { id: 3, name: "Customer Sentiment Analysis", threshold: 0.75, isActive: true },
//     { id: 4, name: "Product Feedback Analysis", threshold: 0.6, isActive: true },
//     { id: 5, name: "Customer Sentiment Analysis", threshold: 0.75, isActive: true },
//     { id: 6, name: "Product Feedback Analysis", threshold: 0.6, isActive: false },
// ]

export default function CreateAPI() {
    const [currentStep, setCurrentStep] = useState(1)
    const [apiName, setApiName] = useState("")
    const [searchTerm, setSearchTerm] = useState("")
    const { dimensions } = useContext(DimensionsContext)
    const { token } = useContext(UserContext);
    const { refreshApis } = useContext(ApisContext);
    const navigate = useNavigate();
    // const [selectedResponseFormat, setSelectedResponseFormat] = useState("json")
    // const [thresholds, setThresholds] = useState(proximityThresholds)

    // local state for selected dimensions (array of strings)
    const [selectedDimensions, setSelectedDimensions] = useState([])

    const handleNext = () => {
        // Step 1 validation: API Name required
        if (currentStep === 1 && !apiName.trim()) {
            toast.error("Please enter an API name before continuing");
            return;
        }

        // Step 2 validation: At least one dimension required
        if (currentStep === 2 && selectedDimensions.length === 0) {
            toast.error("Please select at least one dimension before continuing");
            return;
        }

        if (currentStep < wizardSteps.length) {
            setCurrentStep(currentStep + 1);
        } else {
            handleGenerateAPI();
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1)
        }
    }

    const handleStepClick = (stepId) => {
        if (stepId <= currentStep || stepId === currentStep + 1) {
            setCurrentStep(stepId)
        }
    }

    const handleToggleSelectAll = () => {
        if (selectedDimensions.length === dimensions.length) {
            // all selected → deselect all
            setSelectedDimensions([])
        } else {
            // not all selected → select all
            const allTitles = dimensions.map((dim) => dim.title)
            setSelectedDimensions(allTitles)
        }
    }


    const handleDimensionToggle = (dimensionTitle) => {
        if (selectedDimensions.includes(dimensionTitle)) {
            setSelectedDimensions(selectedDimensions.filter((d) => d !== dimensionTitle))
        } else {
            setSelectedDimensions([...selectedDimensions, dimensionTitle])
        }
    }

    // const handleResponseFormatChange = (value) => {
    //     setSelectedResponseFormat(value)
    // }

    // const handleThresholdChange = (id, newThreshold) => {
    //     setThresholds(
    //         thresholds.map((item) =>
    //             item.id === id ? { ...item, threshold: Number.parseFloat(newThreshold) || 0 } : item,
    //         ),
    //     )
    // }

    const handleGenerateAPI = async () => {
        try {
            console.log("Generating API with configuration:", {
                apiName,
                dimensions: selectedDimensions,
            });

            const response = await API.post(
                `/user-apis/create`,
                {
                    apiName,
                    dimensions: selectedDimensions,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (response.data.success) {
                refreshApis();
                navigate("/aapi/details/" + response.data.api.id);
                console.log("API created:", response.data);
            } else {
                console.error("API creation failed:", response.data);
            }
        } catch (err) {
            console.error("Error generating API:", err);
        }
    };

    const filteredDimensions = dimensions.filter((dim) =>
        dim.title.toLowerCase().includes(searchTerm.toLowerCase()),
    )

    // const getResponseFormatName = () => {
    //     const format = responseFormatOptions.find((f) => f.value === selectedResponseFormat)
    //     return format ? format.name : "JSON"
    // }

    // Run "Next" when pressing Enter
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Enter") {
                e.preventDefault()
                handleNext()
            }
        }
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [currentStep, apiName, selectedDimensions])

    return (
        <div className="flex min-h-screen bg-[#F5F5F5]">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20">
                <Topbar title="Create API" subtitle="" name="Jhon" showBackButton={true} />

                <main className="flex-1 overflow-y-auto scrollbar-hide">
                    <div className="grid grid-cols-1 md:grid-cols-4 h-[calc(100vh-80px)]">

                        {/* Sidebar - Steps */}
                        <div className="md:col-span-1 sticky top-0 md:h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
                            {/* Mobile stepper (horizontal) */}
                            <div className="md:hidden flex overflow-x-auto gap-6 p-4 bg-white shadow-sm">
                                {wizardSteps.map((step) => (
                                    <button
                                        key={step.id}
                                        onClick={() => handleStepClick(step.id)}
                                        className={`flex flex-col items-center text-xs min-w-[80px] ${step.id === currentStep
                                            ? "text-blue-600 font-semibold"
                                            : "text-gray-400"
                                            }`}
                                    >
                                        <div
                                            className={`w-3 h-3 rounded-full mb-1 ${step.id <= currentStep ? "bg-blue-600" : "bg-gray-300"
                                                }`}
                                        />
                                        {step.title}
                                    </button>
                                ))}
                            </div>

                            {/* Desktop stepper (vertical) */}
                            <div className="hidden md:block p-6">
                                <nav className="space-y-6">
                                    {wizardSteps.map((step, index) => (
                                        <div key={step.id} className="relative flex items-center gap-4">
                                            <div
                                                className={`w-3 h-3 rounded-full flex-shrink-0 ${step.id === currentStep
                                                    ? "bg-black"
                                                    : step.id < currentStep
                                                        ? "bg-black"
                                                        : "bg-gray-300"
                                                    }`}
                                            />
                                            <Button
                                                onClick={() => handleStepClick(step.id)}
                                                className={`text-left text-sm ${step.id === currentStep
                                                    ? "text-black font-medium"
                                                    : step.id < currentStep
                                                        ? "text-gray-700 hover:text-black cursor-pointer"
                                                        : "text-gray-400 cursor-not-allowed"
                                                    }`}
                                                disabled={step.id > currentStep + 1}
                                            >
                                                {step.title}
                                            </Button>
                                            {index < wizardSteps.length - 1 && (
                                                <div className="absolute left-[6px] top-6 w-px h-6 bg-gray-200" />
                                            )}
                                        </div>
                                    ))}
                                </nav>
                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="md:col-span-3 flex flex-col h-[calc(100vh-80px)]">
                            <div className="flex-1 overflow-y-auto scrollbar-hide p-4 md:p-8">
                                {/* Step 1 */}
                                {currentStep === 1 && (
                                    <div className="max-w-md">
                                        <h1 className="text-xl md:text-2xl font-medium text-[#969696] mb-3">API Naming</h1>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={apiName}
                                                onChange={(e) => setApiName(e.target.value)}
                                                placeholder="Product Sentiment Tracker API"
                                                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-[#969696]"
                                            />
                                            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-700" />
                                        </div>
                                    </div>
                                )}

                                {/* Step 2 */}
                                {currentStep === 2 && (
                                    <div className="max-w-lg">
                                        <h1 className="text-xl md:text-2xl font-bold text-[#969696] mb-3">Dimension Selection</h1>

                                        {/* Search */}
                                        <div className="relative mb-6">
                                            <input
                                                type="text"
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                placeholder="Search..."
                                                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-[#969696]"
                                            />
                                            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-700" />
                                        </div>

                                        {/* Select/Deselect All */}
                                        <div className="mb-4">
                                            <Button
                                                size="default"
                                                onClick={handleToggleSelectAll}
                                                className="text-sm text-gray-600 hover:text-gray-800 font-medium"
                                            >
                                                {selectedDimensions.length === dimensions.length
                                                    ? "Deselect All"
                                                    : "Select All"}
                                            </Button>
                                        </div>

                                        {/* List */}
                                        <div className="space-y-4 max-h-[400px] md:max-h-[calc(100vh-300px)] overflow-y-auto scrollbar-hide">
                                            {filteredDimensions.map((dimension) => (
                                                <div key={dimension.id} className="flex items-center gap-3">
                                                    <input
                                                        type="checkbox"
                                                        id={`dimension-${dimension.id}`}
                                                        checked={selectedDimensions.includes(dimension.title)}
                                                        onChange={() => handleDimensionToggle(dimension.title)}
                                                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                                                    />
                                                    <label
                                                        htmlFor={`dimension-${dimension.id}`}
                                                        className="text-sm text-gray-700 cursor-pointer"
                                                    >
                                                        {dimension.title}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Step 3 */}
                                {currentStep === 3 && (
                                    <div className="max-w-2xl bg-white p-4 md:p-6 rounded-lg">
                                        <div className="space-y-8">
                                            <div className="border-b border-[#0000001A] pb-6 md:pb-10">
                                                <h3 className="text-lg font-medium text-[#969696] mb-3">API Name</h3>
                                                <p className="text-gray-700">{apiName}</p>
                                            </div>

                                            <div>
                                                <h3 className="text-lg font-medium text-[#969696] mb-4">
                                                    Associated Dimensions
                                                </h3>
                                                <div className="space-y-3">
                                                    {selectedDimensions.map((title, idx) => (
                                                        <div key={idx} className="flex items-center justify-between py-2">
                                                            <span className="text-sm text-gray-700">{title}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="sticky bottom-0 p-4 flex flex-col md:flex-row gap-3 md:gap-4">
                                <Button
                                    color="#f3f4f6"
                                    onClick={handleBack}
                                    disabled={currentStep <= 1}
                                    className="!text-gray-700 hover:!bg-gray-200 border border-gray-300 flex items-center justify-center gap-2 w-full md:w-auto"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    Back
                                </Button>
                                {currentStep < wizardSteps.length ? (
                                    <Button
                                        color="#3b82f6"
                                        onClick={handleNext}
                                        className="hover:!bg-blue-600 text-white flex items-center justify-center gap-2 w-full md:w-auto"
                                    >
                                        Next
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                ) : (
                                    <Button
                                        color="#3b82f6"
                                        onClick={handleGenerateAPI}
                                        className="hover:!bg-blue-600 text-white flex items-center justify-center gap-2 w-full md:w-auto"
                                    >
                                        Generate API
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}

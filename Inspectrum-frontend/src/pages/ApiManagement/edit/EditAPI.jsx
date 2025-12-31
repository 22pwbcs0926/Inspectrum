import { useContext, useState, useEffect, useMemo } from "react"
import { ArrowRight, ChevronLeft, Search } from "lucide-react"
import { Button } from "../../../components/Button"
import { Sidebar } from "../../../components/Sidebar"
import { Topbar } from "../../../components/Topbar"
import DimensionsContext from "../../../context/DimensionsContext"
import ApisContext from "../../../context/ApisContext"
import UserContext from "../../../context/UserContext"
import API from "../../../utils/api";
import { useNavigate, useParams } from "react-router-dom"
import { formatSlugToReadableText } from "../../../utils/formatSlugToReadableText"

const wizardSteps = [
    { id: 1, title: "API Naming" },
    { id: 2, title: "Dimension Selection" },
    { id: 3, title: "Review and Update" },
]

export default function EditAPI() {
    const [currentStep, setCurrentStep] = useState(1)
    const [apiName, setApiName] = useState("")
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedDimensions, setSelectedDimensions] = useState([])

    const { dimensions } = useContext(DimensionsContext)
    const { apis, refreshApis } = useContext(ApisContext)
    const { token } = useContext(UserContext)
    const navigate = useNavigate()
    const { id } = useParams()

    const api = useMemo(() => apis.find((a) => a.id === id) || null, [apis, id])

    useEffect(() => {
        if (api) {
            setApiName(api.name || "")
            setSelectedDimensions(api.dimensions || [])
        }
    }, [api])

    const handleNext = () => {
        if (currentStep < wizardSteps.length) {
            setCurrentStep(currentStep + 1)
        } else {
            handleUpdateAPI()
        }
    }

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1)
    }

    const handleStepClick = (stepId) => {
        if (stepId <= currentStep || stepId === currentStep + 1) {
            setCurrentStep(stepId)
        }
    }

    const handleToggleSelectAll = () => {
        if (selectedDimensions.length === dimensions.length) {
            setSelectedDimensions([])
        } else {
            setSelectedDimensions(dimensions.map((d) => d.pinecone_namespace))
        }
    }

    const handleDimensionToggle = (pinecone_namespace) => {
        if (selectedDimensions.includes(pinecone_namespace)) {
            setSelectedDimensions(selectedDimensions.filter((d) => d !== pinecone_namespace))
        } else {
            setSelectedDimensions([...selectedDimensions, pinecone_namespace])
        }
    }

    const handleUpdateAPI = async () => {
        try {
            const response = await API.put(
                `/user-apis/update/${id}`,
                { name: apiName, dimensions: selectedDimensions },
                { headers: { Authorization: `Bearer ${token}` } }
            )
            if (response.data.success) {
                refreshApis()
                navigate("/aapi/details/" + id)
            } else {
                console.error("API update failed:", response.data)
            }
        } catch (err) {
            console.error("Error updating API:", err)
        }
    }

    const filteredDimensions = dimensions.filter((dim) =>
        dim.title.toLowerCase().includes(searchTerm.toLowerCase())
    )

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
                <Topbar title="Edit API" subtitle="" name="Jhon" showBackButton={true} />

                <main className="flex-1 overflow-y-auto scrollbar-hide">
                    <div className="grid grid-cols-1 md:grid-cols-4 h-[calc(100vh-80px)]">

                        {/* Steps Sidebar */}
                        <div className="md:col-span-1 sticky top-0 md:h-[calc(100vh-80px)] overflow-y-auto scrollbar-hide">
                            {/* Mobile horizontal stepper */}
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

                            {/* Desktop vertical stepper */}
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
                                {currentStep === 1 && (
                                    <div className="max-w-md">
                                        <h1 className="text-xl md:text-2xl font-medium text-[#969696] mb-3">API Naming</h1>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={apiName}
                                                onChange={(e) => setApiName(e.target.value)}
                                                placeholder="Enter API Name"
                                                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-[#969696]"
                                            />
                                            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-700" />
                                        </div>
                                    </div>
                                )}

                                {currentStep === 2 && (
                                    <div className="max-w-lg">
                                        <h1 className="text-xl md:text-2xl font-bold text-[#969696] mb-3">Dimension Selection</h1>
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

                                        <div className="space-y-4 max-h-[400px] md:max-h-[calc(100vh-300px)] overflow-y-auto scrollbar-hide">
                                            {filteredDimensions.map((dimension) => (
                                                <div key={dimension.id} className="flex items-center gap-3">
                                                    <input
                                                        type="checkbox"
                                                        id={`dimension-${dimension.id}`}
                                                        checked={selectedDimensions.includes(dimension.pinecone_namespace)}
                                                        onChange={() => handleDimensionToggle(dimension.pinecone_namespace)}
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

                                {currentStep === 3 && (
                                    <div className="max-w-2xl bg-white p-4 md:p-6 rounded-lg">
                                        <div className="space-y-8">
                                            <div className="border-b border-[#0000001A] pb-6 md:pb-10">
                                                <h3 className="text-lg font-medium text-[#969696] mb-3">API Name</h3>
                                                <p className="text-gray-700">{apiName}</p>
                                            </div>

                                            <div>
                                                <h3 className="text-lg font-medium text-[#969696] mb-4">Associated Dimensions</h3>
                                                <div className="space-y-3">
                                                    {selectedDimensions.map((slug, idx) => (
                                                        <div key={idx} className="flex items-center justify-between py-2">
                                                            <span className="text-sm text-gray-700">
                                                                {formatSlugToReadableText(slug)}
                                                            </span>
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
                                        onClick={handleUpdateAPI}
                                        className="hover:!bg-blue-600 text-white flex items-center justify-center gap-2 w-full md:w-auto"
                                    >
                                        Update API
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

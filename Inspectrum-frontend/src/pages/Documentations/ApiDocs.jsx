import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";
import { Sidebar } from "../../components/Sidebar";
import { Topbar } from "../../components/Topbar";

export default function ApiDocs() {
    return (
        <div className="flex min-h-screen bg-[#F5F5F5] overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20 min-w-0">
                <Topbar title="API Documentation" subtitle="Explore the API endpoints and their usage" />
                <div className="p-4">
                    <SwaggerUI url="/apidocs.yaml" />
                </div>
            </div>
        </div>
    );
}

import supabase from "../services/supabaseClient.js";
import { slugify } from "../utils/slugify.js";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";

export const createDimensionEntryInSupabase = async (req, res) => {
    try {
        const userId = req.user?.id;
        const dimensionId = req.body.id;


        success: false,
            message: "Dimension not found or you don't have access"
    });
}

return res.status(200).json({
    success: true,
    data: dimensionData
});

    } catch (error) {
    console.error("Error fetching dimension:", error);
    return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message
    });
}
};

// export const deleteUserDimensionById = async (req, res) => {
//     try {
//         const userId = req.user?.id;
//         const { dimensionId } = req.params;

//         // 1. Validate user authentication
//         if (!userId) {
//             return res.status(401).json({
//                 success: false,
//                 message: "Authentication required: User ID missing"
//             });
//         }

//         // 2. Validate request payload
//         if (!dimensionId) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Bad request: Dimension ID is required"
//             });
//         }

//         // 3. Delete the dimension and return pinecone_namespace
//         const { data, error: deleteError } = await supabase
//             .from("dimensions")
//             .delete()
//             .eq("id", dimensionId)
//             .eq("user_id", userId)
//             .select("pinecone_namespace");

//         // console.log(data);

//         if (deleteError) {
//             console.error("Error deleting dimension:", deleteError);
//             return res.status(500).json({
//                 success: false,
//                 message: "Failed to delete dimension",
//                 error: deleteError.message
//             });
//         }

//         // 4. Handle case where no rows were deleted
//         if (!data || data.length === 0) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Dimension not found or already deleted"
//             });
//         }

//         // 5. If namespace exists, delete from Pinecone
//         if (dimensionId) {
//             try {
//                 const suffixes = ["_examples", "_centroids"];
//                 const deletePromises = suffixes.map((suffix) =>
//                     axios.delete(
//                         `https://${process.env.PINECONE_HOST}/namespaces/${dimensionId}${suffix}`,
//                         {
//                             headers: {
//                                 "API-Key": process.env.PINECONE_API_KEY,
//                                 "X-Pinecone-API-Version": "2025-04",
//                             },
//                         }
//                     )
//                 );

//                 await Promise.all(deletePromises);
//                 console.log("Pinecone namespaces deleted successfully");
//             } catch (pineconeError) {
//                 console.error("Error deleting Pinecone namespace:", pineconeError);
//             }
//         }

//         // 6. Success response
//         return res.status(200).json({
//             success: true,
//             message: "Dimension deleted successfully"
//         });

//     } catch (error) {
//         console.error("Unexpected error deleting dimension:", error);
//         return res.status(500).json({
//             success: false,
//             message: "Internal server error",
//             error: error.message
//         });
//     }
// };

export const deleteUserDimensionById = async (req, res) => {
    try {
        const userId = req.user?.id;
        const { dimensionId } = req.params;

        // 1. Validate user authentication
        if (!userId) {
            return res.status(401).json({
                success: false,
                message: "Authentication required: User ID missing"
            });
        }

        // 2. Validate request payload
        if (!dimensionId) {
            return res.status(400).json({
                success: false,
                message: "Bad request: Dimension ID is required"
            });
        }

        // 3. Delete the dimension and return pinecone_namespace
        const { data, error: deleteError } = await supabase
            .from("dimensions")
            .delete()
            .eq("id", dimensionId)
            .eq("user_id", userId)
            .select("pinecone_namespace");

        if (deleteError) {
            console.error("Error deleting dimension:", deleteError);
            return res.status(500).json({

                const { data: loggenInUserChatHistory, error } = await supabase
                    .from('chat_history')
                    .select('*')
                    .eq("dimension_id", dimensionId)
                    .eq('user_id', userId)
                    .order('created_at', { ascending: true })

        if(error) {
                    throw error;
                }

        return res.status(200).json({
                    success: true,
                    data: loggenInUserChatHistory
                });

            } catch (error) {
                console.error("Error fetching dimension:", error);
                return res.status(500).json({
                    success: false,
                    message: "Internal server error",
                    error: error.message
                });
            }
        }
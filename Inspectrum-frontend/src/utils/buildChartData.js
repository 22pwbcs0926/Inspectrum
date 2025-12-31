import { formatDateForDisplay } from "./dateUtils.js";

/**
 * Merge backend API calls data with a full list of last N days
 * so missing days are zero-filled.
 */

export const buildChartData = (lastNDays, apiData = []) => {
    if (!Array.isArray(lastNDays)) return [];

    const existingDataMap = {};
    (apiData || []).forEach(item => {
        existingDataMap[item.date] = item.apiCalls;
    });

    return lastNDays.map(day => ({
        date: day.date, // backend format
        apiCalls: existingDataMap[day.date] ?? 0,
        displayDate: formatDateForDisplay(day.date),
    }));
};

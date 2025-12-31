export const generateLastNDays = (days = 7) => {
    const dates = [];
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);

        const formattedDate = `${String(date.getDate()).padStart(2, "0")}/${String(
            date.getMonth() + 1
        ).padStart(2, "0")}/${String(date.getFullYear()).slice(2)}`;

        dates.push({ date: formattedDate, apiCalls: 0 });
    }

    return dates;
};

export const formatDateForDisplay = (dateStr) => {
    if (!dateStr) return "";
    if (dateStr.includes(".")) return dateStr;

    const parts = dateStr.split("/");
    if (parts.length === 3) {
        return `${parts[1]}.${parts[0]}.${parts[2]}`;
    }

    return dateStr;
};

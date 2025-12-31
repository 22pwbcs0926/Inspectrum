export function formatSlugToReadableText(slug) {
    if (!slug) return "";
    // Remove the UUID at the end (last 36 chars match UUID pattern)
    const cleaned = slug.replace(/-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i, "");

    // Replace dashes with spaces and capitalize words
    return cleaned
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}
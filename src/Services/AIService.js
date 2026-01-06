export const generateProductContent = async (productNameVal, categoryVal) => {
    // fake delay AI think effect //
    await new Promise((response) => setTimeout(response, 1000));

    // return res data //
    return {
        title: `${productNameVal} - Best in ${categoryVal}`,
        description: `This ${productNameVal} is a high quality product designed for modern ${categoryVal} needs.`,
        tags: ["premium", categoryVal, "latest", "trending"],
    }
};
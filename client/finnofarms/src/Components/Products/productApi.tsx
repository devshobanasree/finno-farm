export function fetchProductById(id: string | undefined, category: string | undefined, productName: string | undefined) {
    return new Promise(async (resolve) => {
        // Check if id, category, and productName are defined
        if (id && category && productName) {
            // console.log("Fetching details from API");
            const reqUrl = `${category}/${productName}/${id}`;
            const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/products/${reqUrl}`);
            const data = await response.json();
            resolve({ data });
        } else {
            resolve({ data: null }); // Resolve with null data if any parameter is undefined
        }
    });
}

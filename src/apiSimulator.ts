interface Product {
    id: number,
    details: ProductDetails,
    reviews: ProductReviews,
}

interface ProductDetails {
    name: string,
    price: number,
    quantity: number
}

interface ProductReviews {
    productId: number,
}

// grab products list
export const fetchProductCatalog = (): Promise<{ id: number; name: string; price: number }[]> => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (Math.random() < 0.8) {
        resolve([
            { id: 1, name: "XR Ultra Glasses", price: 599 },
            { id: 2, name: "Pro Neckband", price: 399 },
            { id: 3, name: "HDMI to USB-C", price: 29 },
            { id: 4, name: "Wireless Controller", price: 39 },
            { id: 5, name: "XR iPhone Charging Adapter", price: 59 },
        ]);
        } else {
        reject("Failed to fetch product catalog");
        }
    }, 1000);
    });
};

// grab product reviews
export const fetchingProductReviews = (productId: number): Promise<{ productId: number }[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if ( productId === 1) {
                resolve([
                    {productId: 1},
                    {productId: 2},
                    {productId: 3},
                    {productId: 4},
                    {productId: 5}
                ])
            } else {
                reject(new Error(`Failed to fetch reviews for product ID: ${productId}`))
            }
        }, 1500);
    })
};

// grab sales report
export const fetchSalesReport = (): Promise<{
    totalSales: number, 
    unitsSold: number, 
    averagePrice: number,
}> => {
    return new Promise((resolve, reject) => {
        console.log("Pulling your sales report...")

        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve({
                    totalSales: 600, 
                    unitsSold: 20, 
                    averagePrice: 30
                })
            } else {
                reject("Failed to fetch sales report.")
            }

        }, 1000)
    })
}

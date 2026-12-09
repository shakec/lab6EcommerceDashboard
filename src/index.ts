import { fetchProductCatalog, fetchingProductReviews, fetchSalesReport} from "./apiSimulator.js"


function dataPull() {
    console.log("Starting dashboard data pull...")

    // grab products
    fetchProductCatalog()
        .then((products) => {
            console.log("Your products ", products)

            // grab reviews for each product, using promise.all
            const productReviews = products.map((products) => fetchingProductReviews(products.id)
            .then((reviews) => {
                console.log(`Review for product ${products.id}:`, reviews)
            })
            .catch((error: Error) => {
                console.error("Sorry, no reviews here!", error.message)
            })
        )
        
        return Promise.all(productReviews)
    })

    .then(() => {
        return fetchSalesReport
    })
    .then((salesReport) => {
        console.log("Sales Report:", salesReport)
    })
    .catch((error) => {
        console.error("Sorry, something went wrong during the data pull:", error.message)
    })
    .finally(() => {
        console.log("All API calls have been attempted")
    })
} 

// Consume the promise — Do the thing
dataPull()
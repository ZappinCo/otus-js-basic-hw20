export async function fetchRetry(url, retries, delay) {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            return response;

        } catch (error) {
            if (attempt === retries) {
                throw new Error(`Failed after ${retries} attempts: ${error.message}`, {
                    cause: error
                });
            }

            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}
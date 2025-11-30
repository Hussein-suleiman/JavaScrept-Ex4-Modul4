const form = document.getElementById("searchForm");
const resultsDiv = document.getElementById("results");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent default form submission

    const query = document.getElementById("query").value.trim();

    if (!query) {
        alert("Please enter a TV series name.");
        return;
    }

    // Clear previous results
    resultsDiv.innerHTML = '';

    // Fetch data from TVMaze API
    fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            console.log(`Search results for "${query}":`, data);

            if (data.length === 0) {
                resultsDiv.textContent = "No results found.";
                return;
            }

            // Iterate through all shows and display information
            data.forEach(tvShow => {
                const show = tvShow.show;

                // Create article element
                const article = document.createElement("article");

                // Name in <h2>
                const h2 = document.createElement("h2");
                h2.textContent = show.name;
                article.appendChild(h2);

                // URL in <a> with target="_blank"
                const a = document.createElement("a");
                a.href = show.url;
                a.target = "_blank";
                a.textContent = "Show details";
                article.appendChild(a);

                // Medium image with optional chaining
                if (show.image?.medium) {
                    const img = document.createElement("img");
                    img.src = show.image.medium;
                    img.alt = show.name;
                    article.appendChild(img);
                }

                // Summary in <div>
                const summaryDiv = document.createElement("div");
                summaryDiv.innerHTML = show.summary || "No summary available.";
                article.appendChild(summaryDiv);

                // Append article to results div
                resultsDiv.appendChild(article);
            });
        })
        .catch(error => {
            console.error("Error fetching data:", error);
            resultsDiv.textContent = "An error occurred while fetching data.";
        });
});

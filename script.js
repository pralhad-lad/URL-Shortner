const ACCESS_TOKEN = "7ec20b83c2ae2b448a0c2b4932ad57a063313393";

async function shortenurl() { // ✅ renamed to match HTML onclick
    const longUrl = document.getElementById("longurl").value;
    const apiurl = "https://api-ssl.bitly.com/v4/shorten";

    if (!longUrl) {
        alert("Please enter a URL");
        return;
    }

    const headers = {
        "Authorization": `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json"
    };

    const data = {
        long_url: longUrl
    };

    try {
        const response = await fetch(apiurl, {
            method: "POST",
            headers: headers,
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error("Failed to shorten URL");
        }

        const result = await response.json();
        document.getElementById("shorturl").value = result.link; // ✅ fixed ID
    } catch (error) {
        alert("Error: " + error.message);
    }
}

function copyToClipboard() {
    const shoterurlInput = document.getElementById("shorturl");

    if (!shoterurlInput.value) {
        alert("No Shorten URL to copy");
        return;
    }

    shoterurlInput.select();
    document.execCommand("copy");
    alert("Shortened URL copied to clipboard");
}

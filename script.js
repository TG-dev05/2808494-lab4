const searchBtn = document.getElementById('search-btn');
const countryInput = document.getElementById('country-input');
const countryInfo = document.getElementById('country-info');
const borderingCountries = document.getElementById('bordering-countries');
const errorMessage = document.getElementById('error-message');
const spinner = document.getElementById('loading-spinner');

// Main search function
async function searchCountry(countryName) {
    if (!countryName) return;

    try {
        // Reset UI
        errorMessage.textContent = "";
        countryInfo.classList.add("hidden");
        borderingCountries.innerHTML = "";
        spinner.classList.remove("hidden");

        // Fetch country
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);

        if (!response.ok) {
            throw new Error("Country not found");
        }

        const data = await response.json();
        const country = data[0];

        // Display country info
        countryInfo.innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" width="100">
        `;

        countryInfo.classList.remove("hidden");

        // Fetch bordering countries
        if (country.borders) {
            for (let borderCode of country.borders) {
                const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha/${borderCode}`);
                const borderData = await borderResponse.json();
                const borderCountry = borderData[0];

                borderingCountries.innerHTML += `
                    <div class="border-card">
                        <p>${borderCountry.name.common}</p>
                        <img src="${borderCountry.flags.svg}" width="50">
                    </div>
                `;
            }
        } else {
            borderingCountries.innerHTML = "<p>No bordering countries.</p>";
        }

    } catch (error) {
        errorMessage.textContent = "Error: " + error.message;
    } finally {
        spinner.classList.add("hidden");
    }
}

// Click event
searchBtn.addEventListener("click", () => {
    searchCountry(countryInput.value.trim());
});

// Enter key event
countryInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchCountry(countryInput.value.trim());
    }
});
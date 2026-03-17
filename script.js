async function currencyConverter() {
    const amount = document.getElementById("amount").value;
    const fromCurrency = document.getElementById("fromCurrency").value;
    const toCurrency = document.getElementById("toCurrency").value;

    if (amount === "" || isNaN(amount)) {
        alert("Please enter a valid amount!");
        return;
    }

    document.getElementById("result").innerText = "Converting...";

    const url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Something went wrong. Please try again.");
        }

        const data = await response.json();
        const rate = data.rates[toCurrency];

        if (!rate) {
            throw new Error("Currency not found. Please enter a valid currency code.");
        }

        const convertedAmount = (amount * rate).toFixed(2);
        document.getElementById("result").innerText = 
            `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;

    } catch (error) {
        document.getElementById("result").innerText = error.message;
    }
}

document.getElementById("convertBtn").addEventListener("click", currencyConverter);
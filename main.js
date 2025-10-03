const amount = document.getElementById('amount');
const select = document.getElementById('from');
const to = document.getElementById('to');
const result = document.getElementById('result');
const btn = document.getElementById('convertBtn'); 

async function GetData() {
    const url = `https://currency-conversion-and-exchange-rates.p.rapidapi.com/convert?from=${select.value}&to=${to.value}&amount=${amount.value}`;
    const symbols = `https://currency-conversion-and-exchange-rates.p.rapidapi.com/symbols`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': '293076d2ffmshab4158d34941a2cp174986jsn4257ff352619',
            'x-rapidapi-host': 'currency-conversion-and-exchange-rates.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(symbols, options);
        const data = await response.json(); 
        console.log(data.symbols);

        const entries = Object.entries(data.symbols);
        console.log(entries);

        entries.map((item, index) => {
            const option1 = document.createElement('option');
            option1.value = item[0];      
            option1.textContent = `${item[0]} - ${item[1]}`; 
            select.appendChild(option1);
        });

        entries.map((item, index) => {
            const option1 = document.createElement('option');
            option1.value = item[0];      
            option1.textContent = `${item[0]} - ${item[1]}`; 
            select.appendChild(option1);
        });
       const convRes = await fetch(url, options);
        const convData = await convRes.json();

        if (convData.result) {
            result.textContent = `${convData.result.toFixed(2)} ${to.value}`;
        } else {
            result.textContent = "Natija yoq.";
        }

    } catch (error) {
        console.error(error);
    }
};
btn.addEventListener("click", GetData);

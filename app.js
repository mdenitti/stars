// Zodiac signs array with date ranges (month, day)
const zodiacSigns = [
    { sign: 'Capricorn', symbol: '♑', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
    { sign: 'Aquarius', symbol: '♒', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
    { sign: 'Pisces', symbol: '♓', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 },
    { sign: 'Aries', symbol: '♈', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
    { sign: 'Taurus', symbol: '♉', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
    { sign: 'Gemini', symbol: '♊', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
    { sign: 'Cancer', symbol: '♋', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22 },
    { sign: 'Leo', symbol: '♌', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
    { sign: 'Virgo', symbol: '♍', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
    { sign: 'Libra', symbol: '♎', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22 },
    { sign: 'Scorpio', symbol: '♏', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21 },
    { sign: 'Sagittarius', symbol: '♐', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21 }
];

// Function to get zodiac sign - simple version with if/else
function getZodiacSign(month, day) {
    
    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) {
        return zodiacSigns[3]; // Aries
    }
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) {
        return zodiacSigns[4]; // Taurus
    }
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) {
        return zodiacSigns[5]; // Gemini
    }
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) {
        return zodiacSigns[6]; // Cancer
    }
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) {
        return zodiacSigns[7]; // Leo
    }
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) {
        return zodiacSigns[8]; // Virgo
    }
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) {
        return zodiacSigns[9]; // Libra
    }
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) {
        return zodiacSigns[10]; // Scorpio
    }
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) {
        return zodiacSigns[11]; // Sagittarius
    }
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) {
        return zodiacSigns[0]; // Capricorn
    }
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) {
        return zodiacSigns[1]; // Aquarius
    }
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) {
        return zodiacSigns[2]; // Pisces
    }
}

// inputDate and event listener for submit button
const inputDate = document.getElementById('inputDate');
const submitButton = document.getElementById('submit-button');

submitButton.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (!inputDate.value) {
        alert('Please enter your birth date!');
        return;
    }
    
    const dateValue = new Date(inputDate.value);
    const month = dateValue.getMonth() + 1; // getMonth() is 0-indexed
    const day = dateValue.getDate();
    
    const zodiac = getZodiacSign(month, day);
    
    // Display result
    let resultDiv = document.getElementById('result');
    if (!resultDiv) {
        resultDiv = document.createElement('div');
        resultDiv.id = 'result';
        resultDiv.className = 'mt-3 p-3 bg-light rounded';
        submitButton.parentElement.appendChild(resultDiv);
    }
    
    resultDiv.innerHTML = `
        <h2>${zodiac.symbol} ${zodiac.sign}</h2>
        <p>Born on: ${dateValue.toLocaleDateString()}</p>
    `;
});

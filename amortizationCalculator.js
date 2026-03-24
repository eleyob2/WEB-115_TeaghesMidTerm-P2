document.getElementById('calculateMortgage').addEventListener('click', function() {
    try {
        let principal = parseFloat(document.getElementById('principal').value);
        let annualRate = parseFloat(document.getElementById('interestRate').value);
        let termYears = parseInt(document.getElementById('termYears').value);

        document.getElementById('errorMessage').innerHTML = '';

        if (isNaN(principal) || isNaN(annualRate) || isNaN(termYears)) {
            throw new Error("All fields must contain numbers.");
        }
        if (principal <= 0) {
            throw new Error("Principal must be greater than zero.");
        }
        if (annualRate < 0 || annualRate > 100) {
            throw new Error("Interest rate must be 0-100%.");
        }
        if (termYears !== 15 && termYears !== 30) {
            throw new Error("Loan term must be 15 or 30.");
        }

        let monthlyRate = annualRate / 100 / 12;
        let numberOfPayments = termYears * 12;
        let monthlyPayment = principal * 
            (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
            (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
        let totalIntPaid = (monthlyPayment * numberOfPayments) - principal;
    

        let resultsDiv = document.getElementById('mortgageResults');
        resultsDiv.innerHTML = `
            <p><strong>Principal/Loan Amount:</strong> $${principal.toFixed(2)}</p>
            <p><strong>Interest Rate:</strong> ${annualRate.toFixed(2)}%</p>
            <p><strong>Term:</strong> ${termYears} years</p>
            <p><strong>Monthly Payment:</strong> $${monthlyPayment.toFixed(2)}</p>
            <p><strong>Total Interest Rate:</strong> $${totalIntPaid.toFixed(2)}</p>

        `;

        let balance = principal;
        let scheduleBody = document.getElementById('scheduleBody');
        scheduleBody.innerHTML = '';

        for (let month = 1; month <= numberOfPayments; month++) {
            let interestPayment = balance * monthlyRate;
            let principalPayment = monthlyPayment - interestPayment;
            balance -= principalPayment;
            
            if (balance < 0) {
                balance = 0;
            }

            let row = document.createElement('tr');
            row.innerHTML = `
                <td>${month}</td>
                <td>$${monthlyPayment.toFixed(2)}</td>
                <td>$${interestPayment.toFixed(2)}</td>
                <td>$${principalPayment.toFixed(2)}</td>
                <td>$${balance.toFixed(2)}</td>
            `;
            scheduleBody.appendChild(row);
        }

        document.getElementById('resultsContainer').classList.remove('hidden');

        if (balance == 0) {
            document.getElementById('completeMessage').innerHTML = "You have completed your Mortgage Payment!";
        }

    } catch (error) {
        document.getElementById('errorMessage').innerHTML = error.message;
        document.getElementById('resultsContainer').classList.add('hidden');
    }
});

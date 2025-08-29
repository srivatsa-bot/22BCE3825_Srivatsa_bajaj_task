const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input. 'data' must be an array."
            });
        }

        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;
        let allAlphabets = '';

        data.forEach(item => {
            const str = String(item);
            
            if (/^\d+$/.test(str)) {
                const num = parseInt(str);
                sum += num;
                if (num % 2 === 0) {
                    evenNumbers.push(str);
                } else {
                    oddNumbers.push(str);
                }
            } else if (/^[a-zA-Z]+$/.test(str)) {
                alphabets.push(str.toUpperCase());
                allAlphabets += str;
            } else {
                specialCharacters.push(str);
            }
        });

        const concatString = allAlphabets
            .split('')
            .reverse()
            .map((char, index) => index % 2 === 0 ? char.toUpperCase() : char.toLowerCase())
            .join('');

        const response = {
            is_success: true,
            user_id: "srivatsa_17122023",
            email: "srivatsa@xyz.com",
            roll_number: "ABCD123",
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: String(sum),
            concat_string: concatString
        };

        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

app.get('/', (req, res) => {
    res.json({
        message: "Bajaj API is running",
        endpoint: "/bfhl",
        method: "POST"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
}); 
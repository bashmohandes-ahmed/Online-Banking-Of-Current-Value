# Online-Banking-Of-Current-Value
<!DOCTYPE html>
<html lang="ar">
<head>
  <meta charset="UTF-8">
  <title>محول العملات</title>
  <style>
    body {
      font-family: 'Arial', sans-serif;
      background-color: #f2f2f2;
      direction: rtl;
      text-align: center;
    }
    .container {
      background-color: white;
      border-radius: 10px;
      padding: 20px;
      margin: 50px auto;
      width: 90%;
      max-width: 400px;
      box-shadow: 0 0 15px rgba(0,0,0,0.1);
    }
    h1 {
      color: #333;
    }
    label, select, input {
      display: block;
      width: 100%;
      margin: 10px 0;
      font-size: 16px;
      padding: 8px;
      border-radius: 5px;
      border: 1px solid #ccc;
    }
    button {
      background-color: #4CAF50;
      color: white;
      padding: 10px;
      font-size: 18px;
      border: none;
      border-radius: 5px;
      width: 100%;
      cursor: pointer;
    }
    button:hover {
      background-color: #45a049;
    }
    #result {
      margin-top: 20px;
      font-size: 20px;
      color: #222;
    }
  </style>
</head>
<body>

  <div class="container">
    <h1>محول العملات</h1>

    <label for="amount">المبلغ:</label>
    <input type="number" id="amount" placeholder="أدخل المبلغ">

    <label for="from">من:</label>
    <select id="from">
      <option value="EGP">جنيه مصري</option>
      <option value="USD">دولار</option>
      <option value="EUR">يورو</option>
      <option value="AED">درهم إماراتي</option>
    </select>

    <label for="to">إلى:</label>
    <select id="to">
      <option value="EGP">جنيه مصري</option>
      <option value="USD">دولار</option>
      <option value="EUR">يورو</option>
      <option value="AED">درهم إماراتي</option>
    </select>

    <button onclick="convert()">تحويل</button>

    <div id="result"></div>
  </div>

  <script>
    const rates = {
      "USD": 50,
      "EUR": 55,
      "AED": 13,
      "EGP": 1
    };

    function convert() {
      const amount = parseFloat(document.getElementById("amount").value);
      const from = document.getElementById("from").value;
      const to = document.getElementById("to").value;

      if (isNaN(amount) || amount <= 0) {
        document.getElementById("result").innerText = "❌ أدخل مبلغًا صحيحًا.";
        return;
      }

      const inEGP = amount * rates[from];       // تحويل إلى الجنيه
      const result = inEGP / rates[to];         // تحويل من الجنيه للعملة المطلوبة

      document.getElementById("result").innerText =
        `💱 ${amount} ${from} = ${result.toFixed(2)} ${to}`;
    }
  </script>

</body>
</html>

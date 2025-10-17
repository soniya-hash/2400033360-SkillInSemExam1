<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Agreement Counter</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      text-align: center;
      margin-top: 50px;
    }

    #count {
      font-size: 2em;
      margin-bottom: 20px;
    }

    button {
      padding: 10px 20px;
      font-size: 16px;
      margin: 5px;
      border: none;
      cursor: pointer;
      color: white;
    }

    #agreeBtn {
      background-color: #4CAF50;
    }

    #resetBtn {
      background-color: #f44336;
    }
  </style>
</head>
<body>

  <div>
    <div id="count">Agreements: 0</div>
    <button id="agreeBtn">Agree 👍</button>
    <button id="resetBtn">Reset 🔄</button>
  </div>

  <script>
    let count = 0;
    const countDisplay = document.getElementById('count');
    const agreeBtn = document.getElementById('agreeBtn');
    const resetBtn = document.getElementById('resetBtn');

    agreeBtn.addEventListener('click', () => {
      count++;
      countDisplay.textContent = `Agreements: ${count}`;
    });

    resetBtn.addEventListener('click', () => {
      count = 0;
      countDisplay.textContent = `Agreements: ${count}`;
    });
  </script>

</body>
</html>

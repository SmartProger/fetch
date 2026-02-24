const getData = () => {
  fetch("db.json")
    .then((response) => response.json())
    .then((data) => {
      //   console.log(data);
      sendData(data);
    })
    .catch((error) => {
      console.log(error.message);
    });
};

const sendData = (data) => {
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      //   console.log(data);
      for (const key in data) {
        const div = document.createElement("div");
        div.textContent = `${key} - ${data[key]}`;
        document.body.append(div);
      }
    })
    .catch((error) => {
      console.log(error.message);
    });
};

getData();

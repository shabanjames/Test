function loadProfile() {
  const box = document.getElementById("profile");
  box.textContent = "Loading...";

  fetch("https://randomuser.me/api/?results=1")
    .then(response => response.json())
    .then(data => {
      const person = data.results[0];
      box.innerHTML = `
        <img src="${person.picture.large}">
        <h2>${person.name.title} ${person.name.first} ${person.name.last}</h2>
        <p>Email: ${person.email}</p>
        <p>Phone: ${person.phone}</p>
        <p>Address: ${person.location.street.number} ${person.location.street.name}, ${person.location.city}, ${person.location.country}</p>
        <p>Age: ${person.dob.age} | Username: ${person.login.username}</p>
      `;
    })
    .catch(() => {
      box.textContent = "Error loading profile";
    });
}

window.onload = loadProfile;
document.getElementById("newProfile").onclick = loadProfile;

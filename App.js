const developer = {
    devID: "11",
    username: "queryQueen",
    yearExperience: "10",
    isActive: "FALSE",
    pictureUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=Sophia",
    email: "queen@example.com",
    phone: "789-012-3456",
    skills: "SQL; PostgreSQL; MongoDB",
    bio: "A database authority with a decade of experience, queryQueen is an expert in designing and managing both SQL (PostgreSQL) and NoSQL (MongoDB) database systems. Currently taking a break."
};

const card = document.createElement("div");
card.className = "dev-card";

card.innerHTML = `
  <img src="${developer.pictureUrl}" alt="${developer.username}" class="dev-pic"/>
  <h2>${developer.username}</h2>
  <p><strong>Developer ID:</strong> ${developer.devID}</p>
  <p><strong>Years Experience:</strong> ${developer.yearExperience}</p>
  <p><strong>Active:</strong> ${developer.isActive}</p>
  <p><strong>Skills:</strong> ${developer.skills.replace(/;/g, ",")}</p>
  <p><strong>Email:</strong> <a href="mailto:${developer.email}">${developer.email}</a></p>
  <p><strong>Phone:</strong> ${developer.phone}</p>
  <p><strong>Bio:</strong> ${developer.bio}</p>
`;

document.body.appendChild(card);

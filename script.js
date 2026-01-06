const data = [
  { name: "New Dashboard", version: "v1.2.0", rollout: 20 },
  { name: "Payment Update", version: "v2.0.1", rollout: 80 }
];

const tbody = document.getElementById("features");

function render() {
  tbody.innerHTML = "";
  data.forEach(f => {
    tbody.innerHTML += `
      <tr>
        <td>${f.name}</td>
        <td>${f.version}</td>
        <td>${f.rollout}%</td>
        <td class="${f.rollout === 100 ? "complete" : "progress"}">
          ${f.rollout === 100 ? "Completed" : "Rolling Out"}
        </td>
      </tr>
    `;
  });
}

function rollout() {
  data.forEach(f => {
    if (f.rollout < 100) f.rollout += 10;
  });
  render();
}

render();

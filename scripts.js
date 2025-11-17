const cells = document.querySelectorAll('#links td');

cells.forEach(cell => {
  cell.addEventListener('mouseover', () => {
    cell.style.backgroundColor = 'yellow';
  });
  cell.addEventListener('mouseout', () => {
    cell.style.backgroundColor = '';
  });
});

let userComment = "";

document.getElementById("Comment").addEventListener("click", () => {
  userComment = prompt("Enter your comment:");
  console.log("Stored comment:", userComment);
});
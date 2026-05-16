const widgets = document.querySelectorAll('.widget');
const canvas = document.getElementById('canvas');


widgets.forEach(widget => {
  widget.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData("type", widget.dataset.type);
  });
});


canvas.addEventListener('dragover', (e) => {
  e.preventDefault();
});


canvas.addEventListener('drop', (e) => {
  e.preventDefault();
  const type = e.dataTransfer.getData("type");
  addElement(type);
});


function addElement(type) {
  let element;

  switch(type) {
    case "text":
      element = document.createElement("p");
      element.innerText = "Sample Text";
      break;

    case "image":
      element = document.createElement("img");
      element.src = "https://via.placeholder.com/150";
      element.style.width = "150px";
      break;

    case "button":
      element = document.createElement("button");
      element.innerText = "Click Me";
      break;

    case "video":
      element = document.createElement("iframe");
      element.src = "https://www.youtube.com/embed/dQw4w9WgXcQ";
      element.width = "300";
      element.height = "200";
      break;

    case "form":
      element = document.createElement("form");
      element.innerHTML = `
        <input type="text" placeholder="Enter Name"><br>
        <button type="submit">Submit</button>
      `;
      break;
  }

  element.classList.add("draggable-item");
  element.setAttribute("contenteditable", "true");

  canvas.appendChild(element);
}


function savePage() {
  localStorage.setItem("cmsData", canvas.innerHTML);
  alert("Saved!");
}


function loadPage() {
  canvas.innerHTML = localStorage.getItem("cmsData");
}



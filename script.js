let elementCounter = 1;
// box ko move karana ka code

const center = document.querySelector("#center")
const box = document.querySelector(".box")
let Resizeing = false;

function makeDraggable(box) {
box.addEventListener('mousedown', mousedown);

 function mousedown(e){
     
     center.addEventListener('mousemove',mousemove);
     center.addEventListener('mouseup',mouseup);

    let prevX = e.clientX;
    let prevY = e.clientY;


function mousemove(e){
    
  if(!Resizeing){  

    let newX = prevX - e.clientX;
    let newY = prevY - e.clientY;
   
      //  Parent ke relative position use karo
    let left = box.offsetLeft - newX;
    let top = box.offsetTop - newY;

    //  Boundaries
    const maxLeft = center.clientWidth - box.offsetWidth;
    const maxTop = center.clientHeight - box.offsetHeight;

    left = Math.max(0, Math.min(left, maxLeft));
    top = Math.max(0, Math.min(top, maxTop));

    box.style.left = left + "px";
    box.style.top = top + "px";

    document.querySelector("#x").value = box.offsetLeft;  // propertie wala part ka hai x-axis or y-axischange  when we move the box 
    document.querySelector("#y").value = box.offsetTop;    

    prevX = e.clientX;
    prevY = e.clientY;
  }
}
   function mouseup(e){
    center.removeEventListener('mousemove',mousemove);
    center.removeEventListener('mouseup',mouseup);
   }

 }

}

 // resize the box 
function makeResizable(box) {
const resizes = document.querySelectorAll(".resize");
let currentResizer;

for (let resize of resizes) {
  resize.addEventListener("mousedown", mousedown);

  function mousedown(e) {
    e.preventDefault();

    currentResizer = e.target;
    Resizeing = true;
    let prevX = e.clientX;
    let prevY = e.clientY;

    center.addEventListener("mousemove", mousemove);
    center.addEventListener("mouseup", mouseup);

    function mousemove(e) {
      let newX = prevX - e.clientX;
      let newY = prevY - e.clientY;

      let width = box.offsetWidth;
      let height = box.offsetHeight;
      let left = box.offsetLeft;
      let top = box.offsetTop;

    
      if (currentResizer.classList.contains("se")) {
        width = width - newX;
        height = height - newY;

      }
     else if (currentResizer.classList.contains("sw")) {
        width = width + newX;
        height = height - newY;
        left = left - newX;

      }
     else if (currentResizer.classList.contains("ne")) {
        width = width - newX;
        height = height + newY;
        top = top - newY;

      }
      else if (currentResizer.classList.contains("nw")) {
        width = width + newX;
        height = height + newY;
        left = left - newX;
        top = top - newY;
      }

      const maxWidth = center.clientWidth - left;
      const maxHeight = center.clientHeight - top;

      width = Math.max(20, Math.min(width, maxWidth));
      height = Math.max(20, Math.min(height, maxHeight));

      box.style.width = width + "px";
      box.style.height = height + "px";
      box.style.left = left + "px";
      box.style.top = top + "px";

      document.querySelector("#wdt").value = box.offsetWidth;   // propertie wala part ka hai width or height change  when we change the size of box
      document.querySelector("#hgt").value = box.offsetHeight;

      prevX = e.clientX;
      prevY = e.clientY;

    }
    function mouseup() {
      center.removeEventListener("mousemove", mousemove);
      center.removeEventListener("mouseup", mouseup);
      Resizeing =false;
    }
  }
}

}


makeDraggable(box);
makeResizable(box);


// ya wale line lagay ke jis sa jo box ko select karu us per color apply ho jaya , jis per select karu to oh active ho jay 

let activeBox = box;

function setActive(element) {
  activeBox = element;
}
box.addEventListener("click", () => setActive(box));

//properties ka color ko apply wala part

const color = document.querySelector('#clo')
color.addEventListener('input',()=>{
    if (activeBox){
    activeBox.style.backgroundColor = color.value; 
    }
});

//top ka kaam ho raha hai

const addRectangle = document.querySelector("#a")

addRectangle.addEventListener('click',()=>{
      const newBox = box.cloneNode(true);
      newBox.classList.add("box");
      newBox.dataset.id = "el-" + elementCounter++;

      const startLeft = Math.min(box.offsetLeft + 30, center.clientWidth - box.offsetWidth);
      const startTop = Math.min(box.offsetTop + 30, center.clientHeight - box.offsetHeight);

     newBox.style.left = startLeft + "px";
     newBox.style.top = startTop + "px";

     center.appendChild(newBox);

     makeDraggable(newBox);
     makeResizable(newBox);

     newBox.addEventListener("click", () => setActive(newBox));
     createLayerItem(newBox, "rect");

});


// ab ham text wala part ka kam jab ham click kara  add text per tab ka kam 

const addText = document.querySelector("#b");
const textTemplate = document.querySelector("#textTemplate");

addText.addEventListener("click", () => {
  const newTextBox = textTemplate.cloneNode(true);

  newTextBox.removeAttribute("id");
  newTextBox.dataset.id = "el-" + elementCounter++; 
  newTextBox.style.display = "block";
  newTextBox.classList.add("box"); 
  newTextBox.style.left = "50px";
  newTextBox.style.top = "50px";
  newTextBox.style.width = "120px";
  newTextBox.style.height = "40px";

  center.appendChild(newTextBox);

  makeDraggable(newTextBox);
  makeResizable(newTextBox);   

  setActive(newTextBox); 

  newTextBox.addEventListener("click", () => setActive(newTextBox)); 
  createLayerItem(newTextBox, "text");

});

const text_color = document.querySelector("#txtcl")

text_color.addEventListener('input',()=>{
    if(activeBox){
      activeBox.querySelector(".text-content").style.color = text_color.value;
    }
})



//ya wala code save button per jo bhe design ho ga center panel may us ka screen short la kar download , feature a lea chatgpt sa lea ha svg or other

const saveBtn = document.querySelector("#c");

saveBtn.addEventListener("click", () => {
  const canvas = document.createElement("canvas");
  canvas.width = center.clientWidth;
  canvas.height = center.clientHeight;
  const ctx = canvas.getContext("2d");

  // White background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const elements = center.querySelectorAll(".box, .write");

  elements.forEach(el => {
    const x = el.offsetLeft;
    const y = el.offsetTop;
    const w = el.offsetWidth;
    const h = el.offsetHeight;

    const bg = window.getComputedStyle(el).backgroundColor;

    // Draw rectangle background
    ctx.fillStyle = bg === "rgba(0, 0, 0, 0)" ? "#ffffff" : bg;
    ctx.fillRect(x, y, w, h);

    // Border
    ctx.strokeStyle = "#000";
    ctx.strokeRect(x, y, w, h);

    // If it's text box
    const textEl = el.querySelector(".text-content");
    if (textEl) {
      const style = window.getComputedStyle(textEl);
      ctx.fillStyle = style.color;
      ctx.font = `${style.fontSize} ${style.fontFamily}`;
      ctx.textBaseline = "top";

      const padding = 5;
      ctx.fillText(textEl.innerText, x + padding, y + padding);
    }
  });

  // Download image
  const link = document.createElement("a");
  link.download = "design.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});




// ab ham export html wala button per click kar ka ham download kar paya ga html code ko

const fullHTMLTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="style.css">
    <link
    href="https://cdn.jsdelivr.net/npm/remixicon@4.8.0/fonts/remixicon.css"
    rel="stylesheet"/>

</head>
<body>
    <div id="top">               <!--top panel-->
        <h1 id="logo">Figma Old</h1>                          
        <button id="a">Add Rectangle</button>    
        <button id="b">Add Text</button>        
        <button id="c"><i class="ri-save-fill"></i>Save</button>
        <button id="d">Export JSON</button>
        <button id="e">Export HTML</button>
    </div> 
    
    <div id="left">              <!-- left panel -->
       <h2>Layers</h2>
       <div id="layer_move">          
        <button id="f"><i class="ri-arrow-up-fill"></i> Move Up</button>
        <button id="g"><i class="ri-arrow-down-long-fill"></i> Move Down</button>
       </div>
       <div id="layer_container">
        <div id="layer-1"><i class="ri-rectangle-fill"></i> Rectangle 1</div>
         <div id="layer-1"><i class="ri-rectangle-fill"></i> Text 1</div>
       </div>
    </div> 

    <div id="center">            <!-- center canvas -->
       <div class="box">
        <div class="resize ne"></div>
        <div class="resize nw"></div>     <!-- box ko ka size ko badal ska -->
        <div class="resize se"></div>
        <div class="resize sw"></div>
       </div> 

      <div id="textTemplate" class="write box" style="display:none;">
      <div class="text-content" contenteditable="true"></div>.   <!--ya text wala part hai jis per text lekana hai or ya hide ho ga paha la -->
      <div class="resize ne"></div>
      <div class="resize nw"></div>
      <div class="resize se"></div>
      <div class="resize sw"></div>
     </div>
  </div> 
   
    <div id="right">             <!-- right panel -->
        <h2 id="prot">Properties</h2>
        <div id="x-axis"> 
            <label for="x">x-axis :</label>                <!-- x- axis  box -->
            <input type="number" id="x" value="200">
        </div>
       
        <div id="y-axis"> 
            <label for="y">y-axis :</label>                <!-- y-axis box -->
            <input type="number" id="y" value="200">
        </div>

        <div id="width"> 
            <label for="wdt">Width :</label>                <!-- width box -->
            <input type="number" id="wdt" value="200">
        </div>
        
        <div id="height">
            <label for="hgt">Height :</label>               <!-- height box -->
            <input type="number" id="hgt" value="200">
        </div>
        
        <div id="color">
            <label for="clo">Background Color :</label>     <!-- color wala box -->
            <input type="color" id="clo" value="red">
        </div>
        <div id="text-color">
            <label for="txtcl">text Color :</label>     <!-- color wala box -->
            <input type="color" id="txtcl" value="red">
        </div>
        
    </div> 
    <script src="script.js"></script>
</body>
</html>`;

const exportBtn = document.querySelector("#e");

exportBtn.addEventListener("click", () => {

  const blob = new Blob([fullHTMLTemplate], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "index.html.txt";
  link.click();

  URL.revokeObjectURL(url);
});



// json wala 
const json = document.querySelector("#d")

json.addEventListener('click',()=>{
     alert(" sir ,Not add JSON feature due to exam tha")
})


// center panel may jo element a ta hai un ko delete

let selectElement = null;

function setActive(element){
  selectElement = element;
  document.querySelectorAll(".box, .write").forEach(el=>{
    el.style.outline = "none";
  });

  element.style.outline = "2px solid blue";
}

box.addEventListener("mousedown", () => setActive(box))
document.addEventListener("keydown", function(e){

  if((e.key === "Delete" || e.key === "Backspace") && selectElement){
    e.preventDefault(); 
    selectElement.remove();
    selectElement = null;
  }

});


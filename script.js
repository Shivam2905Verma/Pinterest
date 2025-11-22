let img = [
  { name: "spiderman", image: "./images/img1.jpg" },
  { name: "ironman", image: "./images/img2.jpg" },
  { name: "spiderman", image: "./images/img3.jpg" },
  { name: "captainamerica", image: "./images/img4.jpg" },
  { name: "marvel", image: "./images/img5.jpg" },
  { name: "ironman", image: "./images/img6.jpg" },
  { name: "spiderman", image: "./images/img7.jpg" },
  { name: "captainamerica", image: "./images/img8.jpg" },
  { name: "marvel", image: "./images/img9.jpg" },
  { name: "spiderman", image: "./images/img10.jpg" },
  { name: "spiderman", image: "./images/img11.jpg" },
  { name: "deadpool", image: "./images/img12.jpg" },
  { name: "spiderman", image: "./images/img13.jpg" },
  { name: "loki", image: "./images/img14.jpg" },
  { name: "ironman", image: "./images/img15.jpg" },
  { name: "ironman", image: "./images/img16.jpg" },
  { name: "ironman", image: "./images/img17.jpg" },
  { name: "ironman", image: "./images/img18.jpg" },
];

let imagecontainer = document.querySelector(".allimages");

let imges = "";
img.forEach((element) => {
  imges += `<img data-${element.name} src="${element.image}"/>`;
});

imagecontainer.innerHTML = imges;

let searched = [];
let searchedItem = document.querySelector(".searchedItem");
let searchbox = document.querySelector(".searchbox");

searchbox.addEventListener("input", function (el) {
  if (el.target.value != "") {
    let searchedImages = "";
    let mySet = new Set();
    let searches = "<h3>Searched item</h3>";
    searched = img.filter((e) =>
      e.name.toLowerCase().startsWith(el.target.value)
    );
    searched.forEach((el) => {
      searchedImages += `<img style="width: 100%;"h src="${el.image}"/>`;
      mySet.add(el.name);
    });
    imagecontainer.innerHTML = searchedImages;

    mySet.forEach((el) => (searches += `<p>${el}</p>`));

    searchedItem.innerHTML = searches;
}else{
    imagecontainer.innerHTML = imges;
    searchedItem.innerHTML = "<h3>Searched item</h3>"
  }
});

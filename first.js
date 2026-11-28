



// DOM

/*

*/

//  let div=document.createElement("div");
// div.innerText="<i style=color:red >Hello world</i>";
// document.body.appendChild(div);

// let div1=document.createElement("div");
// div1.innerHTML="<i style=color:red>Hello world</i>";
// document.body.appendChild(div1);


/*Attribute */
// let div=document.createElement("div");
// div.id="main";
// div.className="container";
// div.setAttribute("name","main1");
// console.log(div);

// document.body.appendChild(div);
//  let arr=["html","css","js","react"];
//  let div=document.createElement("div");
//  arr.forEach(ele=>
//    div.innerHTML+=ele +"<br>");
//  document.body.appendChild(div);





// let arr=[
//     {
//         "id":1,
//         "name":"Rasagna"
//     },
//         {
//             "id":2,
//         "name":"Vyshnavi"
//         }
//     ]

//    let div= document.createElement("div");
//     arr.forEach(ele=>{
//     let item=document.createElement("div");
//        item.innerHTML=`
//        <h3>Id:${ele.id}</h3>  
//        <p>Name:${ele.name}</p>`
//        div.appendChild(item);

//    });
//    document.body.appendChild(div);






const URL="http://localhost:3000/products";

let div=document.createElement("div");
div.id="main"

async function fetchData() 
{
    let res=await fetch(URL);
    let data=await res.json();
//    console.log(data);

   showData(data);
    
}
function showData(data)
{

   data.forEach(element => 
   {
   let item= document.createElement("div");
   item.innerHTML=
   `<center><h4>Id:${element.id}</h4>
    <h5>Name:${element.name}</h5>
    <img src="${element.image}"><br><br>
    <button>Click me</button></center>
   `
   div.appendChild(item);
   });
}
document.body.appendChild(div);

fetchData();
   











async function display(){
let data=await fetch("http://localhost:3000/india");
let my= await data.json();
let start=`<table>
<tr>
<th>Name</th>
<th>AGE</th>
<th>TEAM</th>

</tr>`;
my.map((x)=>
    {
start+=`<tr>
<td>${x.Name}</td>
<td>${x.AGE}</td>
<td>${x.TEAM}</td>
</tr>`
})
start+=`</table>`;
document.getElementById("demo").innerHTML=start;

};
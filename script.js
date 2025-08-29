function toggleMenu(){
   const nav= document.getElementById("navlinks");
   nav.style.display=nav.style.display==="flex" ?"none": "flex";
}
// simple search function scroll to search
function searchSection(){
   const query=document.getElementById("searchInput").value.toLowerCase();
    if(query.includes("home")){
         document.getElementById("home").scrollIntoView({behavior:"smooth"});
    }else if(query.includes("about")){
          document.getElementById("about").scrollIntoView({behavior:"smooth"});
    }else if(query.includes("skils")){
        document.getElementById("skills").scrollIntoView({behavior:"smooth"});
    }else if(query.includes("project")){
        document.getElementById("project").scrollIntoView({behavior:"smooth"});
    }else if(query.includes("contact")){
        document.getElementById("contact").scrollIntoView({behavior:"smooth"});
    }else{
    alert("Section not found!");
   }
}
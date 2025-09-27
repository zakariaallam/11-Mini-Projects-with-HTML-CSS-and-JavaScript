const img_user = document.getElementById("img_user")
const p_user = document.getElementById("p_user")
const name_user = document.getElementById("name_user")

let array = [
    {img : "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dXNlciUyMGZhY2V8ZW58MHx8MHx8fDA%3D",
     paragraph : "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged",
     name_user : "david hid"   
    },

    {img : "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlciUyMGZhY2V8ZW58MHx8MHx8fDA%3D",
     paragraph : "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections",
     name_user : "hafid hima"   
    },

    {img : "https://images.unsplash.com/photo-1750535135733-4ade39b4d487?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHVzZXIlMjBmYWNlfGVufDB8fDB8fHww",
     paragraph : "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.",
     name_user : "naser borita"   
    },

    {img : "https://plus.unsplash.com/premium_photo-1682096331402-f58239cc6212?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fHVzZXIlMjBmYWNlfGVufDB8fDB8fHww",
     paragraph : "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged",
     name_user : "zakaria allam"   
    },
];

let i =0;
function slider(){
  img_user.src = array[i].img
  p_user.textContent = array[i].paragraph
  name_user.textContent = array[i].name_user
  i++
  if(i == array.length){
    i =0;
  }
  setTimeout(()=>{
  slider()
},5000)
}

slider();


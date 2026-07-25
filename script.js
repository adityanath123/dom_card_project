const form = document.querySelector('form');
const inp1 = document.querySelector('#name');
const inp2 = document.querySelector('#email');
const users = document.querySelector('.users');
const imageurl = document.querySelector('#imageurl');

let usersdata = [
    {
        id: 1,
        name: "Raja babu",
        email: "raja@example.com",
        image: "https://images.unsplash.com/photo-1694670929855-53f30237bc4e?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        dob: "2000-01-01"
    },
    {
        id: 2,
        name: "Soham kuamar",
        email: "soham@example.com",
        image: "https://images.unsplash.com/photo-1627484817267-1fd138713101?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        dob: "2000-01-01"
    },
    {
        id: 3,
        name: "Aditya sarkar",
        email: "aditya@example.com",
        image: "https://images.unsplash.com/photo-1705723119301-d5f9ee411f8e?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        dob: "2000-01-01"
    },
    { 
        id: 4,
        name: "Anmol pandey",
        email: "anmol@example.com",
        image: "https://images.unsplash.com/photo-1691493261988-34f1a489b3ef?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        dob: "2000-01-01"
    } 

];

let editingIndex = null;

const ui = () => {
    users.innerHTML = "";
    usersdata.forEach((elem, index) => {
    users.innerHTML += `<div class="user_card">
        <div class="img_box">
            <img src="${elem.image}" />
        </div>
        <div class="text">
            <h3>Name -  ${elem.name}</h3>
            <p>Email - ${elem.email}</p>
            
        </div>
        <div class="actions">
            <button onclick="editcard(${index})" id="edit"> Edit</button>
            <button  onclick="deletecard(${index})"  id="del"> Delete</button>
        </div>
    </div>`;
    })

};

ui();


form.addEventListener('submit', (event) => {
    event.preventDefault();
    let name = inp1.value.trim();
    let email = inp2.value.trim();
    let image = imageurl.value.trim();

    if (name === "" || email === "" || image === "") {
        alert("Please fill all the fields");
        return;
    }

    if (editingIndex !== null) {
        usersdata[editingIndex] = {
            ...usersdata[editingIndex],
            name,
            email,
            image
        };
    } else {
        usersdata.push({
            name,
            email,
            image
        });
    }

    ui();
    form.reset();
    editingIndex = null;
});  

let deletecard = (index) => {
    usersdata.splice(index, 1);
    ui();

};

let editcard = (index) => {
    let user = usersdata[index];
    inp1.value = user.name;
    inp2.value = user.email;
    imageurl.value = user.image;
    editingIndex = index;
}

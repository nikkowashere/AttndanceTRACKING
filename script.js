import { addDoc, collection } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

addDoc(collection(db, "test"), {
  message: "Firebase works!"
});

console.log("Connected");

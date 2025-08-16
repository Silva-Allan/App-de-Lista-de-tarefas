import firebase from 'firebase';
import 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyA7LvI4_Tgnad3Z2sEP5sldV30fi1-Zpog",
  authDomain: "listatarefas-45e44.firebaseapp.com",
  databaseURL: "https://listatarefas-45e44-default-rtdb.firebaseio.com/",
  projectId: "listatarefas-45e44",
  storageBucket: "listatarefas-45e44.appspot.com",
  messagingSenderId: "370050457578",
  appId: "1:370050457578:web:76387aaf007f38dbe79c93"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const database = firebase.database();

export { firebase, database };

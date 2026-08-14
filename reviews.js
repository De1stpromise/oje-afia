// ===== FIREBASE SETUP =====
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAxDbkZtZgY0Rc3aKpMN1qPpAdGPUNcFM8",
  authDomain: "oje-afia.firebaseapp.com",
  projectId: "oje-afia",
  storageBucket: "oje-afia.firebasestorage.app",
  messagingSenderId: "632807240016",
  appId: "1:632807240016:web:792ac5d92631057253bc55"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const WHATSAPP_NUMBER = '2347063158283';

// ===== PAGE LOGIC =====
document.addEventListener('DOMContentLoaded', function () {

  const typeButtons = document.querySelectorAll('.type-btn');
  const entryForm = document.getElementById('entry-form');
  const reviewsList = document.getElementById('reviews-list');
  const complaintsList = document.getElementById('complaints-list');

  let selectedType = 'review'; // default matches the "active" button in the HTML

  // ---- TYPE TOGGLE (Review vs Complaint) ----
  typeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      typeButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      selectedType = btn.getAttribute('data-type');
    });
  });

  // ---- FORM SUBMIT: WRITE TO FIRESTORE + NOTIFY VIA WHATSAPP ----
  entryForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const name = document.getElementById('entry-name').value.trim();
    const messageText = document.getElementById('entry-message').value.trim();

    if (!name || !messageText) {
      alert('Please fill in your name and message before submitting.');
      return;
    }

    const submitBtn = entryForm.querySelector('.form-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Posting...';

    try {
      await addDoc(collection(db, 'entries'), {
        type: selectedType,
        name: name,
        message: messageText,
        createdAt: serverTimestamp()
      });

      entryForm.reset();
      typeButtons.forEach(function (b) { b.classList.remove('active'); });
      document.querySelector('.type-btn[data-type="review"]').classList.add('active');
      selectedType = 'review';

    } catch (error) {
      alert('Something went wrong posting your message. Please try again.');
      console.error('Firestore submit error:', error);
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Post Publicly';
  });

  // ---- LIVE LISTENER: DISPLAY ALL ENTRIES, NEWEST FIRST ----
  const entriesQuery = query(collection(db, 'entries'), orderBy('createdAt', 'desc'));

  onSnapshot(entriesQuery, function (snapshot) {
    const reviews = [];
    const complaints = [];

    snapshot.forEach(function (doc) {
      const data = doc.data();
      if (data.type === 'complaint') {
        complaints.push(data);
      } else {
        reviews.push(data);
      }
    });

    reviewsList.innerHTML = reviews.length ? '' : '<p class="entry-loading">No reviews yet. Be the first to share yours.</p>';
    reviews.forEach(function (entry) {
      reviewsList.innerHTML += buildEntryCard(entry);
    });

    complaintsList.innerHTML = complaints.length ? '' : '<p class="entry-loading">No complaints yet.</p>';
    complaints.forEach(function (entry) {
      complaintsList.innerHTML += buildEntryCard(entry);
    });
  });

  function buildEntryCard(entry) {
    const dateStr = entry.createdAt && entry.createdAt.toDate
      ? entry.createdAt.toDate().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
      : 'Just now';

    return '<div class="entry-card">' +
      '<p class="entry-message">' + escapeHTML(entry.message) + '</p>' +
      '<p class="entry-meta">' + escapeHTML(entry.name) + ' &middot; ' + dateStr + '</p>' +
      '</div>';
  }

  // Prevents submitted text from being read as HTML/code by the browser
  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

});
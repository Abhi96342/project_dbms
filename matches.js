// // ------------------ Request Button (Server Communication) ------------------
// document.addEventListener("click", async (e) => {
//   if (e.target.classList.contains("request-btn")) {
//     const button = e.target;
//     const donorEmail = button.getAttribute("data-donor-email");
    
//     // The receiver's information should ideally come from local storage or be passed via URL
//     const receiverEmail = getEmailFromURL(); 

//     // --- Collect required data for the request payload ---
//     // You should dynamically gather or pre-store the following receiver data
//     // For now, we will use placeholders or try to get the receiver's name from the row (optional)
//     const row = button.closest("tr");
    
//     // Example: Assuming the receiver's name is in the 5th column (index 4)
//     const receiverName = row ? row.cells[4].textContent : "Receiver";
    
//     // We cannot reliably get the 'need' or 'contact' here without an additional API call 
//     // or passing them from the /api/matches response, so we will pass the minimum needed.
    
//     if (!donorEmail || !receiverEmail) {
//       alert("Missing donor or receiver email.");
//       return;
//     }

//     try {
//       const response = await fetch("/api/send-request", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ 
//             donorEmail: donorEmail, 
//             receiverEmail: receiverEmail, // Include receiver's email for server processing
//             receiverName: receiverName,
//             // You may need to fetch the receiver's required blood/organ from the server here 
//             // if it's needed for the email template.
//         })
//       });

//       if (response.ok) {
//         alert("✅ Request sent successfully to donor!");
//         // Optional: Disable the button after successful send
//         button.disabled = true; 
//         button.textContent = "Request Sent";
//       } else {
//         const errorText = await response.text();
//         alert(`❌ Failed to send request: ${errorText}`);
//       }
//     } catch (err) {
//       console.error("Error sending request:", err);
//       alert("❌ Error sending request.");
//     }
//   }
// });

// function getEmailFromURL() {
//   const params = new URLSearchParams(window.location.search);
//   return params.get("email");
// }

// window.addEventListener("DOMContentLoaded", async () => {
//   const email = getEmailFromURL();
//   const result = await pool.request()

//   if (!email) return alert("No receiver email found");

//   try {
//     const response = await fetch(`/api/matches?email=${encodeURIComponent(email)}`);
//     if (!response.ok) throw new Error("Failed to fetch matches");

//     const matches = await response.json();
//     const tbody = document.querySelector("#matchTable tbody");
//     if (!tbody) {
//         console.error("Table body (#matchTable tbody) not found.");
//         return;
//     }
//     tbody.innerHTML = "";
// console.log(result.recordset); // prints array of donors in terminal

//     if (matches.length === 0) {
//       tbody.innerHTML = `<tr><td colspan="9">No matches found</td></tr>`;
//       return;
//     }

//     matches.forEach(match => {
//       const row = document.createElement("tr");
      
//       // Use the donor_email for the contact action
//       const donorEmail = match.donor_email; 
      
//       row.innerHTML = `
//         <td>${match.donor_name}</td>
//         <td>${match.donor_blood}</td>
//         <td>${match.donor_organ || "-"}</td>
//         <td>${match.donor_contact}</td>
//         <td>${match.receiver_name}</td>
//         <td>${match.receiver_blood || "-"}</td>
//         <td>${match.receiver_organ || "-"}</td>
//         <td>${match.match_type}</td>
//         <td>
//           <button 
//             class="request-btn" 
//             data-donor-email="${donorEmail}"
//           >
//             Request Contact
//           </button>
//         </td>
//       `;
//       tbody.appendChild(row);
//     });

//   } catch (err) {
//     console.error("Error loading matches:", err);
//     alert("Error loading matches: " + err.message);
//   }
// });

// // Removed function contactDonor as it's replaced by the event listener above.
// ------------------ Request Button ------------------
document.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("request-btn")) return;

  const button = e.target;
  const donorEmail = button.getAttribute("data-donor-email");
  const receiverEmail = getEmailFromURL();

  if (!donorEmail || !receiverEmail) {
    alert("Missing donor or receiver email.");
    return;
  }

  const row = button.closest("tr");
  const receiverName = row ? row.cells[4].textContent : "Receiver";

  try {
    const response = await fetch("/api/send-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        donorEmail,
        receiverEmail,
        receiverName
      })
    });

    if (response.ok) {
      alert("✅ Request sent successfully to donor!");
      button.disabled = true;
      button.textContent = "Request Sent";
    } else {
      const errorText = await response.text();
      alert(`❌ Failed to send request: ${errorText}`);
    }
  } catch (err) {
    console.error("Error sending request:", err);
    alert("❌ Error sending request.");
  }
});

// ------------------ Helper to get email from URL ------------------
function getEmailFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("email");
}

// ------------------ Load matches when page loads ------------------
window.addEventListener("DOMContentLoaded", async () => {
  const email = getEmailFromURL();
  if (!email) return alert("No receiver email found");

  try {
    const response = await fetch(`/api/matches?email=${encodeURIComponent(email)}`);
    if (!response.ok) throw new Error("Failed to fetch matches");

    const matches = await response.json();
    console.log("Matches from API:", matches); // ✅ debug

    const tbody = document.querySelector("#matchTable tbody");
    if (!tbody) return console.error("Table body not found.");

    tbody.innerHTML = "";

    if (matches.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9">No matches found</td></tr>`;
      return;
    }

    matches.forEach(match => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${match.donor_name}</td>
        <td>${match.donor_blood}</td>
        <td>${match.donor_organ || "-"}</td>
        <td>${match.donor_contact}</td>
        <td>${match.receiver_name}</td>
        <td>${match.receiver_blood || "-"}</td>
        <td>${match.receiver_organ || "-"}</td>
        <td>${match.match_type}</td>
        <td>
          <button class="request-btn" data-donor-email="${match.donor_email}">
            Request Contact
          </button>
        </td>
      `;
      tbody.appendChild(row);
    });

  } catch (err) {
    console.error("Error loading matches:", err);
    alert("Error loading matches: " + err.message);
  }
});

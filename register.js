// async function getUsers() {
//       const res = await fetch("/users");
//       const users = await res.json();
//       document.getElementById("userList").innerHTML =
//         users.map(u => `<li>${u.name} - ${u.email}</li>`).join("");
//     }
// function validateForm() {
//   const name = document.getElementById("name").value.trim();
//   const phone = document.getElementById("phone").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const password = document.getElementById("password").value;
//   const confirmPassword = document.getElementById("confirmPassword").value;

//   let isValid = true;

//   // ✅ Email validation
//   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailPattern.test(email)) {
//     document.getElementById("emailError").style.display = "inline";
//     isValid = false;
//   } else {
//     document.getElementById("emailError").style.display = "none";
//   }

//   // ✅ Password match validation
//   if (password !== confirmPassword) {
//     document.getElementById("passError").style.display = "inline";
//     isValid = false;
//   } else {
//     document.getElementById("passError").style.display = "none";
//   }

//   // ✅ Name check (at least 3 chars)
//   if (name.length < 3) {
//     alert("Name must be at least 3 characters long.");
//     isValid = false;
//   }

//   // ✅ Phone check (exactly 10 digits)
//   if (!/^\d{10}$/.test(phone)) {
//     alert("Phone number must be 10 digits.");
//     isValid = false;
//   }

//   return isValid; // returning false will stop form submission
// }


//     app.post("/login", (req, res) => {
//   const { email, password } = req.body;

//   db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
//     if (err) {
//       console.error(err);
//       return res.status(500).send("❌ Server error");
//     }

//     if (result.length === 0) {
//       return res.status(400).send("❌ User not found");
//     }

//     const user = result[0];
//     const isMatch = await bcrypt.compare(password, user.password);

//     if (isMatch) {
//       req.session.user = user;
//       res.send("✅ Login successful! Go to /dashboard");
//     } else {
//       res.status(400).send("❌ Wrong password");
//     }
//   });
// });
// app.post("/register", async (req, res) => {
//   const { name, phone, email, pass, confirmPass, gender, dob, city } = req.body;

//   // Check password match
//   if (pass !== confirmPass) {
//     return res.status(400).send("Passwords do not match");
//   }

//   try {
//     const hashedPassword = await bcrypt.hash(pass, 10);

//     db.query(
//       "INSERT INTO users (name, phone, email, password, gender, dob, city) VALUES (?, ?, ?, ?, ?, ?, ?)",
//       [name, phone, email, hashedPassword, gender, dob, city],
//       (err) => {
//         if (err) {
//           console.error(err);
//           return res.status(500).send("Error registering user");
//         }
//         res.send("✅ Registered successfully! You can now login.");
//       }
//     );
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("❌ Server error");
//   }
// });



// document.getElementById("registerForm").addEventListener("submit", async (e) => {
//   e.preventDefault();

//   const name = document.getElementById("name").value;
//   const email = document.getElementById("email").value;
//   const pass = document.getElementById("pass").value;
//   const confirmPass = document.getElementById("confirmPass").value;
//   const phone = document.getElementById("phone").value;

//   try {
//     const response = await fetch("/register", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ name, email, pass, confirmPass, phone })
//     });

//     if (response.ok) {
//       // ✅ Save email so profile page can fetch details
//       localStorage.setItem("userEmail", email);
//       window.location.href = "/profile.html";
//     } else {
//       const msg = await response.text();
//       alert(msg);
//     }
//   } catch (err) {
//     console.error("Register error:", err);
//   }
// });
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  let isValid = true;

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").style.display = "inline";
    isValid = false;
  } else {
    document.getElementById("emailError").style.display = "none";
  }

  // Password match validation
  if (password !== confirmPassword) {
    document.getElementById("passError").style.display = "inline";
    isValid = false;
  } else {
    document.getElementById("passError").style.display = "none";
  }

  // Name check
  if (name.length < 3) {
    alert("Name must be at least 3 characters long.");
    isValid = false;
  }

  // Phone check
  if (!/^\d{10}$/.test(phone)) {
    alert("Phone number must be 10 digits.");
    isValid = false;
  }

  return isValid;
}

// ✅ Handle register form submission
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  const confirmPass = document.getElementById("confirmPassword").value;
  const gender = document.querySelector("input[name='gender']:checked").value;
  const dob = document.getElementById("dob").value;
  const city = document.getElementById("city").value;

  try {
    const response = await fetch("/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, email, pass, confirmPass, gender, dob, city })
    });

    if (response.ok) {
      const data = await response.json();
      console.log("✅", data.message);

      // Save email and go to profile
      localStorage.setItem("userEmail", email);
      window.location.href = "/profile.html";
    } else {
      const error = await response.json();
      alert("❌ " + error.message);
    }
  } catch (err) {
    console.error("Register error:", err);
    alert("⚠ Error: " + err.message);
  }
});

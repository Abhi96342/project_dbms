async function getUsers() {
      const res = await fetch("/users");
      const users = await res.json();
      document.getElementById("userList").innerHTML =
        users.map(u => `<li>${u.name} - ${u.email}</li>`).join("");
    }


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
//   const { name, email, password } = req.body;

//   try {
//     const hashedPassword = await bcrypt.hash(password, 10);

//     db.query(
//       "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
//       [name, email, hashedPassword],
//       (err) => {
//         if (err) {
//           console.error(err);
//           return res.status(500).send("❌ Error registering user");
//         }
//         res.send("✅ Registered successfully! You can now login.");
//       }
//     );
//   } catch (err) {
//     console.error(err);
//     res.status(500).send("❌ Server error");
//   }
// });

// const response = await fetch("/login", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ email, password })
// });
// if (response.ok) {
//   const user = await response.json();
//   sessionStorage.setItem("user", JSON.stringify(user));
//   window.location.href = "/profile.html";
// }



// if (response.ok) {
//   const user = await response.json();  // 👈 this reads the object
//   console.log("✅ User returned from server:", user);
//   // {"name":"kk","email":"kk@123","phone":"8529637414"}
// }

console.log("✅ login.js loaded");

document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault(); // ⛔ stop normal form submit

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const response = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      const user = await response.json();

      // ✅ Save user to sessionStorage (clears on browser close)
      sessionStorage.setItem("user", JSON.stringify(user));
      console.log("✅ Stored user in sessionStorage:", user);

      // ✅ Redirect to profile page
      window.location.href = "/profile.html";
    } else {
      let errorMsg = "Login failed";
      try {
        const error = await response.json();
        errorMsg = error.message || errorMsg;
      } catch {}
      alert(errorMsg);
    }
  } catch (err) {
    console.error("❌ Login error:", err);
    alert("Server error, please try again.");
  }
});

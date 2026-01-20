

# 📜 Scroll-Based Canvas Animation

### Day 2 Task – Gen AI Workshop

---

## 📌 Project Title

**Scroll-Controlled Canvas Animation using HTML, CSS, JavaScript**

---

## 📅 Task Details

* **Workshop:** Gen AI Workshop
* **Day:** Day 2
* **Task Type:** Frontend Animation Project
* **Developed Using:** Gen AI assistance
* **Author:** *[Your Name]*

---

## 📝 Project Description

This project demonstrates a **scroll-based frame-by-frame animation** using the HTML `<canvas>` element.
A sequence of **40 image frames** (extracted from a video using ezgif) is rendered dynamically on the canvas as the user scrolls the page.

The canvas remains **sticky** while scrolling, creating a smooth cinematic animation effect controlled entirely by the user’s scroll position.

---

## 🎯 Objective

* To understand how **scroll position** can control animations
* To implement **canvas-based rendering**
* To learn **frame-by-frame animation techniques**
* To integrate **static assets in a web application**
* To apply **Gen AI guidance** for faster development

---

## 🛠️ Technologies Used

* **HTML5** – Structure
* **CSS3** – Styling & Sticky positioning
* **JavaScript (Vanilla)** – Scroll logic & canvas rendering
* **HTML Canvas API** – Image drawing
* **ASP.NET Core (Static Hosting)** – Local server
* **Gen AI** – Code generation & debugging assistance

---

## 📁 Project Structure

```
wwwroot/
│
├── index.html        # Main HTML page
├── style.css         # Styling for layout and animation
├── script.js         # Scroll animation logic
└── frames/           # Image frames (40 images)
    ├── ezgif-frame-001.jpg
    ├── ezgif-frame-002.jpg
    └── ...
```

---

## ⚙️ How It Works

1. Images are preloaded into JavaScript.
2. A `<canvas>` element is set to **sticky**.
3. The user’s **scroll position** is calculated.
4. Scroll percentage is mapped to a **frame index**.
5. The corresponding image is drawn on the canvas.
6. Scrolling up or down plays the animation forward or backward.

---

## ▶️ How to Run the Project

1. Place all files inside the `wwwroot` folder.
2. Run the ASP.NET Core application.
3. Open the browser and navigate to:

   ```
   https://localhost:<PORT>/
   ```
4. Scroll the page to view the animation.

---

## ✅ Key Features

* Scroll-controlled animation
* Sticky canvas effect
* Frame-by-frame rendering
* Smooth performance using `requestAnimationFrame`
* Works on desktop and mobile browsers
* Clean and simple UI

---

## 📸 Output

* Before animation: Informational content
* During scroll: Cinematic canvas animation
* After animation: Additional content section

---

## 🧠 Learning Outcomes

* Understanding scroll-based animations
* Using HTML Canvas effectively
* Managing static assets in web apps
* Applying Gen AI for problem-solving
* Debugging real-world frontend issues

---

## 🚀 Future Enhancements

* Add smooth easing for cinematic feel
* Loading progress indicator
* Mobile performance optimization
* GSAP ScrollTrigger integration
* Frame interpolation for smoother motion

---

## 🤖 Role of Gen AI

Gen AI was used to:

* Generate animation logic
* Debug server and path issues
* Improve performance and structure
* Guide best practices for frontend animation

---

## 🏁 Conclusion

This project successfully demonstrates how **scroll events** and **canvas rendering** can be combined to create engaging, interactive animations.
It serves as a practical example of using **Gen AI as a development assistant** in modern web development.


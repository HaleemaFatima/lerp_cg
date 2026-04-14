#  LERP Shape Interpolation — HCI Lab

##  Overview
This project demonstrates **Linear Interpolation (LERP)** using an interactive canvas.  
Users can draw two shapes (A and B), and the system smoothly transitions between them based on a parameter **t (0 → 1)**.

---

##  What is LERP?

**Linear Interpolation (LERP)** is a mathematical technique used to find a value between two points.

### 📐 Formula:
x = a(1 - t) + bt


###  Explanation:
- **a** = starting value  
- **b** = ending value  
- **t** = interpolation factor (0 to 1)

| t value | Result |
|--------|--------|
| 0 | Output = a (Shape A) |
| 1 | Output = b (Shape B) |
| 0.5 | Midpoint between A and B |

---

##  Features of This Lab

- Draw **Shape A (Blue)** and **Shape B (Red)** using mouse clicks
- Smoothly interpolate between shapes using a **slider**
- Visualize:
  - Original shapes
  - Intermediate (interpolated) shape in **Green**
- Reset functionality to start over

---

##  Technologies Used

- **HTML** → Structure
- **CSS** → Styling
- **JavaScript** → Logic & Interactivity
- **Canvas API** → Drawing shapes

---
<img width="1305" height="841" alt="image" src="https://github.com/user-attachments/assets/811b9b18-a151-42b4-8087-c226443b6807" />
